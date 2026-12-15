# Ecrin design principles

Read this before every design task. It applies to the wallet (iPhone, Android, Chrome extension, web), the website,
store images and anything else that carries the Ecrin name.

Ecrin is a premium, high-end product. Every design must feel minimal, quiet and expensive, like a private bank's app,
never playful or "app-like". If in doubt, remove something.

## Colour
- Deep navy backgrounds; white and soft periwinkle text.
- Ecrin blue only as a single accent.
- Status colour (amber pending, green ready, light blue frozen) only as a small dot, a fine line or small text,
  never as big filled blocks.

## Lines and surfaces
- Hairlines (1 pt, about 8% white) instead of borders.
- Glass (a faint gradient, 2–5% white) instead of solid cards.
- No heavy shadows, no thick bars, no saturated fills.

## Typography does the work
- Labels: small spaced capitals (about 10.5 pt, letter-spacing 0.12–0.18em, muted).
- The key figure: large and light-weight, tabular digits, dimmed cents.
- Few sizes overall. IBM Plex Sans; IBM Plex Mono for addresses (first and last characters stressed).

## Buttons
- Main action: solid white with navy text (navy with white text in light theme).
- Everything else, Cancel included: a fine 1 pt outline.
- 44 pt tall; thin line icons (1.6 pt stroke).

## The diamond
- A hairline outline with a faint inner glow, never a filled shape.
- Motion is slow and rare: one settle on opening, a fine light running along the edge.

## Space
- Generous: 20 pt side margins, fewer elements per screen.
- Nothing touches an edge or another element. Text inside the diamond stays clear of its slopes.

## Always
- "Code not audited" wherever the product is described. Never "beta" in App Store versions.
- English and French (French text runs about 25% longer).
- Dark and light themes.
- Everything fits on a 360 pt-wide phone.
- Plain words: say what happens and what the person can do.
- No gambling imagery or brands.

## How to deliver
- Work in `design/<topic>/` on the design fork and open a pull request to `lecrabe5000-droid/Ecrin`.
- iPhone-size mockups (390 × 844 pt), English and French, dark and light, plus a build sheet with exact values
  (colours, spacing, sizes, timing).
- Design how things look and read; never change how the Safe works (delays, Cancel, rules).
