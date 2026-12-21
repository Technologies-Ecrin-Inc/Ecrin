// Any coin in the Safe: unusual ERC-20s. Shows what the Safe contract handles on its own, and what the app must
// refuse (tokens whose balances change by themselves). Runs against EcrinVault, or Safe v2 with VAULT=EcrinSafe.
const { expect } = require("chai");
const { ethers } = require("hardhat");
const { deployVault } = require("./vault");
const { time, loadFixture } = require("@nomicfoundation/hardhat-network-helpers");

const Gentle = 0, ZERO = ethers.ZeroAddress, E18 = 10n ** 18n;
const ev = async (tx, vault, name) => {
  const r = await (await tx).wait();
  return r.logs.map((l) => { try { return vault.interface.parseLog(l); } catch { return null; } }).find((e) => e?.name === name)?.args;
};

async function deploy() {
  const [alice, bob, bank, other] = await ethers.getSigners();
  const vault = await deployVault();
  for (const s of [alice, bob]) await vault.connect(s).createVault(Gentle, ZERO, 0);
  return { vault, alice, bob, bank, other };
}
const fund = async (tok, vault, ...who) => { for (const s of who) { await tok.mint(s.address, 10n ** 40n); await tok.connect(s).approve(vault.target, ethers.MaxUint256); } };
/** Request, wait the delay, run. Returns the receipt promise of the run. */
async function out(vault, who, token, dest, amount) {
  const { id, readyAt } = await ev(vault.connect(who).requestTokenWithdrawal(token, dest, amount), vault, "TokenWithdrawalQueued");
  await time.increaseTo(readyAt);
  return { id, run: () => vault.executeTokenWithdrawal(who.address, token, id) };
}

describe("Any coin in the Safe: unusual tokens", () => {
  it("18-decimal tokens and huge amounts stay exact to the last unit", async () => {
    const f = await loadFixture(deploy), T = await ethers.getContractFactory("TestToken"), big = await T.deploy("BIG", 0);
    await fund(big, f.vault, f.alice);
    const amt = 123456789012n * E18 + 987654321012345678n; // 123,456,789,012.98… tokens: far past what a JS number holds exactly
    await f.vault.depositToken(big.target, amt);
    expect((await f.vault.getTokenVault(f.alice.address, big.target)).balance).to.equal(amt);
    const part = amt / 3n + 1n;
    const w = await out(f.vault, f.alice, big.target, f.bank.address, part);
    await expect(w.run()).to.changeTokenBalances(big, [f.bank, f.vault], [part, -part]);
    const left = amt - part, w2 = await out(f.vault, f.alice, big.target, f.bank.address, left); // Max
    await w2.run();
    expect((await f.vault.getTokenVault(f.alice.address, big.target)).balance).to.equal(0n);
    expect(await big.balanceOf(f.vault.target)).to.equal(0n);
  });

  it("a token that grows by itself: the Safe keeps what was deposited, the growth stays stuck (the app must refuse these)", async () => {
    const f = await loadFixture(deploy), R = await (await ethers.getContractFactory("RebasingToken")).deploy();
    await fund(R, f.vault, f.alice);
    await f.vault.depositToken(R.target, 100n * E18);
    await R.rebase(11n * E18 / 10n); // +10%
    expect(await R.balanceOf(f.vault.target)).to.be.closeTo(110n * E18, 10n);
    expect((await f.vault.getTokenVault(f.alice.address, R.target)).balance).to.equal(100n * E18);
    await (await out(f.vault, f.alice, R.target, f.bank.address, 100n * E18)).run();
    expect(await R.balanceOf(f.vault.target)).to.be.closeTo(10n * E18, 10n); // nobody can take the growth out
  });

  it("a token that shrinks by itself: the last person out comes up short (the app must refuse these)", async () => {
    const f = await loadFixture(deploy), R = await (await ethers.getContractFactory("RebasingToken")).deploy();
    await fund(R, f.vault, f.alice, f.bob);
    await f.vault.connect(f.alice).depositToken(R.target, 100n * E18);
    await f.vault.connect(f.bob).depositToken(R.target, 100n * E18);
    await R.rebase(9n * E18 / 10n); // −10%: the Safe now holds 180 for 200 recorded
    await (await out(f.vault, f.alice, R.target, f.bank.address, 100n * E18)).run(); // Alice gets her full 100
    const w = await out(f.vault, f.bob, R.target, f.bob.address, 100n * E18);
    await expect(w.run()).to.be.reverted; // Bob can't: only 80 is left
    // the failed run leaves his withdrawal queued, untouched
    expect((await f.vault.getTokenVault(f.bob.address, R.target)).withdrawals.length).to.equal(1);
  });

  it("an issuer pause: withdrawals wait in the queue and go through once it lifts; other coins keep working", async () => {
    const f = await loadFixture(deploy), C = await ethers.getContractFactory("ControlledToken"), usdt = await C.deploy(), usdc = await C.deploy();
    await fund(usdt, f.vault, f.alice); await fund(usdc, f.vault, f.alice);
    await f.vault.depositToken(usdt.target, 500n); await f.vault.depositToken(usdc.target, 500n);
    const w = await out(f.vault, f.alice, usdt.target, f.bank.address, 200n);
    await usdt.setPaused(true);
    await expect(w.run()).to.be.reverted;
    await (await out(f.vault, f.alice, usdc.target, f.bank.address, 100n)).run(); // another token: fine
    await usdt.setPaused(false);
    await expect(w.run()).to.changeTokenBalances(usdt, [f.bank, f.vault], [200n, -200n]);
  });

  it("a frozen destination: cancel and send to another address", async () => {
    const f = await loadFixture(deploy), usdt = await (await ethers.getContractFactory("ControlledToken")).deploy();
    await fund(usdt, f.vault, f.alice); await f.vault.depositToken(usdt.target, 500n);
    const w = await out(f.vault, f.alice, usdt.target, f.bank.address, 200n);
    await usdt.freeze(f.bank.address, true);
    await expect(w.run()).to.be.reverted;
    await f.vault.cancelTokenWithdrawal(usdt.target, w.id);
    await expect((await out(f.vault, f.alice, usdt.target, f.other.address, 200n)).run()).to.changeTokenBalances(usdt, [f.other], [200n]);
  });

  it("the issuer freezing the Safe itself holds that token for everyone, and only that token", async () => {
    const f = await loadFixture(deploy), C = await ethers.getContractFactory("ControlledToken"), usdt = await C.deploy(), usdc = await C.deploy();
    await fund(usdt, f.vault, f.alice); await fund(usdc, f.vault, f.alice);
    await f.vault.depositToken(usdt.target, 500n); await f.vault.depositToken(usdc.target, 500n);
    const w = await out(f.vault, f.alice, usdt.target, f.bank.address, 200n);
    await usdt.freeze(f.vault.target, true);
    await expect(w.run()).to.be.reverted;
    await expect(f.vault.depositToken(usdt.target, 1n)).to.be.reverted;
    await (await out(f.vault, f.alice, usdc.target, f.bank.address, 100n)).run();
    await usdt.freeze(f.vault.target, false);
    await w.run();
    expect((await f.vault.getTokenVault(f.alice.address, usdt.target)).balance).to.equal(300n);
  });

  it("a USDT-style approve never blocks a deposit made with an unlimited allowance", async () => {
    const f = await loadFixture(deploy), usdt = await (await ethers.getContractFactory("ControlledToken")).deploy();
    await fund(usdt, f.vault, f.alice); // approve MaxUint256 once
    await f.vault.depositToken(usdt.target, 100n); await f.vault.depositToken(usdt.target, 50n);
    expect((await f.vault.getTokenVault(f.alice.address, usdt.target)).balance).to.equal(150n);
  });

  it("a non-contract address is refused as a token", async () => {
    const f = await loadFixture(deploy);
    await expect(f.vault.depositToken(f.other.address, 1n)).to.be.reverted;
  });
});
