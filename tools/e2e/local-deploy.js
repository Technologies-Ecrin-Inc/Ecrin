const { ethers } = require("hardhat");
async function main() {
  const z = ethers.ZeroAddress;
  const v1 = await (await (await ethers.getContractFactory("EcrinVault")).deploy(z, z, z, 0)).getAddress();
  const lib = async (n) => (await (await ethers.getContractFactory(n)).deploy()).getAddress();
  const F = await ethers.getContractFactory("EcrinSafe", { libraries: { Wots: await lib("Wots"), SafeStake: await lib("SafeStake") } });
  const v2 = await (await F.deploy(z, z, z, 0)).getAddress();
  console.log(JSON.stringify({ v1, v2 }));
}
main();
