# MASTER — I Will Management

Visual and motion thesis for a one-page site governing three brands.
Pipeline: genjutsu `paint` (identity + MASTER.md) and `cast` (interaction physics).

---

## 0. The one-line thesis

A gallery at night. Black architectural space, three rooms of light.
You do not navigate the site — you switch the room.

The site itself is deliberately quiet: near-black canvas, one hairline grid,
no gradients-for-decoration, no glass blobs floating without purpose.
All energy belongs to the media. The UI is the frame, never the painting.

---

## 1. Color

### Base (shared by all states)

| Token        | Value     | Use                                  |
|--------------|-----------|--------------------------------------|
| `--ink`      | `#0A0A0B` | page canvas, never pure black        |
| `--ink-2`    | `#121214` | raised surfaces (reel frame, cards)  |
| `--line`     | `rgba(255,255,255,0.08)` | hairlines, dividers, grid    |
| `--bone`     | `#E8E6E1` | primary text — warm off-white        |
| `--bone-dim` | `#9B988F` | secondary text                       |
| `--mute`     | `#5C5A54` | tertiary, labels, metadata            |

### Brand ambient palettes (applied via `data-brand` on `<body>`)

Each brand owns ONE accent and ONE secondary. Accents are used only for:
active indicator, hover state, 1px keylines, and the wordmark. Never fills.

| Brand          | `--accent` | hex       | `--accent-2` | hex       | Ambient glow (radial, ≤8% opacity) |
|----------------|------------|-----------|--------------|-----------|-------------------------------------|
| graffitiart.lb | raw        | `#E4572E` | tape        | `#F2E863` | spray-dust orange, low, off-center left |
| gloweventslb   | ultraviolet| `#7B61FF` | afterglow   | `#38E1D4` | ceiling wash violet, high, centered  |
| iwillhandpan   | brass      | `#C9A227` | resonance   | `#E8E6E1` | floor candle amber, low, centered   |

Transition between palettes: 600ms crossfade of the ambient glow layer,
simultaneous with the content swap. No color may pop in instantly.

### Contrast rules

- Body text `--bone` on `--ink`: passes AAA.
- `--bone-dim` on `--ink`: passes AA.
- Accents on `--ink` for small text: only `#F2E863` and `#38E1D4` and `#E8E6E1`.
  `#E4572E` and `#7B61FF` and `#C9A227` are for ≥18px text or graphics only.

---

## 2. Typography

Two families. Nothing else.

- **Display / wordmarks:** `Archivo` (variable, weights 400–900), tight tracking.
  Condensed feel via `font-stretch` only if variable font loaded; otherwise
  `letter-spacing: -0.02em` on sizes ≥ 48px.
- **Body / UI / metadata:** `Space Grotesk` (400/500). Metadata in
  uppercase, `letter-spacing: 0.14em`, `--mute` color, ≤12px.

Scale (rem, 1rem = 16px):

| Token    | Size | Line-height | Use                            |
|----------|------|-------------|--------------------------------|
| `--t-hero`  | clamp(3rem, 8vw, 7rem)  | 0.95 | Brand wordmark on switch |
| `--t-1`     | clamp(1.5rem, 3vw, 2.5rem) | 1.1 | Section heads |
| `--t-body`  | 1.0625rem | 1.6 | Paragraph |
| `--t-meta`  | 0.75rem | 1.4 | Uppercase labels |

Copy rule: no sentence may begin with "Welcome to", "Discover", "Experience the",
or "Explore our". Headlines are declarative fragments, not invitations.
(Enforced in the unslop pass.)

---

## 3. Spacing — the architectural grid

12-column grid, `max-width: 1440px`, gutters 24px, page margin clamp(20px, 4vw, 64px).

Vertical rhythm unit: **8px**. Section padding: `clamp(96px, 12vh, 160px)`.
Never use arbitrary values like 13px, 37px, 90px — only the unit scale.

Hairlines (`1px solid var(--line)`) are structural, not decorative:
they mark the top of every section and the baseline of the hero.
One hairline per boundary. Never double lines, never boxes-with-borders.

---

## 4. Motion thesis (cast module)

### The switch is the site

Brand switching is the single signature interaction. Everything else is quiet.

State changes are **crossfades with intent**, not slides:
outgoing layer fades + 4px sink; incoming layer fades + rises from 4px.
Media reel items re-enter staggered 60ms.

### Easing curves (custom, no CSS defaults allowed)

| Token           | cubic-bezier        | Use                                   |
|-----------------|---------------------|----------------------------------------|
| `--ease-out`    | `cubic-bezier(0.16, 1, 0.3, 1)`   | entrances, reveals (expo-out)   |
| `--ease-inout`  | `cubic-bezier(0.87, 0, 0.13, 1)`  | brand switch, palette morph (quintic)|
| `--ease-spring` | `cubic-bezier(0.34, 1.3, 0.64, 1)`| hover lifts only, ≤200ms          |

Durations: hover 150ms, reveal 500ms, brand switch 600ms. Nothing 300ms —
it reads as "default" and kills the thesis.

### Motion physics per brand (media reel behavior)

- **graffitiart.lb** — kinetic: reel items enter with 12px horizontal jitter,
  `--ease-out`, stagger 60ms; active clip has a slow 1.0→1.04 breath (6s loop).
- **gloweventslb** — pulse: ambient glow breathes on a 4s sine, opacity
  0.05↔0.09; reel stagger 40ms, snappier, `--ease-inout`.
- **iwillhandpan** — resonance: everything slower. Switch 900ms for this brand,
  stagger 120ms, glow does a single expanding ring on switch (800ms, once).

### Forbidden

- No parallax. No scroll-jacking. No bounce-easing on layout.
- No gradient text. No glassmorphism panels behind content (glass is allowed
  only on the floating brand switcher pill).
- No auto-playing audio. No cursor effects. No loaders that spin.
- Nothing animates unless it responds to state or reveals content.

### Reduced motion

All transitions collapse to 1ms opacity. Glow breathing and breath loops off.
Reel swaps become instant. Non-negotiable.

---

## 5. Components & surfaces

- **Brand switcher** — floating pill, bottom-center, `backdrop-filter: blur(12px)`,
  `background: rgba(10,10,11,0.55)`, 1px `--line` border. Three wordmark buttons.
  Active: accent keyline underneath (2px), `--bone` text. Hover: `--bone-dim`.
  This is the ONLY glassmorphism allowed.
- **Media reel** — horizontal strip, one row, aspect-locked clips, gap 12px,
  clipped to the grid columns. Frame surface `--ink-2`, radius 4px only.
- **Ambient glow** — fixed-position radial-gradient div behind content,
  per-brand palette, ≤8% opacity, crossfaded on switch. No WebGL, CSS only.
- **Section structure** — meta label (uppercase, `--mute`), hairline, head, body.
  No icons-as-decoration. lucide-react icons only for functional affordances
  (close, play, external link), 1.5px stroke, `--bone-dim`.

---

## 6. Copy voice

Terse, declarative, factual. The brands speak in fragments:
"Kinetic street art. Murals, walls, live installations." — yes.
"Welcome to the world of urban creativity!" — never.

No exclamation marks. No em-dash confetti. No "where X meets Y".
Contact section: one line, real addresses/handles, nothing more.

---

## 7. Token files of record

- CSS custom properties: `src/index.css` `:root` + `[data-brand=...]` blocks.
- Motion constants: `src/lib/motion.ts` (durations, eases, staggers per brand).
- Brand data: `src/lib/brands.ts` (single source for copy, media lists, palettes).

Any value not traceable to this file is a bug.
