# Local end-to-end checks (wallet and homepage)

Playwright scripts used to check the wallet and the homepage before every build. Chromium is preinstalled in the
cloud container (`require('playwright')`). Paths resolve from this folder; set ECRIN_ROOT to override the repo root.

## Wallet against a local chain
1. Start a local chain and keep it running in the background: `cd evm && npx hardhat node --port 8545`
2. Deploy the Safe contracts on it (v1 + v2; the addresses are deterministic, see contracts.json):
   `cp tools/e2e/local-deploy.js evm/scripts/_ld.tmp.js && (cd evm && npx hardhat run scripts/_ld.tmp.js --network localhost); rm evm/scripts/_ld.tmp.js`
3. Build the wallet: `cd extension && node build.mjs` (0 "✘").
4. Run a script: `NO_PROXY=127.0.0.1,localhost node tools/e2e/<script>.js`
   - `h.js` is the harness: serves app/ at localhost:7777 and opens /wallet/; env VW/VH (viewport), DSF (pixel
     ratio), LANG2=fr, THEME=light, ETHPX (mock price). `onboard.js` imports Hardhat's public test phrase.
     `chain.js`: time travel, funding, contract calls.
   - `vt.js`: the Safe screen from the real contracts (no Safe, empty, protected, waiting, hidden, cancelled, ready,
     released) with layout checks at four phone sizes. TAG names the shots, OUT is their folder, FAST=1 skips two states.
   - `vt-states.js`: its rare states (frozen, rescue, heir, upgrade, several networks, unavailable) from made-up data.
     Needs a debug build (see the top of the file), never committed.
   - `wf.js`: withdrawal flow, cancel, and History timeline alignment (dx/dy must be 0).
   - `solm.js`: Mainnet mode with Solana selected: Protect must say "The Safe isn't on Solana yet".
   Notes: if the chain stopped, every step fails with ECONNREFUSED: restart it and redeploy. After midnight the
   wallet's late-night pause appears before a withdrawal ("Start anyway"). Click hidden confirm buttons with
   `el.click()` inside the page, not Playwright clicks (the bottom bar re-routes taps in its area).

## Homepage (app/index.html and app/site/)
- `live.js`: loads / and /fr/ under the real Content-Security-Policy from app/_headers; reports errors and 404s.
- `steps.js`: one wheel tick at a time through the page; each scroll-driven section (film s, phone w, delay t)
  must move exactly one step per tick (s0.00 s1.00 ...) and then let the page scroll on.
- `perf.js`: frame times per section on a 4x-throttled phone (60 fps = 17 ms). Jank at the very end of the page in
  this test comes from html{scroll-behavior:smooth} fighting scripted scrollTo, not from the page.
