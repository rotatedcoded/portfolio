---
title: "Aether Study"
number: "02"
category: "AI & Desktop Apps"
date: "December 2026"
tagline: "Native Tauri 2 academic and engineering workspace combining a multi-provider AI mentor, verified Python math sandbox, KaTeX/Mermaid rendering, and FSRS flashcards."
status: "Flagship desktop build"
repoUrl: "https://github.com/rotatedcoded/aether-study"
repoVisibility: "private"
metrics:
  - "Tauri 2 (Rust) + FastAPI"
  - "4 pedagogical AI modes"
  - "SymPy / NumPy sandbox"
  - "FSRS spaced repetition"
stack:
  - "Tauri 2 (Rust)"
  - "React 19"
  - "TypeScript"
  - "Vite 8"
  - "Framer Motion"
  - "KaTeX"
  - "mathjs"
  - "Mermaid"
  - "FastAPI"
  - "Uvicorn"
  - "SQLite WAL"
  - "PyMuPDF"
  - "SymPy"
  - "NumPy"
  - "SciPy"
  - "Matplotlib"
  - "Edge-TTS"
  - "Remotion"
heroImage: "/images/aether-study-workspace.webp"
heroAlt: "Aether Study workspace displaying differential equation derivations in KaTeX alongside course sidebar and Python panel"
heroCaption: "FIG 02A — Aether Study workspace showing ENG-101 SDOF differential equation notes rendered in KaTeX with Socratic/Direct/Drill/Feynman modes."
secondaryImage: "/images/aether-study-sandbox.webp"
secondaryAlt: "Aether Study Python Engineering Sandbox executing SymPy integration and plotting an underdamped SDOF response curve"
secondaryCaption: "FIG 02B — Integrated Python Engineering Sandbox returning symbolic SymPy integration and Matplotlib response plots."
diagramId: "aether-study"
order: 2
---

## Problem

Engineering students constantly context-switch between PDF textbooks, lecture recordings, formula sheets, symbolic algebra checks, diagram tools, and flashcard decks. General-purpose chat wrappers hallucinate algebra and discard course structure across sessions.

## Architecture & Engineering Decisions

Aether Study wraps a local-first **FastAPI (Python)** backend (port `8001`) and **SQLite WAL** persistence layer inside an isolated **Tauri 2 (Rust)** desktop shell serving a **React 19 + TypeScript + Vite 8** interface.

- **Multi-Provider AI Routing:** Connects cleanly to `agy` CLI, Gemini API, or local Ollama models with four explicit pedagogical modes — *Socratic*, *Direct*, *Exam Drill*, and *Feynman Teach-Back* — so learners control how much guidance is given.
- **Verified Engineering Math:** Instead of trusting LLM arithmetic, calculations execute inside a dedicated Python sandbox preloaded with `SymPy`, `NumPy`, `SciPy`, and `Matplotlib` returning exact symbolic expressions and plotted curves.
- **Unified Ingestion Pipeline:** Accepts PDF, PPTX, DOCX, XLSX, images (`PyMuPDF`, `pypdf`, `python-docx`, `python-pptx`, `openpyxl`), and YouTube transcripts inside course-scoped workspaces.

## Key Capabilities

- **Technical Rendering Stack:** Native KaTeX equations, interactive `mathjs` function plots, Mermaid architecture diagrams, and sanitized Markdown (`marked` + `DOMPurify`).
- **Academic Toolbox:** Automatic Formula Sheet and Cheat Sheet generation, difficulty-tiered Quiz builder (Easy / UTS / UAS), **FSRS** spaced-repetition flashcards, Concept Graph, Course Roadmap, and Pomodoro timer.
- **Showcase Pipeline:** Ships with a companion **Remotion** vertical promo video pipeline driven by automated application captures.
