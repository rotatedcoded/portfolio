#!/usr/bin/env python3
"""Hardened static file server for jundi.my.id bound strictly to 127.0.0.1:8766."""

from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
from urllib.parse import unquote, urlsplit

HOST = "127.0.0.1"
PORT = 8766
DIST_DIR = Path(__file__).resolve().parent / "dist"
MAX_CONCURRENT_REQUESTS = 64
SOCKET_TIMEOUT_SECONDS = 10

CSP_POLICY = (
    "default-src 'self'; "
    "script-src 'self'; "
    "style-src 'self'; "
    "img-src 'self' data:; "
    "font-src 'self'; "
    "connect-src 'self'; "
    "base-uri 'self'; "
    "form-action 'none'; "
    "frame-ancestors 'none'; "
    "object-src 'none'"
)


class BoundedThreadingHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = MAX_CONCURRENT_REQUESTS

    def __init__(self, server_address, RequestHandlerClass):
        self._sem = threading.BoundedSemaphore(MAX_CONCURRENT_REQUESTS)
        super().__init__(server_address, RequestHandlerClass)

    def process_request(self, request, client_address) -> None:
        if not self._sem.acquire(blocking=False):
            try:
                request.settimeout(2)
                request.sendall(
                    b"HTTP/1.0 503 Service Unavailable\r\n"
                    b"Content-Type: text/plain; charset=utf-8\r\n"
                    b"Cache-Control: no-store\r\n"
                    b"Connection: close\r\n\r\n"
                    b"Service busy\n"
                )
            except OSError:
                pass
            self.shutdown_request(request)
            return
        super().process_request(request, client_address)

    def process_request_thread(self, request, client_address) -> None:
        try:
            super().process_request_thread(request, client_address)
        finally:
            self._sem.release()


class PortfolioHandler(SimpleHTTPRequestHandler):
    timeout = SOCKET_TIMEOUT_SECONDS

    def __init__(self, *args, **kwargs):
        self._status_code = 200
        super().__init__(*args, **kwargs)

    def version_string(self) -> str:
        return "static"

    def send_response(self, code: int, message: str | None = None) -> None:
        self._status_code = int(code)
        super().send_response(code, message)

    def end_headers(self) -> None:
        self.send_header("Content-Security-Policy", CSP_POLICY)
        self.send_header("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")

        path_only = urlsplit(self.path).path
        if self._status_code == HTTPStatus.OK and (
            path_only.startswith("/_astro/") or path_only.startswith("/images/")
        ):
            self.send_header("Cache-Control", "public, max-age=31536000, immutable")
        elif self._status_code == HTTPStatus.OK and path_only.startswith("/js/"):
            self.send_header("Cache-Control", "public, max-age=86400")
        elif self._status_code != HTTPStatus.OK:
            self.send_header("Cache-Control", "no-store")
        else:
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def translate_path(self, path: str) -> str:
        raw_path = unquote(urlsplit(path).path)
        clean_parts = [p for p in raw_path.split("/") if p and p not in (".", "..")]
        target = DIST_DIR.joinpath(*clean_parts)

        try:
            target.resolve().relative_to(DIST_DIR.resolve())
        except ValueError:
            return str(DIST_DIR / "404.html")

        if target.is_file():
            return str(target)
        if target.is_dir() and (target / "index.html").is_file():
            return str(target / "index.html")
        if target.with_suffix(".html").is_file():
            return str(target.with_suffix(".html"))
        if (target / "index.html").is_file():
            return str(target / "index.html")
        return str(DIST_DIR / "404.html")

    def _serve_404(self, head_only: bool) -> None:
        err_file = DIST_DIR / "404.html"
        body = err_file.read_bytes() if err_file.is_file() else b"Not Found"
        self.send_response(HTTPStatus.NOT_FOUND)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if not head_only:
            self.wfile.write(body)

    def do_GET(self) -> None:
        resolved = Path(self.translate_path(self.path))
        if resolved.name == "404.html" and urlsplit(self.path).path not in ("/404", "/404.html"):
            self._serve_404(head_only=False)
            return
        super().do_GET()

    def do_HEAD(self) -> None:
        resolved = Path(self.translate_path(self.path))
        if resolved.name == "404.html" and urlsplit(self.path).path not in ("/404", "/404.html"):
            self._serve_404(head_only=True)
            return
        super().do_HEAD()

    def log_message(self, format: str, *args: object) -> None:
        print(f"[portfolio] {self.address_string()} - {format % args}", flush=True)


def main() -> None:
    handler = partial(PortfolioHandler, directory=str(DIST_DIR))
    server = BoundedThreadingHTTPServer((HOST, PORT), handler)
    print(f"[portfolio] Serving {DIST_DIR} on http://{HOST}:{PORT}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
