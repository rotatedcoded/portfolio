---
title: "EcoSortVision"
number: "03"
category: "ML, CV & NLP"
date: "July 2026"
tagline: "Real-time 10-class waste classification web app powered by Ultralytics YOLO11 Classification with 94.24% test accuracy and reproducible training pipelines."
status: "Public repository"
repoUrl: "https://github.com/rotatedcoded/EcoSortVision"
repoVisibility: "public"
metrics:
  - "94.24% test accuracy"
  - "10 waste categories"
  - "1,233 test images"
  - "CUDA + CPU fallback"
stack:
  - "Python"
  - "Ultralytics YOLO11"
  - "PyTorch"
  - "Streamlit"
  - "Pandas"
  - "Pillow"
diagramId: "ecosortvision"
order: 3
---

## Problem

Sorting waste correctly at the point of disposal fails when people cannot distinguish recyclable materials quickly or do not know how a specific category should be handled. A practical demo needs fast inference, clear top-k uncertainty rather than blind guesses, and reproducible evaluation metrics.

## Architecture & Engineering Decisions

EcoSortVision separates its dataset preparation, training, and evaluation scripts (`src/`) from its interactive Streamlit inference app so the model metrics remain verifiable and repeatable.

- **YOLO11 Classification Backbone:** Trained across **10 distinct classes** (*battery, organic, cardboard, clothes, glass, metal, paper, plastic, shoes, mixed trash*) and evaluated on a held-out test split of **1,233 images**, achieving **94.24% test accuracy**.
- **Hardware-Agnostic Inference:** Detects CUDA GPU acceleration automatically and falls back gracefully to CPU inference without breaking the web interface.
- **Transparent Predictions:** Displays the top-3 predicted classes with confidence scores paired with practical recycling and disposal instructions for each material type.

## Key Capabilities

- **Dual Input Modes:** Supports both image file uploads and live camera capture in the browser via Streamlit.
- **Actionable Guidance:** Maps every classification result to concrete disposal instructions instead of stopping at a raw class label.
- **Reproducible Pipeline:** Organized `src/` workflow covering dataset splitting, training, and test evaluation reporting.
