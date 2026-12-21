// Direct calls to the local chain: time travel, funding, and reading/applying as Hardhat's unlocked accounts.
const {ethers}=require((process.env.ECRIN_ROOT||require('path').resolve(__dirname,'../..'))+'/evm/node_modules/ethers');const C=JSON.parse(require('fs').readFileSync(__dirname+'/contracts.json','utf8'));
const p=new ethers.JsonRpcProvider('http://127.0.0.1:8545');
const A=["function getRoles(address) view returns ((address watcher,uint64 frozenUntil,uint64 lastFreeze,address heir,uint64 inactivity,uint64 claimDelay,uint64 lastActive,uint64 claimReadyAt,bytes32 rescueKey,uint64 rescueNonce,address rescueTo,uint64 rescueReadyAt,uint64 watcherSince,uint32 voidBelow,bool claimVetoed))","function hasVault(address) view returns (bool)","function getVault(address) view returns (uint256 balance,uint64,uint64,uint256,uint64,address,uint64,uint256,address[],(uint32 id,uint256 amount,address dest,uint64 readyAt)[],(uint32 id,(uint8 kind,uint256 value,address addr) change,uint64 readyAt)[])","function applyChange(address owner,uint32 id)","function deposit() payable"];
module.exports={p,C,ethers,
 travel:async s=>{await p.send('evm_increaseTime',[s]);await p.send('evm_mine',[])},
 safe:(signer)=>new ethers.Contract(C.v2,A,signer||p),
 signer:async a=>p.getSigner(a),
 fund:async(to,eth)=>{const s=await p.getSigner(0);await (await s.sendTransaction({to,value:ethers.parseEther(eth)})).wait()}};
