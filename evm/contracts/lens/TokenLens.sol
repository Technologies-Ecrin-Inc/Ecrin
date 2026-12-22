// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// Never deployed. The wallet sends this as an eth_call without a destination: the constructor reads `who`'s balance in
/// many tokens at once and returns only the ones held, as (index, balance) pairs. Read-only, nothing is signed or paid.
/// `list` is token addresses packed 20 bytes each. A token that fails or answers wrongly is skipped.
contract TokenLens {
    constructor(address who, bytes memory list) {
        assembly {
            let n := div(mload(list), 20)
            let src := add(list, 32)
            let buf := mload(0x40)
            let out := add(buf, 0x60)
            let p := out
            mstore(buf, shl(224, 0x70a08231))
            mstore(add(buf, 4), who)
            for { let i := 0 } lt(i, n) { i := add(i, 1) } {
                let t := shr(96, mload(add(src, mul(i, 20))))
                mstore(add(buf, 0x40), 0)
                let ok := staticcall(200000, t, buf, 36, add(buf, 0x40), 32)
                if and(ok, eq(returndatasize(), 32)) {
                    let b := mload(add(buf, 0x40))
                    if b {
                        mstore(p, i)
                        mstore(add(p, 32), b)
                        p := add(p, 64)
                    }
                }
            }
            return(out, sub(p, out))
        }
    }
}
