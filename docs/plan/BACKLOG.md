# Ecrin backlog

The single list the daily plan is built from. Each morning: pick only what is actionable today and
place it at the time it's relevant: dated checks on their date, work that waits on someone (Apple,
Google, Astra, a build) right after it unblocks, owner tasks inside the owner's hours. Split into
Claude and You, and move nothing down without a reason. Mark items done here as they ship.

## Timing facts
- Owner's time zone: Eastern (Quebec). Plan arrives at 8 AM.
- Owner's hours: 8–9 AM for setup and decisions; through the day only small tasks (a quick test on the phone, a yes/no, a screenshot); 5–10 PM for heavier work (long tests, store forms, reviews, Astra hand-offs).
- Claude works whenever it's unblocked: anything needing the owner's go gets asked in the 8–9 AM block, so the day isn't lost waiting.
- Astra's usage resets around 10 PM Eastern; anything for Astra goes into the evening block.
- iOS build about 40 min, Android about 20 min after a push: ship in the morning so the owner tests at midday.
- Apple review: check every morning; answer the same day.

## Dated
- Dec 21, 05:30 UTC: Safe v2 live test, day-10 check (scheduled).

## Now (this week)
1. **App Store review of 0.30.110** (waiting for review since Dec 14). Check status daily; answer Apple the same day; after approval upload new screenshots and submit the latest store build.
2. **Website redesign (Astra)**: Astra opens a PR on the fork (`design/website`). Claude reviews: claims, phone layout, speed, French. Merge, then ship.
   - No top bar; scroll-driven delay section; 3rd section scroll treatment; real 3D Safe in the 4th section.
3. **Terms page**: still says "testnet beta, don't send real funds". Claude drafts new wording, owner approves.
4. **Android to production**: submit to Google Play review (internal track is green on 0.30.118).
5. **Chrome Web Store**: 0.30.108 in review; resubmit the latest once approved.

## Next
6. **Ethereum mainnet roles**: owner funds the deployer (about 0.0006 ETH), then move the brake and fee roles (owner approves first).
7. **Multisig**: needs 3 signer addresses from the owner.
8. **Safe v2 phase 3** (Testnet app screens + rescue relay) to finish; then phases 4 and 5.
9. **Safe v2 live test**: day-10 check on Dec 21 (scheduled).
10. **MoonPay** on/off ramp.

## Later
11. **Independent audit**: get 2–3 quotes; it gates the Solana mainnet Safe and the "not audited" wording.
12. **Solana Safe v2**.
13. Optional: relay key, Arbitrum test ETH.

## Rules that always apply
- Plan before any change to the wallet or website; edit after the owner says yes.
- Ask before anything on mainnet.
- Keep "not audited" visible in the app and on the site; never claim an audit.
- Push notification when a build is ready to test.
