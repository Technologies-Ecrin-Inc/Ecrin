// Finding tokens by itself: the question sent, the answers accepted, and what gets shown.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { lensData, lensRead, scanTokens, SCAN_BATCH } from "../src/tokenscan.js";
const A = (n) => "0x" + n.toString(16).padStart(40, "0"), W = (n) => BigInt(n).toString(16).padStart(64, "0"), who = A(0xabc);
const coin = (n, p, k = "arbm", dec = 18) => ({ s: "T" + n, n: "Token " + n, p, on: { [k]: [A(n), dec] } });
assert.throws(() => lensData(who, ["0x12"]), /Bad token/); assert.equal((lensData(who, [A(1), A(2)]).length - 2) % 2, 0);
assert.deepEqual(lensRead("0x", 5), []); assert.deepEqual(lensRead("0x" + W(3) + W(9), 5), [[3, 9n]]);
assert.throws(() => lensRead("0x" + W(5) + W(9), 5), /Bad answer/); assert.throws(() => lensRead("0x1234", 5), /Bad answer/);
const E18 = 10n ** 18n, coins = Array.from({ length: SCAN_BATCH + 10 }, (_, i) => coin(i + 1, 1)).concat(coin(9001, 1, "ethm")); coins[1].p = null; let calls = 0;
const call = async (d) => { calls++; assert.ok(d.includes(W(who).slice(24))); return calls === 1 ? "0x" + W(0) + W(5n * E18) + W(1) + W(7) + W(2) + W(E18 / 1000n) + W(3) + W(90n * E18) : "0x" + W(9) + W(20n * E18); };
const got = await scanTokens({ who, k: "arbm", coins, call });
assert.equal(calls, 2, "one read per batch"); assert.deepEqual(got.map((t) => t.symbol), ["T4", `T${SCAN_BATCH + 10}`, "T1", "T2"], "most valuable first, dust left out, unknown price kept");
let asked = ""; await scanTokens({ who, k: "arbm", coins: coins.slice(0, 3), skip: new Set([A(2)]), call: async (d) => { asked = d; return "0x"; } }); assert.ok(!asked.endsWith(A(2).slice(2)) && asked.includes(A(1).slice(2) + A(3).slice(2)), "tokens already shown aren't asked again");
await assert.rejects(scanTokens({ who, k: "arbm", coins, call: async () => { throw new Error("down"); } }), /down/);
const art = new URL("../../evm/artifacts/contracts/lens/TokenLens.sol/TokenLens.json", import.meta.url);
if (existsSync(art)) assert.ok(lensData(who, [A(1)]).startsWith(JSON.parse(readFileSync(art)).bytecode), "the compiled lens matches its source");
console.log("token scan: 1 passed, 0 failed");
