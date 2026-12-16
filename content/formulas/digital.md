# Digital Logic

## Boolean algebra

| Fact | Formula |
|---|---|
| Absorption | $A + AB = A$ |
| Redundancy | $A + \bar A B = A + B$ |
| Consensus | $AB + \bar A C + BC = AB + \bar A C$ |
| Functions of $n$ variables | $2^{2^n}$ |
| Self-dual functions | $2^{2^{n-1}}$ |
| Symmetric functions | $2^{n+1}$ |
| K-map group of $2^k$ cells | removes $k$ variables |

## Gates

| Function | NAND count | NOR count |
|---|---|---|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| XOR | 4 | 5 |

## Combinational

| Quantity | Formula |
|---|---|
| Full adder sum | $A \oplus B \oplus C_{in}$ |
| Full adder carry | $AB + C_{in}(A \oplus B)$ |
| CLA carry | $C_{i+1} = G_i + P_i C_i$ |
| 2-to-1 MUXes for a $2^k$-to-1 | $2^k - 1$ |
| Any $n$-variable function | one $2^{n-1}$-to-1 MUX |
| Binary → Gray | $g_i = b_{i+1} \oplus b_i$ |

## Sequential

| Flip-flop | $Q_{next}$ |
|---|---|
| SR | $S + \bar R Q$ |
| D | $D$ |
| JK | $J \bar Q + \bar K Q$ |
| T | $T \oplus Q$ |

| Counter | States with $n$ flip-flops | Max clock |
|---|---|---|
| Ripple binary | $2^n$ | $1 / (n\, t_{pd})$ |
| Synchronous binary | $2^n$ | $1 / (t_{pd} + t_{gate})$ |
| Ring | $n$ | — |
| Johnson | $2n$ | — |
