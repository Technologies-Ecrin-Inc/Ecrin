// Before "Review swap" opens: can this address really pay the network fee? (chains.js / sui.js bridgeCheck)
// Fake networks. Nothing may ever be signed or sent when the fee is short, the token approval included.
import assert from "node:assert/strict";
import http from "node:http";
import * as web3 from "@solana/web3.js";
import { ethers } from "ethers";
import { deriveAccount } from "../src/keyring.js";
import { engine } from "../src/chains.js";
import { suiEngine } from "../src/sui.js";

const acct = deriveAccount("legal winner thank year wave sausage worth useful legal winner thank yellow", { web3, ethers });
const serve = async (answer) => { const s = http.createServer((q, r) => { let b = ""; q.on("data", (c) => (b += c)); q.on("end", () => { const j = JSON.parse(b), one = (c) => ({ jsonrpc: "2.0", id: c.id, ...answer(c) });
  r.setHeader("content-type", "application/json"); r.end(JSON.stringify(Array.isArray(j) ? j.map(one) : one(j))); }); }); await new Promise((ok) => s.listen(0, ok)); return [s, `http://127.0.0.1:${s.address().port}`]; };

// --- Ethereum-style (Arbitrum): 1 gwei base fee, so at most 2 gwei base + tip a unit of gas
const h = (n) => "0x" + BigInt(n).toString(16), W = (n) => "0x" + BigInt(n).toString(16).padStart(64, "0"), Z32 = "0x" + "0".repeat(64);
let bal = 0n, allowance = 0n, sent = 0;
const block = { number: "0x10", hash: Z32.replace(/0$/, "1"), parentHash: Z32, timestamp: "0x65000000", nonce: "0x0000000000000000", difficulty: "0x0", gasLimit: "0x1c9c380", gasUsed: "0x0", miner: "0x" + "0".repeat(40), extraData: "0x", baseFeePerGas: h(1e9), transactions: [] };
const [s1, u1] = await serve((c) => c.method === "eth_chainId" ? { result: h(42161) } : c.method === "eth_getBalance" ? { result: h(bal) } : c.method === "eth_call" ? { result: W(allowance) } : c.method === "eth_getBlockByNumber" ? { result: block }
  : c.method === "eth_gasPrice" ? { result: h(1e9) } : c.method === "eth_maxPriorityFeePerGas" ? { result: h(0) } : c.method === "eth_blockNumber" ? { result: "0x10" } : (/sendRaw/.test(c.method) && sent++, { error: { code: -32000, message: "refused by the test" } }));
const e = engine({ web3, ethers, acct, net: "arbm", dev: { evm: { arbm: { rpc: u1 } } } });
// (ethers remembers an answer for a quarter of a second: wait before each new balance is read)
const raw = { c: e.bridgeCheck, s: e.bridgeSend }, wait = () => new Promise((r) => setTimeout(r, 320));
const check = async (d) => { await wait(); return raw.c.call(e, d); }, send = async (d) => { await wait(); return raw.s.call(e, d); };
const TO = "0x" + "11".repeat(20), USDC = "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", ZERO = "0x" + "0".repeat(40);
const tok = { tx: { to: TO, data: "0xabcd", value: "0x0", gasLimit: h(500_000) }, approval: TO, fromToken: USDC, fromAmount: "1000000" };
allowance = 10n ** 12n; bal = 10n ** 18n;
let c = await check(tok); assert.equal(c.short, false); const need = c.need; assert.ok(need > 0.001 && need < 0.002, String(need)); // 500k gas × 2 gwei + 15%
bal = BigInt(Math.floor(need * 0.98 * 1e18)); c = await check(tok); assert.equal(c.short, true); assert.ok(c.have < c.need);
allowance = 0n; bal = BigInt(Math.floor(need * 1.02 * 1e18)); c = await check(tok); assert.equal(c.short, true, "an approval still to pay counts"); assert.ok(c.need > need);
// paying with ETH itself: the amount plus the fee
const eth = { tx: { ...tok.tx, value: h(10n ** 17n) }, approval: null, fromToken: ZERO, fromAmount: String(10n ** 17n) };
bal = 10n ** 17n; assert.equal((await check(eth)).short, true); bal = 2n * 10n ** 17n; assert.equal((await check(eth)).short, false);
assert.equal(await check({ ...tok, tx: { ...tok.tx, gasLimit: null } }), null); // can't tell: the estimate stays
// sending anyway: refused with the numbers, before the approval is paid for
allowance = 0n; bal = 1000n; await assert.rejects(() => send(tok), (x) => { assert.match(x.message, /Not enough ETH on Arbitrum/); assert.equal(x.gas.short, true); return true; });
bal = 10n ** 17n; await assert.rejects(() => send(eth), /Not enough ETH/); assert.equal(sent, 0, "nothing was sent");

// --- Solana: the dry run says there isn't enough SOL
let err = null; const me = acct.sol.publicKey, ctx = { slot: 1 };
const [s2, u2] = await serve((c) => (/^send/.test(c.method) && sent++, { result: c.method === "getTokenAccountsByOwner" ? { context: ctx, value: [] } : c.method === "getBalance" ? { context: ctx, value: 1_000_000 }
  : c.method === "simulateTransaction" ? { context: ctx, value: { err, logs: [], accounts: [{ data: ["", "base64"], executable: false, lamports: 990_000, owner: "11111111111111111111111111111111", rentEpoch: 0, space: 0 }], unitsConsumed: 1, returnData: null } } : null }));
const so = engine({ web3, ethers, acct, net: "solm", dev: { solRpc: u2 } });
const m = new web3.TransactionMessage({ payerKey: me, recentBlockhash: "11111111111111111111111111111111", instructions: [web3.SystemProgram.transfer({ fromPubkey: me, toPubkey: web3.Keypair.generate().publicKey, lamports: 1 })] }).compileToV0Message();
const sq = { tx: { sol: Buffer.from(new web3.VersionedTransaction(m).serialize()).toString("base64") }, fromToken: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", fromAmount: "5" };
assert.equal((await so.bridgeCheck(sq)).short, false);
err = { InsufficientFundsForRent: { account_index: 0 } }; c = await so.bridgeCheck(sq); assert.equal(c.short, true); assert.equal(c.have, 0.001);
err = { InstructionError: [0, { Custom: 6001 }] }; assert.equal(await so.bridgeCheck(sq), null); // another reason: not the fee

// --- Sui: the simulation says the same
let status = "SUCCESS", why = null, top = null;
const [s3, u3] = await serve(() => (top ? { errors: [{ message: top }] } : { data: { simulateTransaction: { effects: { status, executionError: why && { message: why }, balanceChanges: { nodes: [] } } }, address: { balance: { totalBalance: "3000000" } } } }));
const su = suiEngine({ acct, dev: { suiApi: u3 } }), sd = { tx: { sui: "AAAA" }, fromToken: "0x2::sui::SUI", fromAmount: "5" };
assert.equal((await su.bridgeCheck(sd)).short, false);
status = "FAILURE"; why = "InsufficientGas"; assert.equal((await su.bridgeCheck(sd)).short, true);
why = "MoveAbort"; assert.equal(await su.bridgeCheck(sd), null);
top = "Balance of gas object 10 is lower than the needed amount: 100"; assert.equal((await su.bridgeCheck(sd)).short, true);
assert.equal(sent, 0);
for (const s of [s1, s2, s3]) { s.closeAllConnections(); s.close(); }
console.log("swap fee check ok"); process.exit(0);
