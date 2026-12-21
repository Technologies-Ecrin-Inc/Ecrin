# Ecrin · Account avatars

[Open the local picker](index.html) after downloading the folder. Choose a theme and size, then try editing the name, shape and tint. Save updates just the simulated account. The Home header opens Accounts. The pencil edits a row. Reload clears all samples. Code not audited.

![Account marks](Ecrin.png)

[Dark](Dark.png) · [Light](Light.png)

## Integration for Claude

- Keep the Round 2 Ecrin mark for new accounts, including the blue tile and white diamond. The Wallet tab stays branded regardless of the account choice. The brand reference in marks/default.svg is normalized to the requested grid. Reuse the shipped Ecrin asset in the app.
- Every custom geometry in marks/ uses a 24 × 24 viewBox and a 1.6 currentColor stroke, round joins and caps, no shape fill. Scale the artwork to 82% of the neutral tile. The visible tile is 23 pt on Home and in Accounts, 32 pt in the picker and 40 pt in the preview. Radius 27%. The preview halo is only an editor background.
- Draw the initial as live IBM Plex Sans 500 text, centered at 14, 19 and 24 pt respectively. Use the first letter of the trimmed account name. Keep accents, normalize to NFC and update on rename. If the first character is unsupported, show the default and disable the initial choice until a valid name is supplied. Preserve typed input and never save an empty name.
- Two rows of five choices on both sizes. Mark targets are 58 pt tall at 390 × 844 and 49 pt at 360 × 600. Six 48 pt high swatches share the row. Minimum target 44 × 44. Keep the name of the selected mark and tint adjacent to their labels. Use an additional selection outline and aria-pressed. Tint is disabled for the brand and existing legacy artwork. Never recolor a tile to match the network.
- Keep the original stored Facets, Pixels, Rings and Letter renderers for existing choices. Preserve their style, seed and tint when opening, renaming or cancelling. New options never include a legacy generator or shuffle. The existing-choice frame illustrates a legacy letter. Do not infer a migration from a missing value until older implicitly generated avatars are accounted for.
- Keep a draft separate from the selected wallet. Editing a different row must never switch accounts. Persist the mark identifier and palette key locally only after explicit Save. Cancel and Back discard the draft. Use the current theme to resolve the tint. The gallery is a design specimen, not a storage implementation.
- Press 90 ms, release 160 ms. On selection, update the outline immediately and settle the preview from 97% scale over 160 ms. Open 280 ms, return 220 ms. Respect reduced motion. Avoid loops and shuffle effects.
- Reference inspected at 1fdd28e4. Verify real storage upgrades, native keyboard, dynamic type, account switching and screen reader names in the integrated build.

## Palette

Contrast against #0B0E14 in Dark and Ecrin, and #FFFFFF in Light. Ecrin blue is lifted for smaller strokes and letters on dark backgrounds. The fixed brand tile remains #2F5BFF.

| Tint | Dark and Ecrin | Ratio | Light | Ratio |
| --- | --- | --- | --- | --- |

| Ecrin blue | #557FFF | 5.40 : 1 | #2F5BFF | 5.17 : 1 |
| Slate | #B3C2D4 | 10.66 : 1 | #485B73 | 6.95 : 1 |
| Sage | #93C4B4 | 9.93 : 1 | #346958 | 6.35 : 1 |
| Sand | #D6BD91 | 10.62 : 1 | #785C30 | 6.23 : 1 |
| Rose | #DCA9B1 | 9.52 : 1 | #894B5A | 6.53 : 1 |
| Iris | #BAAFE9 | 9.56 : 1 | #65529A | 6.51 : 1 |

## Screens

| Theme | English | French |
| --- | --- | --- |
| Ecrin | [390 × 844](gallery/02.jpg) · [360 × 600](gallery/03.jpg) | [390 × 844](gallery/04.jpg) · [360 × 600](gallery/05.jpg) |
| Dark | [390 × 844](gallery/06.jpg) · [360 × 600](gallery/07.jpg) | [390 × 844](gallery/08.jpg) · [360 × 600](gallery/09.jpg) |
| Light | [390 × 844](gallery/10.jpg) · [360 × 600](gallery/11.jpg) | [390 × 844](gallery/12.jpg) · [360 × 600](gallery/13.jpg) |

[Default, initial and legacy artwork](gallery/14.jpg) · [Default Home in all themes](gallery/15.jpg)
