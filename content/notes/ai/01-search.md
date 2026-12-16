---
title: Search — Uninformed, Informed, Adversarial
tags: important, pyq
time: 3 hrs
papers: DA
summary: BFS, DFS, UCS, iterative deepening with complexity table; greedy best-first and A* with admissible/consistent heuristics; minimax and alpha–beta pruning.
---

# Search

## Problem formulation

State space, initial state, actions, transition model, goal test, path cost. Branching factor $b$, depth of shallowest goal $d$, max depth $m$.

## Uninformed search

| Strategy | Complete | Optimal | Time | Space |
|---|---|---|---|---|
| BFS | yes (finite $b$) | yes, if step costs equal | $O(b^d)$ | $O(b^d)$ |
| Uniform-cost | yes (costs $\ge \epsilon > 0$) | yes | $O(b^{1 + \lfloor C^*/\epsilon \rfloor})$ | same |
| DFS | no (infinite paths/loops) | no | $O(b^m)$ | $O(bm)$ |
| Depth-limited ($\ell$) | no | no | $O(b^\ell)$ | $O(b\ell)$ |
| Iterative deepening | yes | yes, if step costs equal | $O(b^d)$ | $O(bd)$ |
| Bidirectional | yes | yes | $O(b^{d/2})$ | $O(b^{d/2})$ |

- BFS's real problem is **memory**.
- Iterative deepening repeats work but the overhead is small: nodes generated $\approx \frac{b}{b-1}$ times BFS. For $b = 10$, about 11% extra. It's the default uninformed method for large spaces.
- UCS is Dijkstra on an implicit graph: expand the node with the smallest $g(n)$.

**Tree search vs graph search:** graph search keeps an explored set to avoid revisiting states.

## Informed search

Heuristic $h(n)$ estimates the cost from $n$ to the goal.

- **Greedy best-first:** expand smallest $h(n)$. Fast, but neither complete (tree version) nor optimal.
- **A\*:** expand smallest $f(n) = g(n) + h(n)$.

**Admissible:** $h(n) \le h^*(n)$ (never overestimates). Then A\* **tree** search is optimal.

**Consistent (monotone):** $h(n) \le c(n, n') + h(n')$ for every edge, and $h(goal) = 0$. Consistent ⇒ admissible. Then A\* **graph** search is optimal and $f$ is non-decreasing along any path.

- $h = 0$ turns A\* into UCS.
- If $h_1(n) \le h_2(n)$ for all $n$ and both are admissible, $h_2$ **dominates** — A\* with $h_2$ expands no more nodes.
- $\max(h_1, h_2)$ of admissible heuristics is admissible. A sum generally is not.
- 8-puzzle: misplaced tiles ($h_1$) ≤ Manhattan distance ($h_2$); both admissible, $h_2$ dominates.

### A* by hand

Edges: S→A (1), S→B (4), A→B (2), A→G (12), B→G (5). $h$: S 7, A 6, B 2, G 0.

| Step | Expand | Frontier ($f = g + h$) |
|---|---|---|
| 1 | S | A: 1 + 6 = 7, B: 4 + 2 = 6 |
| 2 | B (6) | A: 7, G: 4 + 5 = 9 |
| 3 | A (7) | B via A: 3 + 2 = 5 (better than 4), G via A: 13 |
| 4 | B (5) | G: 3 + 5 = 8 |
| 5 | G (8) | goal |

Path S→A→B→G with cost 8. Note that B had to be **re-opened** — this $h$ is admissible but not consistent ($h(A) = 6 > c(A,B) + h(B) = 4$). With a consistent heuristic that never happens.

## Local search

Hill climbing (gets stuck in local maxima, plateaus, ridges), random restarts, simulated annealing (accept worse moves with probability $e^{\Delta E / T}$), genetic algorithms, local beam search.

## Adversarial search

**Minimax:** MAX picks the child with the highest value, MIN the lowest. Time $O(b^m)$, space $O(bm)$. Optimal against an optimal opponent.

**Alpha–beta pruning:**

- $\alpha$ = best value MAX can guarantee so far on the path; $\beta$ = best for MIN.
- Prune when $\alpha \ge \beta$.
- Gives the **same** result as minimax.
- Best-case move ordering: $O(b^{m/2})$ — effectively doubles the searchable depth. Random ordering: about $O(b^{3m/4})$. Worst ordering: no pruning.

### Alpha–beta example

MAX root with three MIN children. Leaves (left to right): [3, 12, 8], [2, 4, 6], [14, 5, 2].

- First MIN child: 3. Root $\alpha = 3$.
- Second MIN child: first leaf 2 ≤ $\alpha$ = 3 → prune 4 and 6.
- Third MIN child: 14, then 5, then 2 → value 2.
- Root value: 3. Two leaves pruned.

**Expectimax** handles chance nodes (dice) with expected values; alpha–beta doesn't apply directly.

## Quick check

1. $b = 10$, $d = 5$. Roughly how many nodes does BFS generate?
2. Is A\* tree search optimal with an admissible but inconsistent heuristic?
3. Does alpha–beta ever change the minimax value at the root?

<details>
<summary>Answers</summary>

1. About $10^5$ (≈ 111,110 including all levels).
2. Yes. (Graph search would need re-opening, or consistency.)
3. No.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Artificial Intelligence page](https://gateoverflow.in/artificial-intelligence). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
