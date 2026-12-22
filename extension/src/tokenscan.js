// Finds the tokens an address holds, without the user adding them: the EVM networks have no list of what an address holds,
// so the wallet asks about every token in Ecrin's coin list at once. LENS is evm/contracts/lens/TokenLens.sol, compiled: it is
// never deployed, it runs inside a read-only eth_call and answers only with the tokens held. Tokens outside the list are never
// shown this way (that's where airdrop scams live); they can still be added by address.
const LENS = "0x608060405234801561000f575f80fd5b506040516101a83803806101a883398101604081905261002e916100c6565b60148151046020820160405160608101806370a0823160e01b83528660048401525f5b858110156100ab576014810285015160601c5f60408601526020604086016024878462030d40fa905060203d148116156100a257604085015180156100a0578284528060208501526040840193505b505b50600101610051565b5081810382f35b634e487b7160e01b5f52604160045260245ffd5b5f80604083850312156100d7575f80fd5b82516001600160a01b03811681146100ed575f80fd5b602084810151919350906001600160401b038082111561010b575f80fd5b818601915086601f83011261011e575f80fd5b815181811115610130576101306100b2565b604051601f8201601f19908116603f01168101908382118183101715610158576101586100b2565b81604052828152898684870101111561016f575f80fd5b5f93505b828410156101905784840186015181850187015292850192610173565b5f868483010152809650505050505050925092905056fe";
const word = (v) => BigInt(v).toString(16).padStart(64, "0");
export const SCAN_BATCH = 600, SCAN_KEEP = 40, SCAN_DUST = 0.01;

/** The eth_call data asking for `who`'s balance in every token of `addrs`. */
export function lensData(who, addrs) {
  const l = addrs.map((a) => { if (!/^0x[0-9a-fA-F]{40}$/.test(a)) throw new Error("Bad token address"); return a.slice(2).toLowerCase(); }).join("");
  return LENS + word(who) + word(64) + word(l.length / 2) + l.padEnd(Math.ceil(l.length / 64) * 64, "0");
}
/** Its answer: [[index, balance]], only tokens with a balance. Throws on an answer that doesn't fit the question. */
export function lensRead(hex, count) {
  const h = String(hex || "").replace(/^0x/, ""); if (h.length % 128 || !/^[0-9a-f]*$/i.test(h)) throw new Error("Bad answer");
  const out = [];
  for (let i = 0; i < h.length; i += 128) { const at = BigInt("0x" + h.slice(i, i + 64)); if (at >= BigInt(count)) throw new Error("Bad answer"); out.push([Number(at), BigInt("0x" + h.slice(i + 64, i + 128))]); }
  return out;
}
/** The listed tokens `who` holds on network `k`: [{ mint, symbol, name, dec }], most valuable first, without dust.
 *  `coins` is Ecrin's coin list, `call(data)` makes the read, `skip` holds addresses the wallet already shows (lower case). */
export async function scanTokens({ who, k, coins, call, skip = new Set() }) {
  const all = coins.filter((c) => c.on?.[k] && !skip.has(String(c.on[k][0]).toLowerCase())).map((c) => ({ mint: c.on[k][0], dec: Number(c.on[k][1]), symbol: String(c.s).slice(0, 12), name: String(c.n || c.s).slice(0, 40), p: c.p }));
  const parts = []; for (let i = 0; i < all.length; i += SCAN_BATCH) parts.push(all.slice(i, i + SCAN_BATCH));
  // One after the other: sent together they'd be bundled into one request too big for Ecrin's private relay (64 KB), and
  // the wallet would fall back to the public node, which private mode is there to avoid.
  const got = []; for (const c of parts) got.push(...lensRead(await call(lensData(who, c.map((t) => t.mint))), c.length).map(([i, raw]) => ({ ...c[i], raw })));
  const val = (t) => (t.p > 0 ? (Number(t.raw) / 10 ** t.dec) * t.p : null);
  return got.filter((t) => t.raw > 0n && (val(t) == null || val(t) >= SCAN_DUST)).sort((a, b) => (val(b) ?? 0) - (val(a) ?? 0)).slice(0, SCAN_KEEP).map(({ mint, symbol, name, dec }) => ({ mint, symbol, name, dec }));
}
