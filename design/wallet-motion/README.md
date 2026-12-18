# Motion · Wallet 0.30.136

Open [index.html](index.html) in the checkout. Use the selectors above the screen for state, language, theme and size. These are isolated visual studies with sample data. Code not audited.

## Motion specimen · page 08

Hold View rules, release, then use Back. Repeat quickly and switch to reduced. Normal also honors the system preference. This specimen demonstrates timing only. Keep the live artwork, navigation direction, Safe rules, gesture completion criteria and interrupted-drag handling.

| Event | Duration | End state | Easing |
| --- | --- | --- | --- |
| Press | 90 ms | scale .975, opacity .86 | cubic-bezier(.2,.75,.25,1) |
| Release or cancel | 160 ms | scale 1, opacity 1 | same |
| Open | 280 ms | 16 pt down to rest, opacity 0 → 1 | same |
| Back | 220 ms | rest to 16 pt down, opacity 1 → 0 | cubic-bezier(.4,0,.6,1) |

Start immediately. Reverse from the current position if interrupted. Keep hit boxes stationary during feedback, avoid stagger delays and restore focus without scrolling. Never wait for animation end to commit state.

### Reduced motion handoff

In extension/popup.css the blanket rule near 422 loses to the later dark declaration near 2121 with higher specificity and !important. Move decorative animation declarations into no-preference blocks or place explicit overrides last. Cover both themes and both aura hosts.

```css
@media (prefers-reduced-motion: reduce) {
  :root[data-theme] .aura::before,
  :root[data-theme] .sf-aura::before {
    animation: none !important;
    transform: none !important;
  }
}
```

Also freeze decorative gleams, rotating strokes, pulses, onboarding and shimmer, including pseudo-elements and JS-driven loops. Stop active loops on preference change. Render the final visible artwork immediately. Keep static loading and busy text, an instant opacity change on press and visible focus. Verify zero running decorative animations on Home, Safe and overlays after switching either theme, closing and reopening, and changing the OS setting live.

## Measurements

Use logical points. IBM Plex Sans 400/500/600, 15 body, 13 supporting text, 10.5 uppercase labels at 0.14 em. Side inset 20, group inset 16, radius 20, dividers 1 at 12% white or 13% navy. Default row 60 minimum, tap area at least 44, icon 20 with 1.6 stroke. See study.css for exact overrides and state dimensions.

Dark base #080F2B, light source #2647B8, ink #F7F9FF, secondary #BAC8EB. Light base #F9F9FC, light source #CAD8FF, ink #101932, secondary #495978. Use the existing wallet theme and artwork. Press 90 ms, release 160 ms, open 280 ms, back 220 ms. Reduced motion removes travel and loops.

## Review frames

**normal**

<img src="normal.png" width="300" alt="normal study">

**reduced**

<img src="reduced.png" width="300" alt="reduced study">
