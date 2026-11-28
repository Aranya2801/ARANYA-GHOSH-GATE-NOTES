# Theory of Computation

## Closure

| Operation | Regular | DCFL | CFL | Recursive | RE |
|---|---|---|---|---|---|
| Union | ✓ | ✗ | ✓ | ✓ | ✓ |
| Intersection | ✓ | ✗ | ✗ | ✓ | ✓ |
| Complement | ✓ | ✓ | ✗ | ✓ | ✗ |
| Concatenation | ✓ | ✗ | ✓ | ✓ | ✓ |
| Kleene star | ✓ | ✗ | ✓ | ✓ | ✓ |
| ∩ with regular | ✓ | ✓ | ✓ | ✓ | ✓ |

## Decidability

| Problem | Regular | CFL | REC | RE |
|---|---|---|---|---|
| Membership | D | D | D | U |
| Emptiness | D | D | U | U |
| Finiteness | D | D | U | U |
| Equivalence | D | U | U | U |
| Is $L = \Sigma^*$ | D | U | U | U |

## Counting

| Fact | Value |
|---|---|
| NFA → DFA states | $\le 2^n$ |
| DFA for "$k$-th symbol from the right is 1" | $2^k$ states |
| DFA for "length divisible by $m$ and $n$" | $\operatorname{lcm}(m, n)$ |
| CNF derivation length for $\lvert w\rvert = n$ | $2n - 1$ |
| GNF derivation length | $n$ |
