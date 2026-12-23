# DESIGN.md — `jundi.my.id`

> Direction: **Brutalist Editorial / Swiss Technical** monograph for Muhammad Jundi Abdillah (`rotatedcoded`), Industrial Engineering student at Institut Teknologi Sepuluh Nopember (ITS), Surabaya.
> Filter mode: **`antislop` Mode 1 (DURING)** + **`impeccable` Experience Mode** (the artifacts lead; chrome recedes).

## 1. Point of View & Dials
- **Character:** Technical dossier meets Swiss print catalog. High contrast, sharp geometry, honest engineering metrics, real application captures paired with schematic SVG architecture diagrams.
- **Anti-Default Check:** If the name were swapped, the combination of Paper-White ground (`#F5F4F0`), single-purpose Swiss Vermilion signals (`#B82912` / `#D9381E`), `Archivo` display headlines, `IBM Plex Mono` index coordinates, and live systems schematics (Stockfish 19 MultiPV, ONNX OCR, Tauri 2 + SymPy sandbox, YOLO11) stays unmistakably tied to a systems-minded builder.
- **Dials:** `ENERGY: 2` (confident editorial contrast) · `RHYTHM: 3` (varied density between full-width spotlight, asymmetric flagship list, dense filterable catalog table, and compact spec sheet) · `MOTION: 1` (minimal, purposeful state transitions; respects `prefers-reduced-motion`).

## 2. Color Tokens (WCAG AA Verified via `contrast-check.py`)

| Token | Hex | Role | Verified Ratio |
|---|---|---|---|
| `--paper` | `#F5F4F0` | Primary page canvas (Paper-White) | Ground |
| `--putty` | `#EAE8E1` | Secondary panel / caption band | Subtle surface shift |
| `--ink` | `#111111` | Primary text, structural borders, primary buttons | **17.16:1** on `#F5F4F0` / **15.40:1** on `#EAE8E1` |
| `--ink-muted` | `#4A4944` | Secondary body, descriptions, metadata | **8.20:1** on `#F5F4F0` / **7.36:1** on `#EAE8E1` |
| `--ink-subtle` | `#6E6D67` | Tertiary index labels (normal text safe) | **4.72:1** on `#F5F4F0` |
| `--rule` | `#C7C4BA` | Hairline grid dividers (non-text structural) | Crisp print separation |
| `--signal-text` | `#B82912` | Vermilion for text, links, focus ring, primary accent buttons | **5.67:1** on `#F5F4F0` / **5.09:1** on `#EAE8E1` / **6.24:1** with `#FFFFFF` |
| `--signal-mark` | `#D9381E` | Non-text signal markers (dot, status bar, SVG diagram accent only) | **4.21:1** on `#F5F4F0` (passes WCAG 1.4.11 UI `>= 3.0:1`; never used for small text) |
| `--pure-white` | `#FFFFFF` | Text on `#111111` / `#B82912` buttons and image frame mats | **18.88:1** on `#111111` / **6.24:1** on `#B82912` |

**Palette Discipline:** 2 core neutrals (`#F5F4F0`, `#111111`) + 1 tonal step (`#EAE8E1`) + 1 signal accent (`#B82912` / `#D9381E`). Zero blue-purple gradients, zero dark-slate defaults, zero glow, zero glassmorphism.

## 3. Typography (Self-Hosted via `@fontsource`)
- **Display:** `Archivo` (700, 800, 900) — tight tracking (`-0.03em` to `-0.04em`), fluid `clamp()` sizing so headlines stay commanding on 1440px and balanced on 390px.
- **Body:** `IBM Plex Sans` (400, 500, 600) — comfortable `1rem`–`1.0625rem` reading measure (`<= 68ch`), `line-height: 1.6`.
- **Technical / Metadata:** `IBM Plex Mono` (400, 500, 600) — index numbers (`01`–`04`), stack tags, dates, status codes, diagram labels, `tabular-nums`.

## 4. Geometry, Elevation & Chrome
- **Border Radius:** `0px` on structural containers, images, diagrams, and catalog rows; `2px` max on interactive buttons and filter chips. Zero pill shapes.
- **Elevation:** Flat print plane. Hierarchy comes from scale, whitespace, solid hairline borders (`1px solid #111111` or `#C7C4BA`), and the `#EAE8E1` tonal shift — never soft drop shadows.
- **Header:** Single-row Swiss masthead with wordmark and 4 direct links (`Work`, `Index`, `About`, `GitHub`). Zero search bar clutter or bare unlabeled hamburger icons.
- **Footer:** Compact single-row colophon matching actual destinations (Name, Affiliation, GitHub link, stack note).

## 5. Accessibility & Mobile Reflow
- **Mobile-first reflow:** Multi-column grids collapse cleanly to single stacked columns before content cramps; technical index table switches from horizontal grid rows on desktop to stacked specification blocks on narrow viewports (zero horizontal scroll at `390px`).
- **Tap targets:** Minimum `44px` height/touch area on buttons, nav links, and filter controls with clear spacing.
- **Keyboard & Focus:** Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `article`, `footer`), logical DOM order, visible `:focus-visible` ring (`2px solid #B82912`, `outline-offset: 2px`).
- **Status cues:** Every status badge pairs text with a geometric marker (never color alone).
- **Motion:** Only crisp border/color transitions (`140ms ease`) and scroll behavior disabled under `prefers-reduced-motion: reduce`.
