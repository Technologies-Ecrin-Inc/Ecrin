// Safe v2 on test networks (phase 2), written by the deploy-evm-v2 workflow (evm/scripts/deploy-v2.js).
// The app doesn't read this yet; v1 Safes stay in deployments-evm.js.
export const DEPLOYED_V2 = {
  "sepolia": {
    "address": "0xd15046Ea835De388Be33Fdd5F0C0D777c97CD18b",
    "fromBlock": 12386946,
    "v": 7,
    "libraries": {
      "Wots": "0xe54E419470B0a475C2ed59cDcaFC05f42b3e46e5",
      "SafeStake": "0x47B2482A841D6360F207Cf21728936E37d07Bf4A"
    },
    "args": [
      "0x0000000000000000000000000000000000000000",
      "0x0000000000000000000000000000000000000000",
      "0x0000000000000000000000000000000000000000",
      0
    ],
    "staking": false
  },
  "hoodi": {
    "address": "0xB6d96D8713f6bB57F5ecB647995E689512C00Cbc",
    "fromBlock": 4261662,
    "v": 7,
    "libraries": {
      "Wots": "0xCbD155e6EE6c0ed4806cba8Ba6Ec61d61c296dF3",
      "SafeStake": "0x602f71aC0c522bd9631eD52e4A0D5ae22aC3654c"
    },
    "args": [
      "0x3508A952176b3c15387C97BE809eaffB1982176a",
      "0x7E99eE3C66636DE415D2d7C880938F2f40f94De4",
      "0xfe56573178f1bcdf53F01A6E9977670dcBBD9186",
      500
    ],
    "staking": true
  },
  "baseSepolia": {
    "address": "0x81eA8DA40600a095a5C6262b08F44686229736e4",
    "fromBlock": 74929144,
    "v": 7,
    "libraries": {
      "Wots": "0x138f863c5E1A58f1d37845fc8706615D3540Fb9d",
      "SafeStake": "0xa338195C6B8d67CDB6abc7ef2ED3e7b3abd76196"
    },
    "args": [
      "0x0000000000000000000000000000000000000000",
      "0x0000000000000000000000000000000000000000",
      "0x0000000000000000000000000000000000000000",
      0
    ],
    "staking": false
  },
  "arbitrumSepolia": {
    "address": "0x9e0CCdd129e2C6E6525E8aD8f7B6d8623CdF3146",
    "fromBlock": 339800732,
    "v": 7,
    "libraries": {
      "Wots": "0x96C1b49D807cD514089ea7E520A538F81aDcf864",
      "SafeStake": "0x45A8b4ED1cAfdeb994C77a78cd3E7432d2Ad280A"
    },
    "args": [
      "0x0000000000000000000000000000000000000000",
      "0x0000000000000000000000000000000000000000",
      "0x0000000000000000000000000000000000000000",
      0
    ],
    "staking": false
  },
  "optimismSepolia": {
    "address": "0x05Dcb26cf69eFa2bC8F57bafc98Fe863925020C7",
    "fromBlock": 53052589,
    "v": 7,
    "libraries": {
      "Wots": "0x602f71aC0c522bd9631eD52e4A0D5ae22aC3654c",
      "SafeStake": "0xB6d96D8713f6bB57F5ecB647995E689512C00Cbc"
    },
    "args": [
      "0x0000000000000000000000000000000000000000",
      "0x0000000000000000000000000000000000000000",
      "0x0000000000000000000000000000000000000000",
      0
    ],
    "staking": false
  }
};
