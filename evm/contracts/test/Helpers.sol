// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import "../EcrinVault.sol";

/// Test-only: a destination that refuses ETH.
contract Refuser {
    receive() external payable { revert("no"); }
}

/// Test-only: owns a vault and tries to re-enter it when paid.
contract Reenterer {
    EcrinVault public immutable vault;
    uint32 public id;
    bool public tried;

    constructor(EcrinVault v) payable { vault = v; }

    function setup() external {
        vault.createVault{value: 1 ether}(EcrinVault.Preset.Gentle, address(0), 0);
        vault.proposeChange(EcrinVault.Change(EcrinVault.Kind.AddTrusted, 0, address(this)));
    }

    function applyTrust(uint32 changeId) external { vault.applyChange(address(this), changeId); }

    function sendToSelf(uint256 amount) external { vault.sendToTrusted(address(this), amount); }

    receive() external payable {
        if (tried) return;
        tried = true;
        vault.sendToTrusted(address(this), 0.5 ether); // must revert with Reentered
    }
}

/// Test-only: a minimal ERC-20 like USDC (6 decimals, returns true). `fee` takes a cut of every transfer,
/// `noReturn` returns nothing like USDT, `fails` returns false instead of reverting.
contract TestToken {
    string public symbol;
    uint8 public constant decimals = 6;
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    uint256 public feeBps;
    bool public fails;

    constructor(string memory s, uint256 fee) { symbol = s; feeBps = fee; }

    function mint(address to, uint256 amount) external { balanceOf[to] += amount; }
    function setFails(bool f) external { fails = f; }
    function approve(address spender, uint256 amount) external returns (bool) { allowance[msg.sender][spender] = amount; return true; }

    function transfer(address to, uint256 amount) external returns (bool) { return _move(msg.sender, to, amount); }

    function transferFrom(address from, address to, uint256 amount) external returns (bool) {
        if (fails) return false;
        require(allowance[from][msg.sender] >= amount, "allowance");
        allowance[from][msg.sender] -= amount;
        return _move(from, to, amount);
    }

    function _move(address from, address to, uint256 amount) private returns (bool) {
        if (fails) return false;
        require(balanceOf[from] >= amount, "balance");
        uint256 fee = amount * feeBps / 10_000;
        balanceOf[from] -= amount;
        balanceOf[to] += amount - fee;
        return true;
    }
}

/// Test-only: like USDT, transfer and transferFrom return nothing.
contract NoReturnToken {
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    function mint(address to, uint256 amount) external { balanceOf[to] += amount; }
    function approve(address spender, uint256 amount) external { allowance[msg.sender][spender] = amount; }
    function transfer(address to, uint256 amount) external { require(balanceOf[msg.sender] >= amount); balanceOf[msg.sender] -= amount; balanceOf[to] += amount; }
    function transferFrom(address from, address to, uint256 amount) external {
        require(allowance[from][msg.sender] >= amount && balanceOf[from] >= amount);
        allowance[from][msg.sender] -= amount; balanceOf[from] -= amount; balanceOf[to] += amount;
    }
}

/// Test-only: a hostile token. On every transfer it tries to call back into the vault (to deposit again, or to
/// run or release a withdrawal) before the vault has finished, and it can lie about balances.
contract EvilToken {
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    EcrinVault public vault;
    address public victim;
    uint32 public victimId;
    uint8 public mode; // 0 honest, 1 re-enter on transfer, 2 re-enter on transferFrom
    bool public reentered; // set if a callback ever got through

    function setup(EcrinVault v, address who, uint32 id, uint8 m) external { vault = v; victim = who; victimId = id; mode = m; }
    function mint(address to, uint256 amount) external { balanceOf[to] += amount; }
    function approve(address spender, uint256 amount) external returns (bool) { allowance[msg.sender][spender] = amount; return true; }

    function transfer(address to, uint256 amount) external returns (bool) {
        if (mode == 1) _poke();
        require(balanceOf[msg.sender] >= amount); balanceOf[msg.sender] -= amount; balanceOf[to] += amount; return true;
    }
    function transferFrom(address from, address to, uint256 amount) external returns (bool) {
        if (mode == 2) _poke();
        require(allowance[from][msg.sender] >= amount && balanceOf[from] >= amount);
        allowance[from][msg.sender] -= amount; balanceOf[from] -= amount; balanceOf[to] += amount; return true;
    }
    function _poke() private {
        try vault.executeTokenWithdrawal(victim, address(this), victimId) { reentered = true; } catch {}
        try vault.depositToken(address(this), 1) { reentered = true; } catch {}
    }
}

/// Tether's USDT on Tron: transfers work but answer `false`. `liar` makes it answer false while moving nothing.
contract TronUsdt {
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    bool public liar;
    function setLiar(bool v) external { liar = v; }
    function mint(address to, uint256 a) external { balanceOf[to] += a; }
    function approve(address s, uint256 a) external returns (bool) { allowance[msg.sender][s] = a; return true; }
    function transferFrom(address f, address t, uint256 a) external returns (bool) {
        allowance[f][msg.sender] -= a; balanceOf[f] -= a; balanceOf[t] += a; return true;
    }
    function transfer(address t, uint256 a) external returns (bool) {
        if (!liar) { balanceOf[msg.sender] -= a; balanceOf[t] += a; }
        return false;
    }
}

/// Test-only: a token whose balances change by themselves, like stETH or AMPL. Each balance is shares × index;
/// `rebase` moves the index up (rewards) or down (a loss), changing every holder's balance at once.
contract RebasingToken {
    uint8 public constant decimals = 18;
    uint256 public index = 1e18;
    mapping(address => uint256) public shares;
    mapping(address => mapping(address => uint256)) public allowance;

    function rebase(uint256 newIndex) external { index = newIndex; }
    function balanceOf(address a) public view returns (uint256) { return shares[a] * index / 1e18; }
    function mint(address to, uint256 amount) external { shares[to] += amount * 1e18 / index; }
    function approve(address s, uint256 a) external returns (bool) { allowance[msg.sender][s] = a; return true; }
    function transfer(address to, uint256 a) external returns (bool) { _move(msg.sender, to, a); return true; }
    function transferFrom(address f, address to, uint256 a) external returns (bool) {
        require(allowance[f][msg.sender] >= a, "allowance"); allowance[f][msg.sender] -= a; _move(f, to, a); return true;
    }
    function _move(address f, address to, uint256 a) private {
        uint256 s = a * 1e18 / index; require(shares[f] >= s, "balance"); shares[f] -= s; shares[to] += s;
    }
}

/// Test-only: an issuer-controlled token, like USDC or USDT. The issuer can pause every transfer or freeze an
/// address, and (like USDT on Ethereum) an allowance can't go from one non-zero value straight to another.
contract ControlledToken {
    uint8 public constant decimals = 6;
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    bool public paused;
    mapping(address => bool) public frozen;

    function setPaused(bool p) external { paused = p; }
    function freeze(address a, bool f) external { frozen[a] = f; }
    function mint(address to, uint256 amount) external { balanceOf[to] += amount; }
    function approve(address s, uint256 a) external returns (bool) {
        require(a == 0 || allowance[msg.sender][s] == 0, "approve from non-zero"); allowance[msg.sender][s] = a; return true;
    }
    function transfer(address to, uint256 a) external returns (bool) { _move(msg.sender, to, a); return true; }
    function transferFrom(address f, address to, uint256 a) external returns (bool) {
        require(allowance[f][msg.sender] >= a, "allowance"); allowance[f][msg.sender] -= a; _move(f, to, a); return true;
    }
    function _move(address f, address to, uint256 a) private {
        require(!paused, "paused"); require(!frozen[f] && !frozen[to] && !frozen[msg.sender], "frozen");
        require(balanceOf[f] >= a, "balance"); balanceOf[f] -= a; balanceOf[to] += a;
    }
}

/// Test-only: a plain 18-decimal ERC-20 with a name and symbol, like most tokens (LINK, UNI…).
contract Token18 {
    string public name; string public symbol; uint8 public constant decimals = 18;
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    constructor(string memory n, string memory s) { name = n; symbol = s; }
    function mint(address to, uint256 amount) external { balanceOf[to] += amount; }
    function approve(address sp, uint256 a) external returns (bool) { allowance[msg.sender][sp] = a; return true; }
    function transfer(address to, uint256 a) external returns (bool) { _move(msg.sender, to, a); return true; }
    function transferFrom(address f, address to, uint256 a) external returns (bool) {
        require(allowance[f][msg.sender] >= a, "allowance"); allowance[f][msg.sender] -= a; _move(f, to, a); return true;
    }
    function _move(address f, address to, uint256 a) private { require(balanceOf[f] >= a, "balance"); balanceOf[f] -= a; balanceOf[to] += a; }
}
