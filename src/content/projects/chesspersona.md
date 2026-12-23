---
title: "ChessPersona"
number: "04"
category: "Chess Tech · Machine Learning"
date: "July–September 2026"
tagline: "Local desktop app that analyzes public Chess.com game history, evaluates habits with Stockfish, and compiles playable bot personas mirroring a player's style."
status: "Public repository (CI)"
repoUrl: "https://github.com/rotatedcoded/ChessPersona"
repoVisibility: "public"
metrics:
  - "100 / 300 / 500 game presets"
  - "Direct Ranker ML"
  - "Release-gate checks"
  - "GitHub Actions CI"
stack:
  - "Python 3.12"
  - "PySide6"
  - "Stockfish"
  - "Chess.com Public API"
  - "Direct Ranker ML"
  - "pytest"
  - "GitHub Actions"
diagramId: "chesspersona"
order: 4
---

## Problem

Standard chess engines scale down their strength by introducing random blunders, which feels artificial compared to playing a specific human opponent. Preparing against a friend or studying a player's tendencies requires modeling their opening choices, move preferences, and tactical habits directly from real game history.

## Architecture & Engineering Decisions

ChessPersona (`v0.2.0-local-mvp`) automates the entire pipeline inside a **PySide6** desktop GUI with automated **pytest** coverage and **GitHub Actions CI**.

- **End-to-End Persona Pipeline:** Fetches public Rapid and Blitz games (100, 300, or 500-game presets) from the **Chess.com Public API**, runs behavioral profiling and Stockfish move-quality analysis, compiles persona features, and trains a **Direct Ranker ML** model.
- **Evidence-Gated Fallbacks:** Includes release-gate readiness checks that detect when a dataset lacks enough signal (`needs_more_evidence`) and falls back safely to a **Statistical selector** so generated bots stay playable instead of crashing or behaving erratically.
- **Resilient Engine Handling:** Incorporates Stockfish auto-recovery alongside full desktop board conveniences.

## Key Capabilities

- **Interactive Play & Inspection:** Evaluation bar, move history, decision explanations showing why a persona selected a move, promotion dialog, PGN export, and customizable themes/pieces.
- **Automated Quality Checks:** Test suite managed with `pytest` and continuous integration on `develop`.
- **Zero Cloud Lock-In:** All downloaded PGN data, feature extraction, and trained persona weights remain strictly local.
