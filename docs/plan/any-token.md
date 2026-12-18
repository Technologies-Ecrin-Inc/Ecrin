# Brief: any token in the Safe (EVM)

Approved by the owner (Dec 16). Start in a fresh session. Read docs/plan/BACKLOG.md and design/PRINCIPLES.md first.
Follow the standing rules there: plan before changing the wallet, ask before anything on mainnet, keep "not audited".

## Goal
Protect lets you pick any ERC-20 you hold on an EVM network, not only the native coin and USDC. The Safe shows each
token with its own amount and withdrawals, using the same diamond row as today's withdrawals.

## Fix first: precision (money correctness)
The Safe client keeps token amounts as JS numbers (`app/evm.js`, `token()`: `Number(r.balance)`, `Number(w.amount)`).
Numbers lose precision past 2^53 base units: an 18-decimal token above ~0.009 units is rounded. Switch Safe token
amounts to BigInt end to end (client, engine, wallet maths, display) before any 18-decimal token is allowed.
USDC (6 decimals) is unaffected today, but the same code path must stay exact.

## Plan
1. BigInt amounts for Safe tokens: `app/evm.js` (token fetch, ops), `extension/src/chains.js` (EVM engine: vault(),
   protect/request/cancel/execute with an asset that can be a token address), `extension/src/popup.js` (amounts, `amt()`,
   parse, percentages, Max, worth totals).
2. Token discovery per network: tokens held in the wallet (`S.extra`, from `loadExtras`), tokens remembered from
   earlier deposits (store per owner+network on deposit), and `TokenDeposited(owner, token)` events for this owner as a
   fallback. Read each with `getTokenVault(owner, token)` (no allowlist on the contract).
3. Protect picker: native, USDC, then other held tokens with balances; unknown or likely-spam tokens (`isSpam`,
   `tokHidden`) behind "Show all tokens".
4. Caution A: tokens whose balance grows by itself (stETH and other rebasing tokens): warn, or don't offer them. The
   Safe records the amount at deposit, not the growth.
5. Caution B: tokens with no price or no known logo still work, shown with their symbol and a neutral diamond.
6. Safe screen: one row per token in "In your Safe" (coin-coloured diamond, see `coinMark` in popup.js) and the same
   withdrawal rows; History entries keep the token symbol.
7. Contracts: no change. EcrinVault/EcrinSafe already take any token (fee-on-transfer and USDT-style handled).

## Test (local chain, before any phone build)
- Deploy a test ERC-20 with 18 decimals and one fee-on-transfer token on the local Hardhat chain (scripts in the
  scratch harness: local-deploy.js, e2e/sb.js and e2e/wf.js show how).
- Deposit 1234.567890123456789012 units; check the Safe shows exactly that, then withdraw part, cancel, release.
- Max with an 18-decimal balance must not leave dust or fail.
- French strings for every new line.
Then one TestFlight/Android build and the owner's phone test.

## Out of scope
Solana and other non-EVM tokens; contract changes; mainnet deploys.
