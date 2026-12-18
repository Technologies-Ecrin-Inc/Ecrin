# Ecrin Wallet · Visual handoff for Claude

Reference 0.30.137 · 3e7adfa5 · design only · sample values · Code not audited

## What to implement

Preserve the existing routes, product names, translations, security gates, wallet providers and input handling. Use the reference HTML as a gallery of rendered stills. Its controls switch examples. Never connect its sample actions, balances, addresses or QR to the wallet.

1. Start with the common tokens and the first-screen height budget. Check Home with a withdrawal banner and the keyboard visible on Send.
2. Preserve the current Safe. Reuse the sharp sb-dia path in extension/src/popup.js. Keep the total alone inside the contour, status below, coin-specific request rows and both Cancel and Release when eligible. The old bright, rounded 72 h setup image is obsolete and excluded. The rounded contour is reserved for Home.
3. Apply the remaining views in isolated UI changes. Keep each change reviewable. Use the PDF page numbers and matching PNG names as the visual acceptance reference.
4. Apply motion last. Recheck both themes with accessibility preferences toggled while the app is open. Do not gate logical state transitions on animation events.

## Product checks before integration

- Check the effective localized pending status. The source still contains “Next one leaves” in the Safe summary. It may be replaced later by the translation layer. Verify the final rendered text in both languages. A time means eligible to release, never automatically sent. Show “Ready to release in …” or “Prêt à libérer dans …”. Keep the existing withdrawal decisions and confirmation flow.
- In extension/popup.css the early reduced-motion reset near line 422 can lose to the more specific dark atmo declaration near 2121. Also check light mode near 2274. Gate decorative animation at definition time or place a sufficiently specific reset last. Test both .aura and .sf-aura including pseudo-elements, animated SVG strokes, timers and JS animation loops. Keep functional progress legible with static text.
- For private amounts use the existing masking helper before formatting any visible or accessible label. Do not mount a real number underneath dots, including charts, cached amounts, notification previews and accessibility names. Confirm the intentional disclosure rules for transaction review separately.
- Use the active wallet, chain set and capture timestamp as a unit. A stale single-network amount cannot stand in for an all-network total. Preserve privacy through refetches. Never show a fake zero during loading. Only show empty states after a successful read.
- Keep slide and hold cancellation fixes. No transaction on pointer cancellation, focus loss, interrupted drag or OS gesture. No network switch from Earn. Preserve platform restrictions, scanner availability, password prompts, risk summaries, freeze restrictions, recovery flows and hidden features. Keep the original disclosure copy in production.
- The account switcher, permissions, first-run state and Safe rules remain authoritative in code. The frames isolate visual changes. Preserve conditional rows and mandatory warnings omitted from example data. The four-slide tour advances by explicit input only. Keep Skip distinct from Later.
- Illustration assets and sample glyphs are for visual reference. Reuse the shipped SVG icons and token marks. The fixture QR encodes a preview message, never a real address. The keypad and system bars are alignment references only. Never draw them in the shipped UI.

## Layout and color

All dimensions are logical points. Use 20 side insets, 16 inside a group, 8–12 between related elements, 20–28 between sections. Default row height 60, dense settings 50, controls minimum 44 in each dimension. Header 56. Primary pill 46, full radius, 14 medium label. Secondary pill has a 1 pt outline. Standard icons 20 with 1.6 pt strokes. Eye glyph 15 inside 44. Use a visible focus outline and high-contrast system overrides.

Dark base #080F2A, top wash #244AC8, ink #F8FAFF, supporting #BBC9EF, secondary blue #98AFFF. Warm light base #FAF9F6, top wash #D1DFFF, ink #0D1935, supporting #475979, secondary blue #244ED2. Hairlines 1 at 10% white or 13% navy. Glass is 5% to 2% white in dark. Status amber #FFCC88 / #905509 and ready #83E3C2 / #06745C appear only as small details alongside text. Preserve coin identity colors.

IBM Plex Sans 400/500/600. Label 10.5 medium with 0.14 em tracking, note 13 regular, body 15 regular, controls 14–15 medium, screen title 17 semibold, display 28–30 medium. Main figure 39 regular at −0.045 em with tabular digits and 68% cents. Safe amount 32 or 26 for pending. IBM Plex Mono 13 for addresses with emphasized ends. Use the locale formatter including decimal commas, grouping spaces and currency order. Test the largest supported Dynamic Type settings separately.

Home budget = actual visual height minus top inset, bottom inset, dock and clearance (76), measured header, notices, split, actions and gaps. Subtract only once. At 640 and below move the range control below the actions. Let the diamond occupy the remainder and remove decorative contours before compressing readable text. Keep secondary cards below the four actions. The 360 × 600 stress frame reserves 44 above and 34 below. Use real platform insets at runtime.

Sheets use radius 30, 37 × 4 handle and a 20 pt side inset. Set the action above the actual software keyboard using the visual viewport. Keep the field visible during rotation. Interactive dismissal restores the previous scroll offset on cancellation. Show any transient copy acknowledgement away from the controls and announce it once.

## Motion values

Press 90 ms to 0.975 and 86% opacity on the inner element. Release or cancel 160 ms to rest. Page open 280 ms from 16 pt, back 220 ms toward 16 pt. Use cubic-bezier(.2,.75,.25,1) on entry and cubic-bezier(.4,0,.6,1) on return. Navigation selection 180 ms. Numeric changes 160 ms. On unlock settle the outline once over 280 ms. After a confirmed protection trace the edge once over 420 ms. On eligibility highlight it once over 320 ms. Preserve the current location when interrupted. No spring overshoot. Respect haptic settings and avoid duplicate confirmation feedback.

Reduced motion renders the final state immediately with no positional change, shimmer, ambient movement or decorative loops. The stills describe visual endpoints and intermediate samples. They are not recordings of native interactions.

## Acceptance on real builds

- iOS and Android at the smallest supported heights, extension popup and web. Check keyboard open, landscape, large text, VoiceOver and TalkBack. No actions behind system bars or keyboard. Keep all addresses readable at review.
- Toggle privacy while cached, offline, loading, switching accounts and receiving a new price. Test Wallet, Safe, history, Earn, Protect and Withdraw. Verify screen-reader output and app switcher snapshots.
- Exercise empty, waiting, ready, frozen, cancelled, released and concurrent withdrawals. Match by account, network, Safe and request identifier. Never aggregate by amount. Keep independent actions and actual transaction references.
- On test data only, simulate rejection before broadcast and a connection loss after broadcast. Offer status tracking in the second case. Never suggest sending again until the outcome is known.
- Test repeated navigation during refresh. Preserve input, focus, selection, scroll, transient choices and expansion. Verify no decoration continues under Reduce Motion. Profile actual frame pacing on device.

