// Account discovery: slow or unreachable networks never make the search skip accounts (src/discover.js).
import { ethers } from "ethers";
import * as web3 from "@solana/web3.js";
import assert from "node:assert";
import { usedIndexes } from "../src/discover.js";
import { deriveAccount } from "../src/keyring.js";

const PHRASE = "test test test test test test test test test test test junk";
const addr = (i) => deriveAccount(PHRASE, { web3, ethers }, i).evm.address.toLowerCase();
let mode = {}, calls = 0;
// A fake network: answers per account index; "slow" fails the first time, "down" always fails.
globalThis.fetch = async (url, opts) => {
  calls++;
  const body = opts?.body ? JSON.parse(opts.body) : null, a = JSON.stringify(body || url).toLowerCase();
  const i = [1, 2, 3, 4, 5, 6, 7].find((k) => a.includes(addr(k).slice(2)));
  const m = mode[i] || "none";
  if (m === "down" || (m === "slow" && !(mode.seen ||= new Set()).has(i + url))) { (mode.seen ||= new Set()).add(i + url); throw new Error("timeout"); }
  if (!Array.isArray(body)) return { ok: true, json: async () => ({ chain_stats: { tx_count: 0 }, mempool_stats: { tx_count: 0 } }) };
  const used = m === "used" || m === "slow";
  return { json: async () => body.map((r) => ({ id: r.id, result: r.method === "getSignaturesForAddress" ? [] : r.method === "getBalance" ? { value: 0 } : used && r.id === 1 ? "0x5" : "0x0" })) };
};
const run = (main = false) => usedIndexes(PHRASE, { web3, ethers, main, pause: async () => {} });

mode = { 1: "used", 2: "used" };
assert.deepEqual([...(await run())], [1, 2]);

// account 2 answers slowly the first time: it's asked again, and found
mode = { 1: "used", 2: "slow", 3: "used" };
const r2 = await run();
assert.deepEqual([...r2], [1, 2, 3]);

// accounts 2 and 3 can't be checked at all: the search doesn't call them unused, carries on past them, and says it's incomplete
mode = { 1: "used", 2: "down", 3: "down", 4: "used" };
const r3 = await run();
assert.deepEqual([...r3], [1, 4]);
assert.equal(r3.incomplete, true);

// nothing answers: it stops after a few tries instead of searching forever, and says so
mode = { 1: "down", 2: "down", 3: "down", 4: "down", 5: "down" };
const r4 = await run();
assert.deepEqual([...r4], []);
assert.equal(r4.incomplete, true);
console.log("discovery ok");
