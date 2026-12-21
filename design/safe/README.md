# Safe · iPhone design review

Open [index.html](index.html) in a local checkout with the existing app/fonts directory. The selector, language and appearance buttons above the Safe are preview controls. All balances, clocks, rules, backup states and addresses are example data. There are no network calls to a wallet, storage writes or transactions.

| Withdrawal | Protection | History |
|---|---|---|
| ![Pending on Ethereum](shots/pending.jpg) | ![Rules and recovery](shots/rules.jpg) | ![Lower screen](shots/history.jpg) |

[At rest](shots/protected.jpg) · [Cancelled](shots/cancelled.jpg) · [Ready in French](shots/ready-fr.jpg) · [Frozen in light mode](shots/frozen.jpg) · [Multiple networks in French](shots/networks-fr.jpg)

## Review path

1. Expand a withdrawal. Compare the requested and eligible times. In Ready, try Release and Cancel separately. The selector resets each example.
2. Scroll through Assets into Protection. The total follows into the header. Tap rules to read their explanations. The eye should hide the amounts, allocation, limits and history, even with details open.
3. Check the watched and inherited Safes, then expand History. The final row summarizes funds kept after cancellations.
4. Compare Frozen, Rescue out, Heir claim and Upgrading. Active interventions precede routine controls. The optional upgrade stays in Protection.

## Build sheet

- Reference viewport 390 × 844 pt, screenshots at 2×. Use the native shell’s existing safe areas. Keep preview controls out of the app.
- IBM Plex Sans, 400 and 500 for data and labels, 600 for the screen title. Tabular figures, 45 pt balance, cents at 65% with 73% opacity. Status 15 pt, section headings 18 pt, secondary text 13 pt.
- 20 pt horizontal inset. The diamond stage is 331.5 pt tall at reference size. Size it from the viewport, independently of the selected outcome. At 360 × 600 the stage is 220 pt and the figure is 33 pt. Allow vertical glow beyond the stage. Clip horizontal overflow only.
- Midnight #080F2B with #244ABF at the crown. Ink #F8FAFF, secondary #B8C6E7, translucent hairlines #D1E0FF21. Light background #F6F8FD and ink #0A1638. Amber #FFD086 for waiting, mint #77E6C0 for confirmed outcomes, ice #ACF2FF for frozen. State descriptions stay in text.
- Action height 46 pt, withdrawal buttons 44 pt, radius 18 pt on grouped surfaces. Press 90 ms, release 160 ms. Details expand over 280 ms. One edge pass over 1.65 s, or 1.1 s for mint. The header follows scroll position. Honor reduced motion and avoid replay on balance refresh.
- Preserve production rules, availability checks, confirmation steps and privacy settings. Preview actions switch samples directly. Other routes display a preview notice. Wire real actions only through existing flows. Derive each displayed status from validated network data. Never infer a backup from a key’s existence.
- Keep original timestamps and asset units. Amounts retained after cancellation are illustrative. Use the existing activity model and avoid double counting. Show the audit disclosure in both languages.

## Checks

Chromium at 360 × 600, 375 × 667, 390 × 844 and 430 × 932. All 19 states in English and French with both themes, including hidden balances. Checked horizontal overflow, minimum button height, first visible action for urgent examples, details, rapid taps, reduced motion, scrolling, history expansion, simulated cancellation before and after eligibility, release totals and independent multi-network actions.

Before integration, verify the production build on iOS with larger text, VoiceOver, long balances, real network latency, native safe areas and interrupted navigation. The visual demo does not validate live Safe operations.
