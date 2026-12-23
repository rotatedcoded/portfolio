export type PillarCategory =
  | 'AI & Desktop'
  | 'Chess Tech'
  | 'ML, CV & NLP'
  | 'Web & Motion'
  | 'IoT & Tooling';

export interface ArchiveItem {
  id: string;
  title: string;
  category: PillarCategory;
  date: string;
  summary: string;
  stack: string[];
  repoUrl?: string;
  status: string;
}

export const PILLAR_FILTERS: readonly ('All' | PillarCategory)[] = [
  'All',
  'AI & Desktop',
  'Chess Tech',
  'ML, CV & NLP',
  'Web & Motion',
  'IoT & Tooling',
] as const;

export const ARCHIVE_PROJECTS: ArchiveItem[] = [
  {
    id: '05',
    title: 'Itsuki Study Studio',
    category: 'AI & Desktop',
    date: 'Dec 2026',
    summary:
      'Gamified Visual Novel engineering AI tutor with a 7-expression 2D stage, AST-guarded Python math sandbox, SM-2 flashcards, Edge-TTS, and optional GPT-SoVITS / Fish Speech voice cloning.',
    stack: ['Tauri', 'FastAPI', 'React 19', 'SymPy', 'Edge-TTS'],
    status: 'Local build',
  },
  {
    id: '06',
    title: 'CaturLab',
    category: 'Chess Tech',
    date: 'Nov–Dec 2026',
    summary:
      'Local-first offline desktop chess trainer powered by Stockfish 19 (levels 1–20) with real-time Coach Mode arrows, Blunder Guard pre-evaluation, Undo/Retry, and PGN review.',
    stack: ['Electron', 'Vite', 'chess.js', 'chessground', 'Stockfish 19'],
    status: 'Packaged desktop',
  },
  {
    id: '07',
    title: 'TI Explainer',
    category: 'Web & Motion',
    date: 'Nov 2026',
    summary:
      'Code-driven 60-second 1080p30 motion graphics explainer built on a deterministic window.__seek(t) timeline, 6-worker Playwright rendering into FFmpeg, 47-checkpoint DOM QA, and auto-ducked TTS/SFX audio.',
    stack: ['HTML/CSS/SVG', 'Playwright', 'FFmpeg', 'Python', 'ElevenLabs'],
    status: 'Rendered MP4',
  },
  {
    id: '08',
    title: 'Hyprland Desktop Tooling Suite',
    category: 'IoT & Tooling',
    date: 'Aug–Dec 2026',
    summary:
      'Custom Arch Linux / Hyprland shell utilities: Quickshell AI Widget (Super+A, Gemini backend), hyprquickpaper-v2 wallpaper switcher (QML), and workspace-matrix-preview overview app (Super+Tab, Electron).',
    stack: ['QML', 'Quickshell', 'Electron', 'Hyprland', 'Gemini API'],
    repoUrl: 'https://github.com/rotatedcoded/ai-widget',
    status: 'Public repos',
  },
  {
    id: '09',
    title: 'GDGoC ITS Interview Copilot',
    category: 'AI & Desktop',
    date: 'Nov 2026',
    summary:
      'Low-glare, always-on-top PySide6 desktop assistant with modular audio, speech-to-text, context profile, and LLM engines built for GDGoC ITS mock interview preparation.',
    stack: ['Python', 'PySide6', 'STT', 'LLM API'],
    status: 'Local build',
  },
  {
    id: '10',
    title: 'YouTube Political Sentiment Analysis',
    category: 'ML, CV & NLP',
    date: 'Aug 2026',
    summary:
      'End-to-end Indonesian NLP pipeline covering YouTube Data API scraping, text preprocessing, exploratory analysis, sentiment classification, topic modeling, and interactive visualization.',
    stack: ['Python', 'YouTube API', 'Pandas', 'NLP', 'Topic Modeling'],
    status: 'Local Git',
  },
  {
    id: '11',
    title: 'ParkSense AI',
    category: 'IoT & Tooling',
    date: 'Jul 2026',
    summary:
      'Smart parking IoT prototype pairing Arduino/ESP32 sensor simulation in Wokwi with Firebase realtime database sync and a React 19 + Vite monitoring dashboard.',
    stack: ['Arduino/ESP32', 'Wokwi', 'Firebase', 'React 19', 'Vite'],
    status: 'Prototype',
  },
  {
    id: '12',
    title: 'PKM Bot',
    category: 'AI & Desktop',
    date: 'Sep 2026',
    summary:
      'Cross-platform Telegram bot guiding students through 4-phase Belmawa PKM proposal drafting, Scopus/ArXiv lookup, SOTA matrix structuring, and 4-category RAB budget checks.',
    stack: ['Python', 'Telegram Bot API', 'JSON Configs', 'Automation'],
    status: 'Packaged script',
  },
  {
    id: '13',
    title: 'TTCPK & SYSMAN Learning Hubs',
    category: 'Web & Motion',
    date: 'Oct–Nov 2026',
    summary:
      'Interactive static study portals for ITS Industrial Engineering courses featuring Therblig motion modals, Line Balancing calculator, flashcards, manufacturing cell visuals, and K3 module packages.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Static Hosting'],
    status: 'Course tools',
  },
  {
    id: '14',
    title: 'UKM Catur ITS Recruitment Web',
    category: 'Web & Motion',
    date: 'Sep 2026',
    summary:
      'Mobile-first single-page recruitment portal for ITS Chess Club with structured program details, timeline, FAQ, and registration funnel replacing scattered social posts.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    status: 'Completed',
  },
  {
    id: '15',
    title: 'Play in MPV (Firefox Extension)',
    category: 'IoT & Tooling',
    date: 'Nov 2026',
    summary:
      'Manifest V2 WebExtension routing YouTube, Shorts, and web video streams directly into local MPV player ad-free via Alt+M shortcut or hover trigger.',
    stack: ['JavaScript', 'WebExtensions API', 'MPV'],
    status: 'Local extension',
  },
  {
    id: '16',
    title: 'RETINA CARE (3D Prototype)',
    category: 'IoT & Tooling',
    date: 'Nov 2026',
    summary:
      'Parametric OpenSCAD enclosure prototype exported to STL alongside 2D engineering blueprints and Mermaid / Draw.io system architecture documentation.',
    stack: ['OpenSCAD', 'STL', 'Mermaid', 'Draw.io'],
    status: 'CAD prototype',
  },
  {
    id: '17',
    title: 'Gesture Camera Effects',
    category: 'ML, CV & NLP',
    date: 'Jun 2026',
    summary:
      'Real-time hand landmark detection using MediaPipe and OpenCV to trigger live camera visual overlays and audio cues from finger gestures.',
    stack: ['Python', 'MediaPipe', 'OpenCV'],
    repoUrl: 'https://github.com/rotatedcoded/gesture-camera-effects',
    status: 'Public repo',
  },
  {
    id: '18',
    title: 'Project Chess Engine (C++)',
    category: 'Chess Tech',
    date: 'Jun 2026',
    summary:
      'Early C++ chess engine exploration implementing board representation, move types, and core engine loop before moving to Stockfish integration.',
    stack: ['C++'],
    status: 'Archived experiment',
  },
];
