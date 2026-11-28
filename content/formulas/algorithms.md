# Algorithms & Data Structures

## Recurrences

| Recurrence | Solution |
|---|---|
| $T(n) = T(n/2) + 1$ | $\Theta(\log n)$ |
| $T(n) = 2T(n/2) + 1$ | $\Theta(n)$ |
| $T(n) = 2T(n/2) + n$ | $\Theta(n\log n)$ |
| $T(n) = 2T(n/2) + n\log n$ | $\Theta(n\log^2 n)$ |
| $T(n) = T(n-1) + n$ | $\Theta(n^2)$ |
| $T(n) = 2T(n-1) + 1$ | $\Theta(2^n)$ |
| $T(n) = T(n/3) + T(2n/3) + n$ | $\Theta(n\log n)$ |
| $T(n) = 2T(\sqrt n) + \log n$ | $\Theta(\log n\log\log n)$ |

Master theorem, $T(n) = aT(n/b) + f(n)$: compare $f(n)$ with $n^{\log_b a}$. Smaller → $\Theta(n^{\log_b a})$; equal (×$\log^k$) → extra $\log$; larger (+ regularity) → $\Theta(f(n))$.

## Sorting

| Algorithm | Best | Worst | Stable | In-place |
|---|---|---|---|---|
| Insertion | $n$ | $n^2$ | yes | yes |
| Selection | $n^2$ | $n^2$ | no | yes |
| Merge | $n\log n$ | $n\log n$ | yes | no |
| Quick | $n\log n$ | $n^2$ | no | yes |
| Heap | $n\log n$ | $n\log n$ | no | yes |
| Counting | $n + k$ | $n + k$ | yes | no |

Comparison lower bound: $\lceil\log_2 n!\rceil = \Omega(n\log n)$. Min and max together: $\lceil 3n/2\rceil - 2$ comparisons.

## Graphs

| Algorithm | Time |
|---|---|
| BFS / DFS (adjacency list) | $O(V + E)$ |
| Dijkstra (binary heap) | $O((V+E)\log V)$ |
| Dijkstra (array) | $O(V^2)$ |
| Bellman–Ford | $O(VE)$ |
| Floyd–Warshall | $O(V^3)$ |
| Kruskal | $O(E\log E)$ |
| Prim (binary heap) | $O(E\log V)$ |
| Topological sort, SCC | $O(V + E)$ |

## Dynamic programming

| Problem | Time |
|---|---|
| LCS | $O(mn)$ |
| 0/1 knapsack | $O(nW)$ (pseudo-polynomial) |
| Matrix chain | $O(n^3)$ |
| Edit distance | $O(mn)$ |
| LIS | $O(n^2)$, or $O(n\log n)$ |
| Held–Karp TSP | $O(2^n n^2)$ |

## Data structures

| Fact | Value |
|---|---|
| Max nodes in binary tree of height $h$ | $2^{h+1} - 1$ |
| Leaves vs degree-2 nodes | $n_0 = n_2 + 1$ |
| Binary trees / BSTs on $n$ keys | $C_n$ |
| Min nodes in AVL tree of height $h$ | $N(h) = N(h-1) + N(h-2) + 1$: 1, 2, 4, 7, 12, 20 |
| Build heap | $O(n)$ |
| Heap children of $i$ (1-indexed) | $2i$, $2i + 1$ |
| Row-major address | $B + (i \cdot n + j)w$ |

## Hashing

| Quantity | Value |
|---|---|
| Chaining, unsuccessful search | $1 + \alpha$ |
| Open addressing, unsuccessful | $\le 1/(1-\alpha)$ |
| Open addressing, successful | $\le \frac{1}{\alpha}\ln\frac{1}{1-\alpha}$ |
