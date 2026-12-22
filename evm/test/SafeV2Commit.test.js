// Safe v2 commitments (9c): one-way switches for people protecting themselves from their own urges. Each switch can be
// added at once and never removed; what it promises holds when a change is asked for and again when it applies.
const { expect } = require("chai");
const { ethers } = require("hardhat");
const { time } = require("@nomicfoundation/hardhat-network-helpers");
const W = require("./wots");

const eth = (n) => ethers.parseEther(String(n));
const HOUR = 3600, DAY = 86400, SIX_MONTHS = 182 * DAY, NINETY = 90 * DAY;
const ZERO = ethers.ZeroAddress;
const [Gentle, Strong] = [0, 1];
const K = { SetWithdrawDelay: 0, SetRuleDelay: 1, SetDailyLimit: 2, SetLockedUntil: 3, SetGuardian: 4, AddTrusted: 5, RemoveTrusted: 6, SetTrustedWaits: 7, SetNoExit: 8, SetWatcher: 9, SetHeir: 10, SetRescueKey: 11, SetCommit: 12 };
const C = { TrustedWaits: 1, NoShorterDelay: 2, NoHigherLimit: 4, GuardianLoosens: 8, BettingWarning: 16 };
const R = { Move: 1 };
const SEED = ethers.keccak256(ethers.toUtf8Bytes("commit test seed"));
const change = (kind, value = 0, addr = ZERO) => ({ kind, value, addr });
const later = (s) => time.increase(s);

async function setup(preset = Gentle) {
  const [owner, guardian, guardian2, thief, heir, heirNew, newWallet, watcher, anyone] = await ethers.getSigners();
  const wots = await (await ethers.getContractFactory("Wots")).deploy();
  const stake = await (await ethers.getContractFactory("SafeStake")).deploy();
  const F = await ethers.getContractFactory("EcrinSafe", { libraries: { Wots: await wots.getAddress(), SafeStake: await stake.getAddress() } });
  const safe = await F.deploy(ZERO, ZERO, ZERO, 0);
  const usdc = await (await ethers.getContractFactory("TestToken")).deploy("USDC", 0);
  await usdc.mint(owner.address, 1_000_000n);
  await usdc.connect(owner).approve(await safe.getAddress(), 1_000_000n);
  await safe.connect(owner).createVault(preset, preset === Gentle ? ZERO : guardian.address, 0, { value: eth(10) });
  await safe.connect(owner).depositToken(await usdc.getAddress(), 500_000n);
  return { safe, usdc, token: await usdc.getAddress(), owner, guardian, guardian2, thief, heir, heirNew, newWallet, watcher, anyone };
}
const last = async (c, who = c.owner) => { const v = await c.safe.getVault(who.address); return v[10][v[10].length - 1].id; };
const ruleDelay = async (c) => Number((await c.safe.getVault(c.owner.address))[2]);
async function queueAndWait(c, ch) { await c.safe.connect(c.owner).proposeChange(ch); const id = await last(c); await later(await ruleDelay(c)); return id; }

describe("Safe v2: commitments", () => {
  it("are added at once, can only grow, and can never be removed", async () => {
    const c = await setup();
    await expect(c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.NoShorterDelay))).to.emit(c.safe, "ChangeApplied");
    expect(await c.safe.commitsOf(c.owner.address)).to.equal(C.NoShorterDelay);
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.NoShorterDelay | C.NoHigherLimit));
    expect(await c.safe.commitsOf(c.owner.address)).to.equal(C.NoShorterDelay | C.NoHigherLimit);
    for (const v of [0, C.NoHigherLimit, C.NoShorterDelay, 32, 255])
      await expect(c.safe.connect(c.owner).proposeChange(change(K.SetCommit, v))).to.be.revertedWithCustomError(c.safe, "Committed");
    expect((await c.safe.getVault(c.owner.address))[10].length).to.equal(0); // nothing queued: a removal is refused, not delayed
  });

  it("trusted sends always wait: turning it off is refused, even after the rule delay", async () => {
    const c = await setup();
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.TrustedWaits));
    expect((await c.safe.getStrict(c.owner.address)).trustedWaits).to.equal(true);
    await expect(c.safe.connect(c.owner).proposeChange(change(K.SetTrustedWaits, 0))).to.be.revertedWithCustomError(c.safe, "Committed");
  });

  it("no shorter delay: both delays can only go up", async () => {
    const c = await setup();
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.NoShorterDelay));
    await expect(c.safe.connect(c.owner).proposeChange(change(K.SetWithdrawDelay, HOUR))).to.be.revertedWithCustomError(c.safe, "Committed");
    await expect(c.safe.connect(c.owner).proposeChange(change(K.SetRuleDelay, DAY))).to.be.revertedWithCustomError(c.safe, "Committed");
    await c.safe.connect(c.owner).proposeChange(change(K.SetWithdrawDelay, 48 * HOUR)); // longer: applies at once
    expect((await c.safe.getVault(c.owner.address))[1]).to.equal(48 * HOUR);
  });

  it("no higher limit: the Safe's and every token's daily limit can only go down", async () => {
    const c = await setup();
    await c.safe.connect(c.owner).proposeChange(change(K.SetDailyLimit, eth(2)));
    await c.safe.connect(c.owner).proposeTokenLimit(c.token, 1000n);
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.NoHigherLimit));
    await expect(c.safe.connect(c.owner).proposeChange(change(K.SetDailyLimit, eth(3)))).to.be.revertedWithCustomError(c.safe, "Committed");
    await expect(c.safe.connect(c.owner).proposeChange(change(K.SetDailyLimit, 0))).to.be.revertedWithCustomError(c.safe, "Committed"); // 0 = no limit
    await expect(c.safe.connect(c.owner).proposeTokenLimit(c.token, 2000n)).to.be.revertedWithCustomError(c.safe, "Committed");
    await c.safe.connect(c.owner).proposeTokenLimit(c.token, 500n); // lower: applies at once
    expect((await c.safe.getTokenVault(c.owner.address, c.token))[1]).to.equal(500n);
  });

  it("attack: a loosening queued before the commitment can't slip through after it", async () => {
    const c = await setup();
    await c.safe.connect(c.owner).proposeTokenLimit(c.token, 1000n);
    await c.safe.connect(c.owner).proposeChange(change(K.SetWithdrawDelay, HOUR));
    const wid = await last(c);
    await c.safe.connect(c.owner).proposeChange(change(K.SetTrustedWaits, 1));
    await c.safe.connect(c.owner).proposeTokenLimit(c.token, 9000n);
    const tid = (await c.safe.getTokenVault(c.owner.address, c.token))[5][0].id;
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.NoShorterDelay | C.NoHigherLimit | C.TrustedWaits));
    await later(3 * DAY);
    await expect(c.safe.applyChange(c.owner.address, wid)).to.be.revertedWithCustomError(c.safe, "Committed");
    await expect(c.safe.applyTokenChange(c.owner.address, c.token, tid)).to.be.revertedWithCustomError(c.safe, "Committed");
    expect((await c.safe.getVault(c.owner.address))[1]).to.equal(24 * HOUR);
  });

  it("the guardian must approve any loosening, on top of the rule delay", async () => {
    const c = await setup(Strong);
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.GuardianLoosens));
    const id = await queueAndWait(c, change(K.SetWithdrawDelay, 24 * HOUR));
    await expect(c.safe.applyChange(c.owner.address, id)).to.be.revertedWithCustomError(c.safe, "NeedsGuardian");
    await expect(c.safe.connect(c.thief).guardianApproveChange(c.owner.address, id)).to.be.revertedWithCustomError(c.safe, "NotGuardian");
    await c.safe.connect(c.guardian).guardianApproveChange(c.owner.address, id);
    await c.safe.applyChange(c.owner.address, id);
    expect((await c.safe.getVault(c.owner.address))[1]).to.equal(24 * HOUR);
  });

  it("the guardian's approval never skips the delay, and can't be given for a change nobody asked for", async () => {
    const c = await setup(Strong);
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.GuardianLoosens));
    await c.safe.connect(c.owner).proposeChange(change(K.AddTrusted, 0, c.anyone.address));
    const id = await last(c);
    await c.safe.connect(c.guardian).guardianApproveChange(c.owner.address, id); // approved, not applied
    expect((await c.safe.getVault(c.owner.address))[8].length).to.equal(0);
    await expect(c.safe.applyChange(c.owner.address, id)).to.be.revertedWithCustomError(c.safe, "TooEarly");
    await expect(c.safe.connect(c.guardian).guardianApproveChange(c.owner.address, Number(id) + 5)).to.be.revertedWithCustomError(c.safe, "NotFound");
    await later(7 * DAY);
    await c.safe.applyChange(c.owner.address, id);
    expect((await c.safe.getVault(c.owner.address))[8]).to.deep.equal([c.anyone.address]);
  });

  it("token limits need the guardian too", async () => {
    const c = await setup(Strong);
    await c.safe.connect(c.owner).proposeTokenLimit(c.token, 1000n);
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.GuardianLoosens));
    await c.safe.connect(c.owner).proposeTokenLimit(c.token, 5000n);
    const tid = (await c.safe.getTokenVault(c.owner.address, c.token))[5][0].id;
    await later(7 * DAY);
    await expect(c.safe.applyTokenChange(c.owner.address, c.token, tid)).to.be.revertedWithCustomError(c.safe, "NeedsGuardian");
    await c.safe.connect(c.guardian).guardianApproveChange(c.owner.address, tid);
    await c.safe.applyTokenChange(c.owner.address, c.token, tid);
    expect((await c.safe.getTokenVault(c.owner.address, c.token))[1]).to.equal(5000n);
  });

  it("needs a guardian to turn on; the guardian can be replaced with their approval, never removed", async () => {
    const g = await setup(Gentle);
    await expect(g.safe.connect(g.owner).proposeChange(change(K.SetCommit, C.GuardianLoosens))).to.be.revertedWithCustomError(g.safe, "NoGuardian");
    const c = await setup(Strong);
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.GuardianLoosens));
    await expect(c.safe.connect(c.owner).proposeChange(change(K.SetGuardian, 0, ZERO))).to.be.revertedWithCustomError(c.safe, "Committed");
    const id = await queueAndWait(c, change(K.SetGuardian, 0, c.guardian2.address));
    await expect(c.safe.applyChange(c.owner.address, id)).to.be.revertedWithCustomError(c.safe, "NeedsGuardian");
    await c.safe.connect(c.guardian).guardianApproveChange(c.owner.address, id);
    await c.safe.applyChange(c.owner.address, id);
    expect((await c.safe.getVault(c.owner.address))[5]).to.equal(c.guardian2.address);
  });

  // Reported privately on Dec 22, 2026: these three kinds used to skip the guardian, whatever they did.
  const THIEF_SEED = ethers.keccak256(ethers.toUtf8Bytes("thief seed"));
  const HEIR = BigInt(NINETY) + (BigInt(NINETY) << 64n);
  const committed = async (...first) => {
    const c = await setup(Strong);
    for (const mk of first) await c.safe.applyChange(c.owner.address, await queueAndWait(c, mk(c)));
    await c.safe.connect(c.owner).proposeChange(change(K.SetCommit, C.GuardianLoosens));
    return c;
  };
  const watcher = (c) => change(K.SetWatcher, 0, c.watcher.address), heir = (c) => change(K.SetHeir, HEIR, c.heir.address), key = () => change(K.SetRescueKey, W.fingerprint(SEED, 0));

  it("naming a first watcher never needs the guardian", async () => {
    const c = await committed();
    await c.safe.applyChange(c.owner.address, await queueAndWait(c, watcher(c)));
    expect((await c.safe.getRoles(c.owner.address)).watcher).to.equal(c.watcher.address);
  });

  for (const [name, first, next] of [
    ["removing the watcher", [watcher], () => change(K.SetWatcher)],
    ["replacing the watcher", [watcher], (c) => change(K.SetWatcher, 0, c.thief.address)],
    ["removing the heir", [heir], () => change(K.SetHeir)],
    ["replacing the heir", [heir], (c) => change(K.SetHeir, HEIR, c.thief.address)],
    ["naming a first heir", [], heir],
    ["removing the rescue key", [key], () => change(K.SetRescueKey)],
    ["replacing the rescue key", [key], () => change(K.SetRescueKey, W.fingerprint(THIEF_SEED, 0))],
    ["setting a first rescue key", [], key],
  ]) it(`attack: ${name} needs the guardian, on top of the wait`, async () => {
    const c = await committed(...first), before = await c.safe.getRoles(c.owner.address);
    const id = await queueAndWait(c, next(c));
    await expect(c.safe.connect(c.thief).applyChange(c.owner.address, id)).to.be.revertedWithCustomError(c.safe, "NeedsGuardian");
    const same = await c.safe.getRoles(c.owner.address);
    for (const f of ["watcher", "heir", "rescueKey"]) expect(same[f]).to.equal(before[f]);
    await c.safe.connect(c.guardian).guardianApproveChange(c.owner.address, id);
    await c.safe.applyChange(c.owner.address, id);
    const after = await c.safe.getRoles(c.owner.address);
    expect(["watcher", "heir", "rescueKey"].filter((f) => after[f] !== before[f]).length).to.equal(1);
  });

  it("attack: a watcher change queued before the first watcher was named can't replace them after", async () => {
    const c = await committed();
    await c.safe.connect(c.owner).proposeChange(watcher(c)); const good = await last(c);
    await c.safe.connect(c.owner).proposeChange(change(K.SetWatcher, 0, c.thief.address)); const bad = await last(c);
    await later(await ruleDelay(c));
    await c.safe.applyChange(c.owner.address, good);
    await expect(c.safe.applyChange(c.owner.address, bad)).to.be.revertedWithCustomError(c.safe, "NeedsGuardian");
  });

  it("a rescue to a new wallet keeps the commitments; the heir's takeover starts clean", async () => {
    const r = await setup();
    await r.safe.connect(r.owner).proposeChange(change(K.SetCommit, C.NoShorterDelay | C.BettingWarning));
    await r.safe.connect(r.owner).proposeChange(change(K.SetRescueKey, W.fingerprint(SEED, 0)));
    await later(7 * DAY);
    await r.safe.applyChange(r.owner.address, await last(r));
    const next = W.fingerprint(SEED, 1), digest = await r.safe.rescueDigest(r.owner.address, R.Move, r.newWallet.address, next);
    const { pub, sig } = W.sign(SEED, 0, digest);
    await r.safe.connect(r.anyone).rescue(r.owner.address, R.Move, r.newWallet.address, next, pub, sig);
    await later(7 * DAY);
    await r.safe.finishRescue(r.owner.address);
    expect(await r.safe.commitsOf(r.newWallet.address)).to.equal(C.NoShorterDelay | C.BettingWarning);

    const h = await setup();
    await h.safe.connect(h.owner).proposeChange(change(K.SetCommit, C.NoShorterDelay));
    await h.safe.connect(h.owner).proposeChange(change(K.SetHeir, BigInt(SIX_MONTHS) + (BigInt(NINETY) << 64n), h.heir.address));
    await later(3 * DAY);
    await h.safe.applyChange(h.owner.address, await last(h));
    await later(SIX_MONTHS);
    await h.safe.connect(h.heir).startClaim(h.owner.address);
    await later(NINETY);
    await h.safe.connect(h.heir).finishClaim(h.owner.address, h.heirNew.address);
    expect(await h.safe.commitsOf(h.heirNew.address)).to.equal(0);
  });
});
