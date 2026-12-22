// Stablecoins Ecrin offers on Solana, per cluster: Circle's USDC (developers.circle.com/stablecoins/usdc-contract-addresses).
// The Ethereum-style networks list theirs in config-evm.js.
export const SOL_USDC = { devnet: "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU", mainnet: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v" };
// Dollar coins the server watches for "300 USDT received", besides the USDC in config-evm.js: [address, decimals].
// Each one checked on-chain (symbol and decimals, Dec 22, 2026). USDT is Tether's own, or the version each network uses
// (USDT0 on Arbitrum, Polygon, Optimism and HyperEVM; bridged on Base, BNB Chain and Sui). Optimism still has both.
// BNB Chain's USDC and USDT have 18 decimals, not 6.
export const RECV_TOKENS = {
  ethm: { usdt: ["0xdAC17F958D2ee523a2206206994597C13D831ec7", 6] },
  basem: { usdt: ["0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2", 6] },
  arbm: { usdt: ["0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", 6] },
  opm: { usdt: ["0x01bFF41798a0BcF287b996046Ca68b395DbC1071", 6], usdtOld: ["0x94b008aA00579c1307B0EF2c499aD98a8ce58e58", 6] },
  polm: { usdt: ["0xc2132D05D31c914a87C6611C10748AEb04B58e8F", 6] },
  bnbm: { usdc: ["0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d", 18], usdt: ["0x55d398326f99059fF775485246999027B3197955", 18] },
  avaxm: { usdt: ["0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7", 6] },
  hypem: { usdt: ["0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb", 6] },
  suim: { usdt: ["0x375f70cf2ae4c00bf37117d0c85a2c71545e6ee05c4a5c7d282cd66a4504b068::usdt::USDT", 6] },
  solm: { usdt: ["Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", 6] },
};
/** Which watched dollar coin a token address is on this network ("usdt", "usdc"…), or null. */
export const recvTokenKey = (net, address) => Object.entries(RECV_TOKENS[net] || {}).find(([, [a]]) => a.toLowerCase() === String(address || "").toLowerCase())?.[0] || null;
