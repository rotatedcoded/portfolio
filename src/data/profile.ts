export const OWNER = {
  name: 'Muhammad Jundi Abdillah',
  shortName: 'JUNDI',
  handle: 'rotatedcoded',
  githubUrl: 'https://github.com/rotatedcoded',
  domain: 'jundi.my.id',
  affiliation: 'Industrial Engineering · Institut Teknologi Sepuluh Nopember (ITS)',
  location: 'Surabaya, Indonesia',
  headline: 'Systems thinking applied to AI tools, chess engines, and Linux craft.',
  intro:
    'Industrial Engineering student at ITS building local-first desktop software, real-time web applications, computer vision pipelines, and keyboard-driven Arch Linux tooling.',
};

export interface StackGroup {
  label: string;
  items: string[];
}

export const STACK_MATRIX: StackGroup[] = [
  {
    label: 'Frontend & Desktop',
    items: ['React 19', 'TypeScript', 'Astro', 'Tailwind CSS', 'Vite', 'Tauri 2 (Rust)', 'Electron', 'PySide6', 'QML / Quickshell'],
  },
  {
    label: 'Backend & Chess Systems',
    items: ['FastAPI', 'Uvicorn', 'Python-Chess', 'Stockfish 19', 'WebSockets', 'SQLite WAL', 'chess.js', 'chessground'],
  },
  {
    label: 'AI, ML & Computer Vision',
    items: ['PyTorch', 'YOLO11', 'ONNX Runtime', 'MediaPipe', 'OpenCV', 'PyMuPDF / Tesseract', 'SymPy / NumPy / SciPy', 'Gemini / Ollama'],
  },
  {
    label: 'Engineering, Linux & Motion',
    items: ['Arch Linux', 'Hyprland', 'Cloudflare Tunnel', 'systemd', 'Playwright', 'FFmpeg', 'Remotion', 'OpenSCAD', 'Arduino / Wokwi'],
  },
];

export const SYSTEM_SPEC = [
  { key: 'HOST', value: 'ThinkPad · Arch Linux (rolling)' },
  { key: 'COMPOSITOR', value: 'Hyprland + Quickshell (custom QML)' },
  { key: 'HOSTING', value: 'Self-hosted via Cloudflare Named Tunnel' },
  { key: 'DISCIPLINE', value: 'Industrial Engineering, ITS Surabaya' },
  { key: 'FOCUS', value: 'Applied AI, Chess Tech, Real-time Web' },
];
