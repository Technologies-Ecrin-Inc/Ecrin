# Thursday Dec 24: multisig, Safe v2 phase 3, buying crypto

## 1. Multisig (P1)
**Why:** one key (the mainnet deployer) can stop new deposits on every network. It can't touch money or block a withdrawal.
Two of three signatures should be needed instead.

**Already built:** Actions → evm-pauser (evm/scripts/multisig.js). `multisig` creates a standard 2-of-3 Safe{Wallet} account with
the same address on every network; `propose` offers it the role; the multisig then accepts.

1. Owner: 3 signer addresses, on 3 separate devices, at least one a hardware wallet, one kept somewhere else. Their order sets
   the multisig's address, so it must be the same everywhere. Never one recovery phrase for two of them.
2. Owner: sign one test message with each, to prove it works before it holds a role.
3. Owner: top up the deployer's gas. Dec 22: Arbitrum is empty, Ethereum nearly empty, BNB Chain very low;
   Polygon, Avalanche and HyperEVM have some; Base and Optimism still to read.
4. Claude, after a go per step: create it on one cheap network, propose, owner accepts (two signatures), check with `status`.
5. Then the other networks, Ethereum last. HyperEVM also has a fee role (`propose-fee`).
6. Update admin-keys.md and the Security page.
7. Sui: destroy the upgrade cap (irreversible). Separate decision.

## 2. Buying crypto (P2)
**Already built:** MoonPay buying and selling, in test mode. What's missing is a live account.

| | MoonPay | Transak | Banxa |
|---|---|---|---|
| Canada: buy | Interac, cards | Interac, cards | Interac, wires, cards |
| Canada: sell | Bank, PayPal or card listed; Interac is for buying only | not confirmed | Interac under $25,000 a day, EFT above |
| Quebec | Terms have Quebec clauses; availability not confirmed | not confirmed | not confirmed |
| Fees | "from 1%" by bank; cards not confirmed | not confirmed | not published as numbers |
| To go live | Company check, then live keys | Company check, then live keys | not confirmed |
| Work for us | none to little | about the same as MoonPay took | about the same as MoonPay took |

From the providers' own pages, read through search on Dec 22; each site still has to be checked directly.

**Recommendation:** start MoonPay's company check, since the work is done. Ask all three the same questions first:
Are Quebec residents covered, for buying and selling, and under whose licence? What does a customer pay in total by Interac and by
card? Is there a minimum volume or a setup fee? Is our role anything more than a link to your page?
Whether Ecrin itself needs a registration (AMF, FINTRAC) for this is a question for a lawyer.

## 3. Safe v2 phase 3 (P3)
Testnet screens in the app, then the rescue relay. Only after 1 is moving.
