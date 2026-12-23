# Ecrin · The withdrawal window

Start with the [interactive study](index.html) in a local checkout or the [one-page system](System.pdf). The first control selects a state, then phone size, language, theme and text scale. Choosing a preset resets the sample. Amounts, fees, clocks and confirmations are simulated. No wallet connection, storage or transfer.

| Safe | Home reminder | Ready |
|---|---|---|
| ![Waiting](screens/pending.png) | ![Home](screens/reminder.png) | ![Eligible](screens/ready.png) |

## For Claude

Keep the current network rules, fee checks, privacy, signing and cancellation safeguards. This study illustrates the ordinary delayed path on Ethereum. A test clock or a tap on Review must never serve as authority to sign, release or report success. Use the actual delay and destination, including trusted-address exceptions. Check the network again on resume, on timer expiry and before any decision. Account for users with different delays by network.

Use a stable request identifier across Safe, Home and Activity. The preview uses a fixed array and a local timer. In production bind each decision to the request, account and network even if a refresh changes the order. Show the full destination for inspection. Leave an unresolved request pending until the network confirms the result. Return to the same position if a request fails. Give a plain error and a way to check status.

### State notes

| Screen | Behaviour |
|---|---|
| [Withdrawal in progress](screens/pending.png) | Keep the amount, destination and countdown together. Cancel opens a separate decision. The fine line shows time elapsed. |
| [Home reminder](screens/reminder.png) | Open the same active request. No second countdown calculation. |
| [Ready](screens/ready.png) | Replace the clock with eligibility. Release and Cancel remain separate choices. |
| [Review cancellation](screens/cancel.png) | Identify the amount and destination before confirming. |
| [Cancelled](screens/kept.png) | Confirm that the funds stayed in the Safe. Avoid showing a new deposit. |
| [Several withdrawals](screens/many.png) | Show ready requests first. Each has its own actions. Try cancelling the second entry. |
| [Review release](screens/release.png) | Explain that release sends the funds and cannot be undone. |
| [Released](screens/released.png) | Show the confirmed destination. An eligible withdrawal has a different status. |
| [Home](screens/home.png) | Show total, Wallet, Safe and owned quantities. Home uses the wallet icon. |
| [Ethereum](screens/coin.png) | Wallet and Safe each have a quantity and fiat value on each network. Keep Protect and Withdraw anchored. Omit Withdraw without protected ETH. |
| [Safe](screens/safe.png) | Retain the diamond, readable delay, blue Protect and persistent early-access disclosure. |
| [Protect amount](screens/protect.png) | Use only spendable ETH on the selected network. Allow a decimal comma. Reserve the sample fee when using the available amount. |
| [Review protection](screens/confirmProtect.png) | Show source, destination, estimated fee and the delay for a future withdrawal. |
| [Protected](screens/protected.png) | Confirm the amount and updated Safe total. |
| [Withdraw amount](screens/withdraw.png) | Exclude amounts already requested. Show where funds will go. |
| [Review withdrawal](screens/confirmWithdraw.png) | Ask to start the delay. Keep this distinct from releasing funds. |
| [Requested](screens/requested.png) | Open the live request. Wallet funds have not increased. |
| [Empty Wallet](screens/empty.png) | Provide one clear route to Receive. |
| [Empty Safe](screens/emptySafe.png) | The Safe already exists. Invite the first deposit. |
| [No Safe](screens/newSafe.png) | Explain the example wait. In production use the existing setup and delay selection. |
| [Loading](screens/loading.png) | Reserve space without a looping shimmer. Use a bounded timeout in the wallet. |
| [Offline](screens/offline.png) | Label cached value, time and network scope. Offer Retry. |
| [Unavailable](screens/missing.png) | Without cache, omit the balance. Never invent a zero. |
| [Hidden](screens/private.png) | Hide amounts and changes. Keep the countdown and Cancel accessible. |
| [Precision](screens/precise.png) | Keep the exact amount visible. Move the symbol to its own line for long values. |
| [Activity](screens/activity.png) | Pending work precedes history. Keep one record through the final outcome. |
| [Delay](screens/rules.png) | Explain when the wait begins and when cancellation ends. |
| [Wallet](screens/wallet.png) | Show the spendable total and Ethereum network breakdown. |
| [Send](screens/send.png) | Carry the spendable source forward. |
| [Receive](screens/receive.png) | Put account and network together before showing an address. |
| [Swap](screens/swap.png) | Carry Ethereum into the existing swap flow. |

Send, Receive and Swap show context only. The study stops before their forms. Secondary shortcuts outside the brief display a preview notice. Rates and fees are examples. The study does not model settlement, actual gas deductions, native keyboards or biometrics. Presets are independent rather than a persistent ledger.

### Button details

![Action controls in both themes](Buttons.png)

| Control | Finish | Placement |
|---|---|---|
| Protect | Small diamond inside a shield. Blue runs from #3C61EF through #3159EB to #284ED8. | Match the Home action, Safe, Ethereum and Protect review. |
| Withdraw | Down arrow into a tray. A narrow highlight defines the top edge. | Same width and height as Protect. |
| Cancel | Return arrow and a single fine outline. | Full width while waiting. Pair it with Release when eligible. |
| Confirmation | Plain high-contrast fill and a single verb or short phrase. | Fixed above the bottom inset. |

Pills use 50 px minimum height, 46 px in compact layouts and requests. Separate paired actions by 12 px. Use a 19 px icon with an 8 px gap and a 16 px medium label. The smaller return arrow is 17 px. Press scales to 98% and returns without bounce. The focus ring sits 2 px outside the control. Disabled buttons keep their position and lose the highlight. No animated reflections or backdrop filters.

### Interaction and accessibility

The [system sheet](System.pdf) gives exact sizes, colours, durations and curves. Use the same blue for Protect in both themes. Keep the bottom inset outside scrolling content. The withdrawal button retains an outline while waiting. Use a separate full-width confirmation on the following view.

Press and return use 85 and 150 ms ease-out. Open and Back take 240 and 200 ms with cubic-bezier(.2,.75,.2,1). Cancel the previous animation on new input. Keep the diamond still during ordinary navigation. A change can trigger a single 360 ms settle on that same curve. A clock tick never triggers motion. Reduced motion uses static feedback and 0 ms transitions. Never announce every tick to a screen reader. Announce eligibility once.

### Verification

Run `python design/withdrawal-focus/verify.py` with Python Playwright and Chromium. The harness serves only local design files and the repository fonts to a mocked origin. It checks element bounds, horizontal overflow, 44 px button minimums and the visibility of Cancel on the waiting screen. It exercises amount validation, Back, cancellation, multiple requests, manual release, empty Safe, privacy, timer width and reduced motion.

31 presets × 3 sizes × 2 languages × 2 themes × 2 text scales = 744 layouts. Phones are 375 × 667, 390 × 844 and 430 × 932. Text scale changes the base from 16 to 21 px. The [small French screen](screens/pending-small-fr-light-large-text.png) combines the shortest height, larger text and light theme. The 74 screenshots are selected examples.

Secondary text contrast against the base is 12.61 to 1 dark and 8.56 to 1 light. Against the top gradient endpoints it is 6.20 and 6.18 to 1 respectively. White on the lightest Protect stop is 5.06 to 1 and 5.59 to 1 at the centre. These are calculated colour pairs, not native-device accessibility certification. Check VoiceOver, TalkBack, actual text scaling, keyboard insets, live fee changes and interrupted gestures in the app before shipping.
