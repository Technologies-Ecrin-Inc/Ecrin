# Ecrin backlog

The single list the daily plan is built from. Each morning: pick only what is actionable today and
place it at the time it's relevant: dated checks on their date, work that waits on someone (Apple,
Google, Astra, a build) right after it unblocks, owner tasks inside the owner's hours. Split into
Claude and You, and move nothing down without a reason. Mark items done here as they ship.

## Priority (decides the order every day)
- **P0, safety:** anything that could lose or lock someone's money, a security issue, or a bug in a shipped build that misleads people about their funds. Drops everything else.
- **P1, launch blockers:** what stands between Ecrin and real users: store approvals (Apple, Google, Chrome), mainnet readiness (roles, multisig), true claims on the site and in the Terms.
- **P2, growth:** the website redesign, onboarding, MoonPay.
- **P3, polish and later:** animations, extra networks, Safe v2 phases 4/5, Solana Safe v2.
Inside a level, first what unblocks others (a store review, an Astra hand-off), then the quickest wins.

## Timing facts
- Owner's time zone: Eastern (Quebec). Plan arrives at 8 AM.
- Owner's hours: 8–9 AM for setup and decisions; through the day only small tasks (a quick test on the phone, a yes/no, a screenshot); 5–10 PM for heavier work (long tests, store forms, reviews, Astra hand-offs).
- Claude works whenever it's unblocked: anything needing the owner's go gets asked in the 8–9 AM block, so the day isn't lost waiting.
- Astra's usage resets around 10 PM Eastern; anything for Astra goes into the evening block.
- iOS build about 40 min, Android about 20 min after a push: ship in the morning so the owner tests at midday.
- Apple review: check every morning; answer the same day.

## Dated
- Dec 19, 8–9 AM block (owner, ~25 min, P1): phone test of the redesign, 0.30.140–0.30.145, iPhone + Android,
  Testnet, English then French once. Done = each line OK or a screenshot of what's off.
  1. Home: everything above the bottom bar on your phone; airplane mode → "Balance unavailable" or last balance
     with its time, never $0; Retry works.
  2. Protect a small amount: closed lock until confirmed, then lock → check once; new Safe total; View Safe, Done.
  3. Safe: start a withdrawal; it shows a full-width Cancel; cancel it and the amount stays in the Safe.
  4. Send: Paste button inside the field, Contacts picker, an amount over balance shows the error; send a small
     amount: Sending → Submitted → Confirmed → View receipt.
  5. Activity: pending withdrawal is one record that expands. Search: pending first, then pills; typing is instant.
  6. Settings: Security section on top with Backup status. Empty account: "Your Wallet is empty" with Get test coins.
  7. Hide balances: no amounts anywhere (Home, Send available, notifications).
  8. Accounts: pencil → edit page, pick a mark and colour, Save; Cancel discards.
  9. Motion: pages slide in smoothly, buttons press without bounce, Home opens fast, only changed digits fade.
- Dec 21, 05:30 UTC: Safe v2 live test, day-10 check (scheduled).

## Done Dec 17–18
- Dec 19: 0.30.146 Send review fixes (buttons on the bottom edge on iPhone, readable fees, Ethereum arrival times, plain
  Total line, no drag handle), steps slide between phases, Home "Beta" footer removed (not audited stays on Safe/Settings/onboarding).
- Terms page: "testnet beta" wording replaced for real money in early access (44332a3b). 0.30.145 on TestFlight and Android (Dec 19, 4 AM UTC).
- Dec 18 night: Astra round 2 redesign shipped in blocks: 0.30.139 avatars, 0.30.140 Home, 0.30.141 Safe and
  protection receipt, 0.30.142 Send, 0.30.143 Activity and Search, 0.30.144 Settings and empty states,
  0.30.145 motion. Tested in the demo only; phone test is the Dec 19 dated item.
- 0.30.125 Solana mainnet Safe fix, 0.30.126 exact token amounts (precision fix), 0.30.127 a page for every token
  (chart, logo, market data), visible checkmark, review warning above the buttons, extension Safe spacing,
  0.30.128 recovery phrase "Later" (checked when real coins arrive). All on TestFlight and Android.
- Website: support form no longer stuck on "Sending…"; old pages, home-screen shortcut and the homepage link open the
  web wallet ("Web app"). Worker: /api/coin-by-contract.
- Contract tests for unusual tokens (evm/test/TokensOdd.test.js): exact 18-decimal amounts, issuer pause/freeze,
  USDT approve; tokens that grow or shrink by themselves shown unsafe (the app refuses them). No contract change.
- When Astra's usage is back: website pull request review (item 2).
- Decided Dec 17: the 8 AM plan stays in the long session (owner's choice).

## Now (this week)
0. **[P1] Google Play production review** (sent Dec 19): store build 0.30.146 (version code 1003146, mainnet only), App access filled in, new screenshots (EN; the listing has no French yet). Check daily; answer Google the same day. Feature graphic still the old one.
0b. **[P2] Any token in the Safe**: shipped in 0.30.129 (Dec 18). Phone test on Testnet: add a test token, Protect
   with Max, withdraw, cancel, check Safe and History. On a new device, Safe tokens appear once the token is in the
   Wallet or added by address (the background scan of past deposits is slow on long chains).
1. **[P1] App Store review of 0.30.110** (waiting for review since Dec 14; still waiting Dec 19, checked 7:50 AM). Check status daily; answer Apple the same day; after approval upload new screenshots and submit the latest store build.
2. **[P2] Website redesign (Astra)**: Astra opens a PR on the fork (`design/website`). Claude reviews: claims, phone layout, speed, French. Merge, then ship.
   - No top bar; scroll-driven delay section; 3rd section scroll treatment; real 3D Safe in the 4th section.
4. **[P1] Android to production**: submit to Google Play review (internal track is green on 0.30.118).
5. **[P1] Chrome Web Store**: 0.30.124 in review (submitted Dec 17); resubmit the latest once approved.

## Next
6. **[P1] Ethereum mainnet roles**: owner funds the deployer (about 0.0006 ETH), then move the brake and fee roles (owner approves first).
7. **[P1] Multisig**: needs 3 signer addresses from the owner.
8. **[P3] Safe v2 phase 3** (Testnet app screens + rescue relay) to finish; then phases 4 and 5.
9. **[P3] Safe v2 live test**: day-10 check on Dec 21 (scheduled).
9a. **[P1] Trust signals** (from an outside review, Dec 16): an About / Team page (company name, how to reach us; owner decides what to show), a public security contact (security.txt + email) and a dated changelog of contract deployments. No bug bounty for now.
9b. **[P1] Wording fixes from the review**: guardian is optional and only speeds things up (never blocks); Solana note next to "not audited" (no mainnet Safe yet, key moves to a multisig first); USDC/USDT can be frozen by their issuer, Safe included (Security page + a note when protecting them in the wallet).
9c. **[P1] Commitments that don't come undone (Safe v2, before mainnet)**: a rule switched off still reopens the door after the rule delay, and people rarely switch it back on. Add to the Safe v2 contract, as choices at Safe setup:
    - "Locked for good": one-way switches. Once on, "Trusted sends also wait" (and optionally: no shorter delay, no higher daily limit, the betting-site warning) can never be turned off for that Safe. Getting out means a new Safe and a normal delayed withdrawal.
    - "Needs my guardian to loosen": any loosening needs the guardian's approval on top of the rule delay.
    - Recommended default for anyone who chooses protection against urges. Draft the exact rules for the owner's approval before building; contract tests; in scope for the audit. The live Ethereum v1 contract is fixed and stays as is.
    - Meanwhile (wallet only): new Safes start with "Trusted sends also wait" on.
10b. **[P3] Safe screen polish, next round** (with the any-token work): hide the "100%" share when there's one coin; "Protect on another network" as a quiet text link; coin-coloured diamonds in "In your Safe" and in History to match the withdrawal rows; a soft haptic and glow when a withdrawal becomes ready; "See all" in History after six entries.
10a. **[P2] Any token in the Safe** (approved Dec 16; precision fix shipped in 0.30.126; wallet side: see 0b): the contract already accepts any ERC-20; let Protect pick any token held on the network (warn on rebasing tokens like stETH, hide unknown tokens behind "Show all").
    - Must first: the Safe client keeps token amounts as JS numbers, which lose precision past 2^53 base units (an 18-decimal token above ~0.009 units). Switch Safe token amounts to exact BigInt end to end before allowing any 18-decimal token. Money correctness, so tests on the local chain with an 18-decimal token, deposit, withdraw, cancel, release.
    - Token discovery: tokens held in the wallet + tokens remembered from deposits + TokenDeposited events for this owner.
    - About a day, then a phone test.
10. **[P2] MoonPay** on/off ramp.

## Later
11. **[P1] Independent audit**: get 2–3 quotes; it gates the Solana mainnet Safe and the "not audited" wording.
12. **[P3] Solana Safe v2**.
13. Optional: relay key, Arbitrum test ETH.

## Rules that always apply
- Plan before any change to the wallet or website; edit after the owner says yes.
- Ask before anything on mainnet.
- Keep "not audited" visible in the app and on the site; never claim an audit.
- Push notification when a build is ready to test.
