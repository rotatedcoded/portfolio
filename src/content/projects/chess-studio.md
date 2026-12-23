---
title: "Chess Studio"
number: "01"
category: "Chess Tech · Full-Stack Web"
date: "December 2026"
tagline: "Self-hosted web chess platform pairing Stockfish 19 Boltzmann calibration, real-time WebSocket PvP, 15,000+ spaced-repetition puzzles, and an ONNX chess book scanner."
status: "Live in production"
liveUrl: "https://chess-studio.jundi.my.id"
repoUrl: "https://github.com/rotatedcoded/chess-studio"
repoVisibility: "private"
metrics:
  - "Stockfish 19 · 7 ELO tiers"
  - "15,000+ Lichess puzzles"
  - "3,865 ECO openings"
  - "19 shared PDF/EPUB books"
stack:
  - "FastAPI"
  - "Uvicorn"
  - "SQLite"
  - "Python-Chess"
  - "Stockfish 19"
  - "ONNX Runtime (chessimg2pos)"
  - "PyMuPDF"
  - "Tesseract OCR"
  - "React 19"
  - "TypeScript"
  - "Vite"
  - "Tailwind CSS"
  - "chess.js"
heroImage: "/images/chess-studio-live.webp"
heroAlt: "Live Chess Studio authentication portal served at chess-studio.jundi.my.id"
heroCaption: "FIG 01 — Live authenticated entry portal deployed at chess-studio.jundi.my.id behind Cloudflare Named Tunnel."
diagramId: "chess-studio"
order: 1
---

## Problem

Studying chess seriously usually forces players to split their workflow across four separate tools: an engine site for playing bots, a puzzle trainer with weak scheduling, an opening explorer, and a static PDF reader where board diagrams cannot be analyzed interactively. Most self-hosted tools also skip multiplayer clock integrity and security hardening when exposed to the public internet.

## Architecture & Engineering Decisions

Chess Studio consolidates training, real-time multiplayer, and automated book digitization into a single self-hosted FastAPI + React 19 application running locally behind a Cloudflare Named Tunnel.

- **Calibrated Engine Play:** Rather than exposing raw Stockfish blunders via random move injection, the backend runs Stockfish 19 in **MultiPV** mode and samples candidate moves with a **Boltzmann distribution** across 7 calibrated ELO tiers, combined with human-like think-time delays.
- **Authoritative Online PvP:** WebSocket rooms handle Open Lobby matchmaking, shareable invite links, server-authoritative chess clocks, multi-queue premoves, and undo confirmation so client lag cannot fabricate extra time.
- **PDF & EPUB Book Scanner:** Uploaded or shared books run through **PyMuPDF**, **Tesseract OCR**, and **ONNX Runtime (`chessimg2pos`)** to detect board diagrams inside book pages and reconstruct playable FEN positions directly inside the study interface.
- **Production Hardening:** Because the app is publicly reachable on `chess-studio.jundi.my.id`, it enforces `scrypt` password hashing, rate limiting, WebSocket `Origin` verification, bounded file uploads, path traversal guards, and strict HTTP security headers.

## Key Capabilities

- **Play vs Stockfish 19:** 7 calibrated ELO personalities with MultiPV Boltzmann move sampling and natural pacing.
- **Online PvP via WebSockets:** Open Lobby, private invite links, authoritative clocks, multi-queue premove with undo.
- **Tactics & Spaced Repetition:** 15,000+ Lichess puzzles scheduled with an SM-2 review engine.
- **Opening Repertoire:** 3,865 ECO openings integrated with Lichess Explorer lookups and active Drill Mode.
- **Free Analysis Board:** Nested branching variation tree, captured pieces and material differential tracking, right-click annotation arrows, and responsive mobile controls.
- **Chess Book Library:** 19 shared books indexed for scanning alongside isolated per-user PDF/EPUB uploads.
