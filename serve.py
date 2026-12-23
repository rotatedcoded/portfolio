#!/usr/bin/env python3
"""Minimal static file server for jundi.my.id bound strictly to 127.0.0.1:8766."""

from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

HOST = "127.0.0.1"
PORT = 8766
DIST_DIR = Path(__file__).resolve().parent / "dist"


class PortfolioHandler(SimpleHTTPRequestHandler):
    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        path_only = urlsplit(self.path).path
        if path_only.startswith("/_astro/") or path_only.startswith("/images/"):
            self.send_header("Cache-Control", "public, max-age=31536000, immutable")
        else:
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def translate_path(self, path: str) -> str:
        raw_path = unquote(urlsplit(path).path)
        clean_parts = [p for p in raw_path.split("/") if p and p not in (".", "..")]
        target = DIST_DIR.joinpath(*clean_parts)

        # Ensure resolved path stays within DIST_DIR
        try:
            target.resolve().relative_to(DIST_DIR.resolve())
        except ValueError:
            return str(DIST_DIR / "404.html")

        if target.is_file():
            return str(target)
        if target.is_dir() and (target / "index.html").is_file():
            return str(target / "index.html")
        if (target.with_suffix(".html")).is_file():
            return str(target.with_suffix(".html"))
        if (target / "index.html").is_file():
            return str(target / "index.html")
        return str(DIST_DIR / "404.html")

    def do_GET(self) -> None:
        resolved = Path(self.translate_path(self.path))
        if resolved.name == "404.html" and urlsplit(self.path).path not in ("/404", "/404.html"):
            body = resolved.read_bytes() if resolved.is_file() else b"Not Found"
            self.send_response(HTTPStatus.NOT_FOUND)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def do_HEAD(self) -> None:
        resolved = Path(self.translate_path(self.path))
        if resolved.name == "404.html" and urlsplit(self.path).path not in ("/404", "/404.html"):
            body = resolved.read_bytes() if resolved.is_file() else b"Not Found"
            self.send_response(HTTPStatus.NOT_FOUND)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            return
        super().do_HEAD()

    def log_message(self, format: str, *args: object) -> None:
        print(f"[portfolio] {self.address_string()} - {format % args}", flush=True)


def main() -> None:
    handler = partial(PortfolioHandler, directory=str(DIST_DIR))
    server = ThreadingHTTPServer((HOST, PORT), handler)
    print(f"[portfolio] Serving {DIST_DIR} on http://{HOST}:{PORT}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
