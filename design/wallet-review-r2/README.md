# Wallet visual review · Round 2

Open **index.html** locally in a browser. The first selector opens individual states. **Replay · 420 ms** simulates the instant a confirmed event arrives. **0.25×** slows the same curve to 1,680 ms. The operating system’s reduced-motion preference takes priority. All amounts, interactions and QR data are fixtures. Code not audited.

### What changed

- Home uses the existing Ecrin mark for the account and Wallet tab. Keep any user-selected account art. Reserve coin logos for assets and networks. The account sheet uses a 23 pt monochrome outline with the account name as its identifier.
- The Safe keeps the existing sharp contour. The confirmed receipt shows the protected quantity and network, refreshed Safe total, applicable delay, cancellation explanation, View Safe and Done.
- Search shows a pending request, then compact shortcuts, then results. Filter rows in place. Preserve input selection, composition, focus and scroll. The gallery filters local examples only. Claude owns the production index and latency checks.
- Receive keeps the full network above the QR. Center the actual asset mark on a white backing and retain a four-module quiet zone. Use the wallet’s existing error-correction and QR renderer. Copy success changes the original button to ✓ Copied or ✓ Copié without moving it. Only show this state after a successful clipboard write. In the gallery the button simulates success without touching the clipboard.

### Protection motion

| Time from confirmed event | Visual treatment |
| --- | --- |
| Before confirmation | Static closed lock and pending text. No success mark or updated balance. |
| 0–112 ms | Settle the lock 4 pt in SVG coordinates. The shackle seats without bounce. |
| 12–420 ms | Trace one turn of the diamond starting at its apex. Decelerate to a stationary rim. |
| 92–216 ms | Fade the shackle, keyhole and upper edge, keeping the lower stroke continuous. |
| 0–86 ms | Fade the outgoing actions first. Bring in the new actions over 86–210 ms so their labels never overlap. |
| 108–365 ms | Unfold the bottom of the lock into a check using the same SVG path. |
| 82–275 ms | Fade in the receipt and settle it by 6 pt. Reserve the amount and action positions throughout. |
| 420 ms | Stop the frame clock. No pulses, confetti, repeating gleam or duplicate success haptic. |

Use elapsed time with smoothstep 3t² − 2t³ on each interval. Interpolate the SVG control points at display refresh rate. The preview’s pose function is the reference. In production admit one confirmed event per account, network and transaction identity. Duplicate notifications, polling, re-entry and resuming from background must not replay it. Reject stale responses after an account change. Rejection or unknown finality must never show a check. Interrupt on exit. Finish directly at the verified state when hidden or when Reduce Motion becomes active.

The three-day example assumes an ordinary delayed withdrawal with no exception. Read the effective policy, eligibility and actual delay for that Safe. Keep the existing review rules, use the verified transaction amount and wait for a refreshed matching total. Show an unavailable value if needed. Never fabricate a success total or expose hidden amounts. In production remove outgoing labels from the accessibility tree and announce confirmation once.

### Empty Wallet · decision order

Evaluate for the selected account, environment and list scope. Re-evaluate after a scope change. Treat an unread network as unknown. Never classify an asset by its rounded fiat value.

1. **Privacy on.** Show the masked list regardless of the underlying balance. No empty illustration, zero, asset count or Safe-only hint. Keep assistive text masked.
2. **Loading, offline, partial read or failure.** Keep the loading state while resolving. If a matching saved balance exists, label it with its capture time and network scope. Otherwise show Balance unavailable and Retry after prolonged failure. No empty-state flash.
3. **Any holding or incoming transfer.** Any nonzero token quantity, collectible or pending incoming transfer makes the Wallet nonempty, including unpriced tokens and dust. Use the normal list or pending record.
4. **Wallet zero with confirmed funds in the Safe.** Show “Everything is in your Safe” / “Tout est dans votre Safe”. Withdraw opens the existing request flow only where allowed. If blocked, show the applicable restriction and safe route. Never imply immediate availability.
5. **Verified empty.** Only after every in-scope network has responded successfully with zero, with no items from step 3 and no Safe balance still unresolved, show the scoped empty state. Use “On Ethereum” / “Sur Ethereum” or “On all networks” / “Sur tous les réseaux” matching the list. Preserve full test network names.

| | English | Français |
| --- | --- | --- |
| Heading | Your Wallet is empty | Votre Wallet est vide |
| Supporting text | Receive funds to get started. | Recevez des fonds pour commencer. |
| Primary | Receive | Recevoir |
| Secondary, Testnet only | Get test coins | Obtenir des jetons de test |

Receive opens on the current network. Preserve the existing faucet eligibility and asset-specific route. The all-network view must never silently switch networks. Keep the current live safety and disclosure wording wherever it applies.


[Motion clip](protection.mp4) · [Measurements and integration](Build-sheet.md) · [Verification](QA.md)

![Confirmation sequence](confirmation.jpg)

![Scope and empty states](scope.jpg)
