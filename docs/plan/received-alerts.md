# "700 SUI received" alerts: plan (approved and built Dec 21: 0.30.168)

**How:** every minute, read many wallets' balances in one request per network and compare with the last reading. A
balance that went up is an alert: "700 SUI received" / "In your Wallet · Sui".

**Measured (public RPCs, Dec 21):** Multicall3 reads the coin + USDC of 200 wallets in one call on all 8 Ethereum-style
mainnets (0.5-2.9 s; 500 too, except Polygon's size limit). Solana: 100 accounts a call. Sui: 20 addresses a GraphQL query
(5,000-byte limit). So about 1 request a minute per network up to 200 wallets.

**Limits:**
- Cloudflare's per-run request cap is already nearly used by Safe alerts: this runs in its own Durable Object and run.
- Solana's public server refuses Cloudflare's addresses: mainnet needs a private node key (Helius or similar) as a secret.
- Balances don't say who sent it. Sending and receiving within the same minute shows only the difference.
- Coins and USDC first; other tokens later, from the known list only (spam tokens must never notify).

**Swaps (Dec 23):** a swap's result is announced too; guessing which arrival was a swap silenced real money.
**Quiet by design:** no alert for money coming from your own Safe (that has its own alert), or
for dust (under 10 cents since Dec 23; it was $1, unless the coin has no price). First reading of a wallet never alerts.

**Blocks:** A. watcher + Ethereum-style networks, tests. B. Sui, Solana. C. wallet switch "Money received" under alerts
(on with This phone), EN/FR, phone test. Tron, Bitcoin and XRP after.

## Built (Dec 21)
worker/received.js (reading, rules, wording), hub.js (recv_subs, recv_bal, recv_out; /recv every minute in its own call),
POST /api/push/received. App: Settings › Notifications › Coins received; on by itself only for phones with phone alerts
already on. Solana needed no key: the server's Solana connection answers mainnet. Sui: 21 balances max a request.
**Dec 22:** USDT on all ten networks and USDC on BNB Chain (18 decimals); addresses in app/config-tokens.js, checked on-chain.
Wallets a request: 100 (Ethereum-style), 7 (Sui), 33 (Solana); two requests a network a minute, then wallets take turns.
Not yet: other tokens, Tron, Bitcoin, XRP, Telegram and email.
**Checked Dec 21:** Safe alerts follow Solana devnet only, which is right for now: there is no Solana mainnet Safe. Add it with the mainnet deploy.
