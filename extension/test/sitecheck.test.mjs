// Phishing shield: a host written with a trailing dot ("uniswaap.org.") is the same site and gets the same warnings.
import assert from "node:assert";
const store = { phishList: { at: Date.now(), block: "evil-claim.example\nuniswaap.org", allow: "" } };
globalThis.chrome = { storage: { local: { get: async () => store, set: async () => {} } } };
const { check, lookalike, clean } = await import("../src/sitecheck.js");
const host = (u) => new URL(u).hostname; // exactly as bg.js derives it
for (const u of ["https://evil-claim.example/", "https://evil-claim.example./", "https://evil-claim.example../", "https://sub.evil-claim.example./"])
  assert.equal((await check(host(u))).phish, true, `blocked: ${u}`);
for (const u of ["https://uniswaap.org/", "https://uniswaap.org./"]) {
  const c = await check(host(u)); assert.equal(c.phish, true, `blocked: ${u}`); assert.equal(c.like?.like, "uniswap.org", `look-alike: ${u}`);
}
assert.deepEqual(lookalike("uniswaap.org."), lookalike("uniswaap.org"));
const ok = await check(host("https://app.uniswap.org./")); assert.equal(ok.phish, false); assert.equal(ok.like, null);
assert.equal(clean("https://Evil.Example.:443/x"), "evil.example");
console.log("sitecheck: trailing dots, ports and subdomains get the same warnings ✓");
