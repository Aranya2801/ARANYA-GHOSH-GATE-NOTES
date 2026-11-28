# Artificial Intelligence

## Search

| Strategy | Complete | Optimal | Time | Space |
|---|---|---|---|---|
| BFS | yes | unit costs | $b^d$ | $b^d$ |
| UCS | yes | yes | $b^{1 + C^*/\epsilon}$ | same |
| DFS | no | no | $b^m$ | $bm$ |
| IDS | yes | unit costs | $b^d$ | $bd$ |
| A* (admissible $h$) | yes | yes | exponential | exponential |

| Fact | Rule |
|---|---|
| Admissible | $h(n) \le h^*(n)$ |
| Consistent | $h(n) \le c(n, n') + h(n')$ |
| Alpha–beta, best ordering | $O(b^{m/2})$ |

## Logic

| Fact | Rule |
|---|---|
| Entailment by refutation | $KB \models \alpha$ iff $KB \land \neg\alpha$ unsatisfiable |
| Resolution | $(A \lor \ell), (B \lor \neg\ell) \vdash (A \lor B)$ |
| Implication | $p \to q \equiv \neg p \lor q$ |

## Bayesian networks

| Fact | Rule |
|---|---|
| Factorization | $P(X_1..X_n) = \prod P(X_i \mid \text{Pa}(X_i))$ |
| CPT size (boolean, $k$ parents) | $2^k$ |
| Chain / fork | blocked if the middle node is observed |
| Collider | blocked unless the middle node or a descendant is observed |
| Likelihood weight | $\prod_{e_i} P(e_i \mid \text{Pa}(e_i))$ |
