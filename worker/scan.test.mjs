// Tests for AlertHub.scan: reading a network's new blocks in windows its RPC accepts. Run: node worker/scan.test.mjs
import { register } from "node:module";
register("data:text/javascript," + encodeURIComponent(`export async function resolve(s, c, n) { if (s === "cloudflare:workers") return { url: "data:text/javascript,export class DurableObject {}", shortCircuit: true }; return n(s, c); }`));
const { AlertHub } = await import("./hub.js");

let passed = 0, failed = 0;
const test = async (name, fn) => { try { await fn(); passed++; } catch (e) { failed++; console.log("FAIL", name, "\n ", e.message); } };
const ok = (c, m) => { if (!c) throw new Error(m || "expected true"); };

const HEAD = 5_000_000;
// An RPC like Arbitrum's free ones: logs for 100 blocks at most
function fakeRpc(limit) {
  const calls = [];
  globalThis.fetch = async (_url, init) => {
    const { method, params } = JSON.parse(init.body);
    if (method === "eth_blockNumber") return { json: async () => ({ result: "0x" + HEAD.toString(16) }) };
    const span = parseInt(params[0].toBlock, 16) - parseInt(params[0].fromBlock, 16) + 1; calls.push(span);
    return { json: async () => (span > limit ? { error: { message: `ranges over ${limit} blocks are not supported on free plan` } } : { result: [] }) };
  };
  return calls;
}
const hub = (cursor) => { const kv = new Map(cursor ? [["c", String(cursor)]] : []); return { kv, get: (k) => kv.get(k) ?? null, set: (k, v) => kv.set(k, String(v)), health: AlertHub.prototype.health }; };
const E = { rpc: "https://rpc.example" }, head = HEAD - 2;
// the window's work: asks for its logs (like tickEvm does) and fails the way the RPC answers
const reader = (h, net) => AlertHub.prototype.scan.call(h, net, E, "c", async (from, to) => { return fetch(E.rpc, { method: "POST", body: JSON.stringify({ method: "eth_getLogs", params: [{ fromBlock: "0x" + from.toString(16), toBlock: "0x" + to.toString(16) }] }) }).then((r) => r.json()).then((j) => { if (j.error) throw new Error("eth_getLogs: " + j.error.message); }); });
const hl = (h) => JSON.parse(h.kv.get("health:c"));

await test("Arbitrum: 100-block windows, 4 a minute, progress saved", async () => {
  const calls = fakeRpc(100), h = hub(head - 3000); await reader(h, "arbm");
  ok(calls.length === 4 && calls.every((s) => s === 100), `calls ${calls}`);
  ok(Number(h.kv.get("c")) === head - 3000 + 400, `cursor ${h.kv.get("c")}`); ok(hl(h).err === null, "no error left");
});
await test("Base, 1 request a minute: a refused 2,000 is halved within that minute until accepted", async () => {
  const calls = fakeRpc(100), h = hub(head - 400); await reader(h, "basem");
  ok(calls.at(-1) === 62 && Number(h.kv.get("span:c")) === 62, `calls ${calls}`); // (windows near the head are capped at it)
  const before = calls.length; await reader(h, "basem"); ok(calls.length - before <= 1, "the next minute starts with the size that worked");
  ok(Number(h.kv.get("c")) > head - 5000, "it moved forward"); ok(hl(h).err === null, "no error left");
});
await test("Never re-reads the same failing range forever: progress is kept window by window", async () => {
  fakeRpc(100); const h = hub(head - 3000); await reader(h, "arbm"); const c1 = Number(h.kv.get("c")); await reader(h, "arbm");
  ok(Number(h.kv.get("c")) === c1 + 400, "the second minute continues where the first stopped");
});
await test("Far behind (days): skips to the recent blocks and says so in health", async () => {
  fakeRpc(100); const h = hub(head - 3_000_000); await reader(h, "arbm");
  ok(head - Number(h.kv.get("c")) <= 3600, "now within about 15 minutes of Arbitrum"); ok(hl(h).skipped > 2_000_000, `skipped ${hl(h).skipped}`);
});
await test("Up to date: no request beyond the head", async () => {
  const calls = fakeRpc(100), h = hub(head); await reader(h, "arbm"); ok(calls.length === 0, `calls ${calls}`); ok(hl(h).behind === 0);
});
await test("Another kind of error stops the minute and keeps the cursor (that range is tried again next minute)", async () => {
  globalThis.fetch = async (_u, init) => { const { method } = JSON.parse(init.body); return { json: async () => (method === "eth_blockNumber" ? { result: "0x" + HEAD.toString(16) } : { error: { message: "internal server error" } }) }; };
  const h = hub(head - 500); await reader(h, "arbm"); ok(Number(h.kv.get("c")) === head - 500, "cursor unchanged"); ok(/internal/.test(hl(h).err), "error recorded");
});
await test("Rate limited: stops for this minute without shrinking windows or losing progress", async () => {
  let n = 0; globalThis.fetch = async (_u, init) => { const { method } = JSON.parse(init.body); return { json: async () => (method === "eth_blockNumber" ? { result: "0x" + HEAD.toString(16) } : ++n > 1 ? { error: { message: "rate limited" } } : { result: [] }) }; };
  const h = hub(head - 3000); await reader(h, "arbm"); ok(Number(h.kv.get("c")) === head - 3000 + 100, `cursor ${h.kv.get("c")}`); ok(n === 2, `requests ${n}`);
});
await test("First run on a network: starts at the head", async () => {
  fakeRpc(100); const h = hub(0); await reader(h, "arbm"); ok(Number(h.kv.get("c")) === head);
});
console.log(`${passed} passed, ${failed} failed`); if (failed) process.exit(1);
