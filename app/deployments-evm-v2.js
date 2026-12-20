// Safe v2 on test networks (phase 2), written by the deploy-evm-v2 workflow (evm/scripts/deploy-v2.js).
// The app doesn't read this yet; v1 Safes stay in deployments-evm.js.
export const DEPLOYED_V2 = {
  "sepolia": {
    "address": "0xbb893B62105768c9CDC8fCbF8b2Dd4c2338aaEf2",
    "fromBlock": 12371081,
    "v": 6,
    "libraries": {
      "Wots": "0x05Dcb26cf69eFa2bC8F57bafc98Fe863925020C7",
      "SafeStake": "0xFBDFA5B6D885803c9b16Ee9Eb4070e1b60a26B97"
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
    "address": "0x96C1b49D807cD514089ea7E520A538F81aDcf864",
    "fromBlock": 4252032,
    "v": 6,
    "libraries": {
      "Wots": "0x6459906Aa02cD2D3985A1868afAaEB6f346E3817",
      "SafeStake": "0x66E959db41fd31a41CB8E0f5f8e2B20660fBcd99"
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
    "address": "0xe27059C6954544907408070BEBb71123168264Fb",
    "fromBlock": 74309824,
    "v": 6,
    "libraries": {
      "Wots": "0xA6A4aDad8Fb34Afc0F46Cb42b000058C92c722cf",
      "SafeStake": "0xADfA45D7Fbf0896345c77C79585A334f37bbC254"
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
    "address": "0x6459906Aa02cD2D3985A1868afAaEB6f346E3817",
    "fromBlock": 339367634,
    "v": 6,
    "libraries": {
      "Wots": "0x213e52025E44324A14A76e7c7dD282938680255a",
      "SafeStake": "0xE28EDCfC28778f69CB9eddA48d59e7506Ac496ed"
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
    "address": "0x81eA8DA40600a095a5C6262b08F44686229736e4",
    "fromBlock": 52613123,
    "v": 6,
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
  }
};
