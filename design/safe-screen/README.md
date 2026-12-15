# Ecrin Safe · design review

**A keeps the familiar layout. B makes the withdrawal the first thing you can act on.** I’d test B with a pending withdrawal. Ask someone to check the destination and stop the withdrawal. If the diamond distracts them or the amount is harder to read, keep A’s balance treatment and B’s order.

Open [index.html](index.html) locally for both animated studies. Choose the state, language and theme, then Replay. Only the review controls work. The phone controls are illustrations. The viewer loads IBM Plex from Google Fonts and uses system fallbacks offline. GitHub’s SVG previews may use fallback fonts. Each source artboard is 390 × 844 pt.

## Five things that hold the current screen back

I reviewed the [demo markup](../../app/wallet-demo/index.html), [Safe panel in demo.js](../../app/wallet-demo/demo.js) and [wallet.css](../../app/wallet-demo/wallet.css) at 39476b19. The [live demo](https://ecrinprotocol.app/wallet-demo/) was inaccessible through the web reader. These are source-based findings, not observations from a device.

1. **The hero spends too much height before Cancel.** The diamond stage can occupy 316 pt before the total, status, rules and two actions. On a short viewport the person checking a withdrawal may have to scroll to stop it. A compresses the stage. B moves the entire withdrawal up.
2. **Three cues compete to tell time.** The diamond perimeter, timer next to the level and timer above the withdrawal bar all describe the next wait. With several withdrawals, the hero can only represent one. Keep one clock in each withdrawal card, beside the amount and destination.
3. **The level sounds like a security verdict.** “Fortress” and “Exposed” come from the share of funds in the Safe. That share says little about the rules or a freeze. Show the actual state instead. If the share is retained in details, label it as a percentage of the portfolio.
4. **The rules strip assumes short English labels.** Three equal cells use nonwrapping captions like “a day, at most.” French needs room, especially beside a token amount. Use short noun labels, paired values and a visible Rules link. Allow the strip to grow.
5. **The perpetual light looks like work in progress.** The eight-second runner has a layered glow even at rest. That borrows the visual language of sending. Give opening a single settling motion and reserve the orbit for an actual transaction.

## A · Refined / B · Bolder

Left is A. Right is B. All amounts and deadlines are illustrative. The empty state represents an existing Safe with zero balance. Keep the separate Open my Safe flow for someone without a Safe.

### One withdrawal

A keeps the total outside the mark. B brings Cancel up by 158 pt. The amber line shows time remaining. Release is unavailable while waiting.

**English**

| A | B |
| --- | --- |
| ![A pending](A-pending.svg) | ![B pending](B-pending.svg) |

**Français**

| A | B |
| --- | --- |
| ![A pending-fr](A-pending-fr.svg) | ![B pending-fr](B-pending-fr.svg) |

### Empty Safe

A keeps the rules above the first deposit. B leads with what to do and explains when cancellation is possible. Neither assigns a risk grade to a zero balance.

**English**

| A | B |
| --- | --- |
| ![A empty](A-empty.svg) | ![B empty](B-empty.svg) |

**Français**

| A | B |
| --- | --- |
| ![A empty-fr](A-empty-fr.svg) | ![B empty-fr](B-empty-fr.svg) |

### Frozen Safe

A names the freeze under the balance. B uses the first card for the affected network and end time. Both leave Rules within reach.

**English**

| A | B |
| --- | --- |
| ![A frozen](A-frozen.svg) | ![B frozen](B-frozen.svg) |

**Français**

| A | B |
| --- | --- |
| ![A frozen-fr](A-frozen-fr.svg) | ![B frozen-fr](B-frozen-fr.svg) |

## Build sheet

- **Frame** 390 × 844 pt, 47 pt top and 34 pt bottom reserved. Use actual safe-area insets on device. Header 44 pt, title centred, 44 pt minimum tap targets. Horizontal inset 20, full card 350, inner inset 18, radius 18, 1 pt stroke. The footer starts at y780 with a 14 pt disclosure at baseline 804. Keep it visible, expand for wrapping and reserve its height in scroll content.
- **A** Diamond centre (195,185), inner blue face 102 × 120, outer contour 151 × 178. Balance baseline 349. Rules y399, actions y489, withdrawal or freeze y553. Empty card y491.
- **B** Diamond centre (195,234), face 237 × 280, contour echoes at 9 pt vertical increments clipped between y92 and 389. Balance baseline 250. Withdrawal, freeze or empty card y395, actions y595, rules y663 (empty y596). Keep the brand polygons from the demo in both versions.
- **Components** Rules height 74. Action pills 169 × 48, gap 12. Withdrawal card 350 × 180. Timer baseline +29, amount +65, destination and ready time +91. Remaining-time track 314 × 3 at +107. Example 18 h 24 min of 72 h gives 80.24 pt. Buttons 150 × 48 at +121, gap 14. Corner radius 24.
- **Dark** Page #0A1545 → #050A1E, card #111F5C, border #304077, ink #FFFFFF, secondary #C3CDF2, link #A1BBFF, pending #FFCF85, frozen #A7DCFF.
- **Light** Page #F9F9FF → #F2F1ED, card #FFFFFF, border #D2D7E6, ink #0A1545, secondary #485578, link #1E3BFF, pending #894609, frozen #245599.
- **Shared** Primary #3456FF → #1E3BFF with white text. Face #3456FF → #142E9A → #0A1545. Rim #DDEAFF → #5B84FF → #1E3BFF → #709EFF → #EFF6FF. Use a static radial wash. The exact gradient stops, strokes and paths are in each SVG.
- **Type** IBM Plex Sans in pt, size/weight. Total A 42/500, B 31/500. Withdrawal 25/500, title and state heading 20/600, rule values 17/500, buttons 16/500, timer 16/600, labels 15/500, detail 14/400. IBM Plex Mono 14/400 for addresses with first and last four at 600. Use tabular figures. Production line heights 1.15 for totals and 1.35 for body. Artboards specify baselines.
- **Adaptation** At large text sizes let rules become rows, wrap the destination and date separately, stack pills and scroll. Move B’s amount below the diamond if it cannot fit in 200 pt. Never truncate amounts or warnings. Read the full destination to assistive technology. Keep the existing address check and warning flow.

## Opening motion

Use cubic-bezier(0.22, 1, 0.36, 1) throughout. Quick press 120 ms, normal transition 260 ms, opening reveal 540 ms.

| Time | Layer | Change |
| --- | --- | --- |
| 0 ms | Navigation, disclosure, status card and controls | Already visible and usable. No input delay. |
| 0–540 ms | A diamond or B face and contours | Scale 0.96 → 1 around centre, opacity 0.58 → 1. All facets move together. |
| 90–350 ms | Balance group | Translate Y +6 → 0 pt, opacity 0.65 → 1. Never count money up from zero. |
| 540 ms | Entire screen | Rest. No loop or replay on balance or timer updates. |

Reduce Motion shows the final frame immediately. Animate transforms and opacity on separate layers. Keep gradients static. Profile against 8.33 ms per frame on a 120 Hz iPhone before shipping. Device performance and final typography have not been measured.

## Behaviour to preserve

- These views show a single Ethereum Safe. Keep network-specific rules scoped to the selected Safe. Keep aggregate holdings, other networks, conditional v2 cards, settings, history and the existing on-chain disclosure below the fold. The pinned beta notice supplements the full warning.
- Keep the existing timing, trusted-address exceptions, guardian permissions and stale-data restrictions. A countdown expiring means ready for release, never an automatic success animation. Use the existing eligibility checks for Release, Cancel and Withdraw. The frozen example has no pending items. If a withdrawal exists during a freeze, continue to show its details and eligible actions.
- Keep the full existing rule editor. The new header shortcut and summary lead there. No signing, network requests to a wallet, live balances or rule changes are included.
