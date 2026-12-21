// Tests for worker/received.js. Run: node worker/received.test.mjs (add LIVE=1 to read real balances on every network)
import { step, receivedText, encodeBalances, decodeBalances, readBalances, RECV, ataOf } from "./received.js";
import { createRequire } from "node:module";
let passed = 0, failed = 0;
const test = async (n, f) => { try { await f(); passed++; } catch (e) { failed++; console.log("FAIL", n, "\n ", e.message); } };
const eq = (a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`expected ${JSON.stringify(b)}\n  got ${JSON.stringify(a)}`); };
const P = { ethereum: { usd: 3000 }, sui: { usd: 3 }, solana: { usd: 170 } };
// plays readings in order and returns everything announced, per reading
const play = (net, reads, outs = []) => { let prev = null; const all = []; for (const c of reads) { const r = step(net, prev, c, { prices: P, outs }); prev = JSON.parse(JSON.stringify(r.next)); outs = outs.filter((o) => !r.used.includes(o.id)); all.push(r.say.map((x) => `${x.amount} ${x.asset}`).join("+")); } return all; };
const U = "300000000";
await test("the first reading never alerts, however much is there", () => eq(play("arbm", [{ nat: "5", usdc: U }, { nat: "5", usdc: U }]), ["", ""]));
await test("money that arrives is announced once, on the next reading", () => eq(play("arbm", [{ nat: "0", usdc: "0" }, { nat: "0", usdc: U }, { nat: "0", usdc: U }, { nat: "0", usdc: U }]), ["", "", "300000000 usdc", ""]));
await test("one the chain took back is never announced", () => eq(play("polm", [{ nat: "0", usdc: "0" }, { nat: "0", usdc: U }, { nat: "0", usdc: "0" }, { nat: "0", usdc: "0" }]), ["", "", "", ""]));
await test("received, then partly spent within the minute: still announced", () => eq(play("arbm", [{ nat: "0", usdc: "0" }, { nat: "0", usdc: U }, { nat: "0", usdc: "100000000" }])[2], "300000000 usdc"));
await test("two in a row: both announced", () => eq(play("arbm", [{ nat: "0", usdc: "0" }, { nat: "0", usdc: U }, { nat: "0", usdc: "350000000" }, { nat: "0", usdc: "350000000" }]).slice(2), ["300000000 usdc", "50000000 usdc"]));
await test("your own swap is silent (0.1 ETH became 299 USDC)", () => eq(play("arbm", [{ nat: "1000000000000000000", usdc: "0" }, { nat: "899000000000000000", usdc: "299000000" }, { nat: "899000000000000000", usdc: "299000000" }]), ["", "", ""]));
await test("paying a little fee in the same minute isn't a swap", () => eq(play("arbm", [{ nat: "1000000000000000000", usdc: "0" }, { nat: "999990000000000000", usdc: U }, { nat: "999990000000000000", usdc: U }])[2], "300000000 usdc"));
await test("a release from your own Safe is silent; the next deposit isn't", () => eq(play("arbm", [{ nat: "0", usdc: "0" }, { nat: "0", usdc: U }, { nat: "0", usdc: U }, { nat: "0", usdc: "600000000" }, { nat: "0", usdc: "600000000" }], [{ id: 1, asset: "usdc", amount: U }]), ["", "", "", "", "300000000 usdc"]));
await test("a coin released from the Safe, minus the fee this wallet paid", () => eq(play("ethm", [{ nat: "0" }, { nat: "999700000000000000" }, { nat: "999700000000000000" }], [{ id: 1, asset: "nat", amount: "1000000000000000000" }])[2], ""));
await test("dust (under $1) is silent", () => eq(play("arbm", [{ nat: "0", usdc: "0" }, { nat: "0", usdc: "990000" }, { nat: "0", usdc: "990000" }])[2], ""));
await test("a balance the network didn't answer is never read as zero", () => eq(play("arbm", [{ nat: "5", usdc: U }, { nat: null, usdc: null }, { nat: "5", usdc: U }, { nat: "5", usdc: U }]), ["", "", "", ""]));
await test("the wording, English and French", () => { eq(receivedText("suim", { asset: "nat", amount: "700000000000" }), { title: "700 SUI received", body: "In your Wallet · Sui" }); eq(receivedText("arbm", { asset: "usdc", amount: "25500000" }, "fr"), { title: "25,5 USDC reçus", body: "Dans votre Wallet · Arbitrum" }); eq(receivedText("ethm", { asset: "nat", amount: "1000000000000000" }).title, "0.001 ETH received"); eq(receivedText("ethm", { asset: "nat", amount: "40000000000000" }).title, "0.00004 ETH received"); });
await test("the balance question matches ethers byte for byte, and answers decode", () => {
  const { ethers } = createRequire(new URL("../evm/package.json", import.meta.url))("ethers"), I = new ethers.Interface(["function getEthBalance(address) view returns (uint256)", "function balanceOf(address) view returns (uint256)", "function aggregate3((address target,bool allowFailure,bytes callData)[]) view returns ((bool success,bytes returnData)[])"]);
  const mc = "0xcA11bde05977b3631167028862bE2a173976CA11", A = ["0x" + "1".repeat(40), "0x" + "ab".repeat(20)], usdc = RECV.arbm.usdc;
  eq(encodeBalances(A, usdc), I.encodeFunctionData("aggregate3", [A.flatMap((a) => [[mc, true, I.encodeFunctionData("getEthBalance", [a])], [usdc, true, I.encodeFunctionData("balanceOf", [a])]])]));
  const n = (v) => ethers.AbiCoder.defaultAbiCoder().encode(["uint256"], [v]); eq(decodeBalances(I.encodeFunctionResult("aggregate3", [[[true, n(7)], [false, "0x"], [true, n(10n ** 24n)], [true, "0x"]]])), ["7", null, "1000000000000000000000000", null]);
});
await test("a wallet's USDC account on Solana", async () => { const { PublicKey } = createRequire(new URL("../extension/package.json", import.meta.url))("@solana/web3.js"), o = "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM", k = (x) => new PublicKey(x);
  eq(await ataOf(o, RECV.solm.usdc), PublicKey.findProgramAddressSync([k(o).toBytes(), k("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA").toBytes(), k(RECV.solm.usdc).toBytes()], k("ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"))[0].toBase58()); });
if (process.env.LIVE) await Promise.all(Object.entries(RECV).map(async ([net, n]) => {
  const a = { evm: ["0x28c6c06298d514db089934071355e5743bf21d60", "0x" + "0".repeat(37) + "bad"], sui: ["0x" + "0".repeat(63) + "2", "0x" + "ab".repeat(32)], sol: ["9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM"] }[n.fam];
  const many = n.fam === "sol" ? a : [...a, ...Array.from({ length: n.batch - a.length }, (_, i) => "0x" + (i + 1e6).toString(16).padStart(n.fam === "sui" ? 64 : 40, "7"))], t = Date.now();
  try { const r = await readBalances(net, many, "https://api.mainnet-beta.solana.com"); console.log(net.padEnd(6), many.length, "wallets", Date.now() - t, "ms | first:", JSON.stringify(r[0]), "| unread:", r.filter((x) => Object.values(x).includes(null)).length); } catch (e) { console.log(net, "FAILED", e.message); }
}));
console.log(`${passed} passed, ${failed} failed`); if (failed) process.exit(1);
