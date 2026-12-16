---
title: Dynamic Programming
tags: important, pyq
time: 5–6 hrs
papers: CS, DA
summary: How to set up a DP (state, transition, order), memoization vs tabulation, LCS, LIS, knapsack, edit distance, matrix chain and Floyd–Warshall.
---

# Dynamic Programming

DP applies when a problem has **optimal substructure** and **overlapping subproblems**. The method I used for every DP question:

1. **State:** what does `dp[i]` (or `dp[i][j]`) mean, in words? If you can't say it in one sentence, the state is wrong.
2. **Transition:** how does a state depend on smaller ones?
3. **Base cases.**
4. **Order:** fill so that dependencies are ready.
5. **Answer:** which cell?

Time = (number of states) × (work per state).

## Memoization vs tabulation

Same complexity. Memoization (top-down) only computes states you actually reach; tabulation (bottom-up) avoids recursion overhead and often allows space optimization.

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```

Naive recursive Fibonacci is $\Theta(\varphi^n)$; with memoization it's $\Theta(n)$.

## Longest common subsequence

`L[i][j]` = LCS length of `X[:i]` and `Y[:j]`.

$$
L[i][j] =
\begin{cases}
0 & i = 0 \text{ or } j = 0 \\
L[i-1][j-1] + 1 & X_i = Y_j \\
\max(L[i-1][j],\ L[i][j-1]) & \text{otherwise}
\end{cases}
$$

$O(mn)$ time. Space can drop to $O(\min(m,n))$ if you only need the length.

Example: LCS of `ABCBDAB` and `BDCABA` has length 4 (e.g. `BCBA`).

## Longest increasing subsequence

`dp[i]` = length of the LIS ending at index $i$: $dp[i] = 1 + \max_{j < i,\ a_j < a_i} dp[j]$. That's $O(n^2)$; patience sorting with binary search gives $O(n \log n)$.

## 0/1 knapsack

`K[i][w]` = best value using the first $i$ items with capacity $w$:

$$
K[i][w] = \max\big(K[i-1][w],\ v_i + K[i-1][w - w_i]\big) \quad (\text{if } w_i \le w)
$$

$O(nW)$ — **pseudo-polynomial**, since $W$ is a number, not an input size. Knapsack is NP-complete.

With a 1-D array, iterate $w$ **downwards** for 0/1 knapsack (each item once) and **upwards** for unbounded knapsack (items reusable). Getting this direction wrong is a very common bug.

## Edit distance

`D[i][j]` = edits to turn `A[:i]` into `B[:j]`:

$$
D[i][j] = \min\big(D[i-1][j] + 1,\ D[i][j-1] + 1,\ D[i-1][j-1] + [A_i \ne B_j]\big)
$$

with $D[i][0] = i$, $D[0][j] = j$. Example: `kitten` → `sitting` is 3.

## Matrix chain multiplication

Matrices $A_1 \cdots A_n$ with $A_i$ of size $p_{i-1} \times p_i$:

$$
m[i][j] = \min_{i \le k < j} \big( m[i][k] + m[k+1][j] + p_{i-1} p_k p_j \big)
$$

$O(n^3)$ time, $O(n^2)$ space. Fill by increasing chain length.

Example: dimensions $10 \times 30$, $30 \times 5$, $5 \times 60$. $(A_1 A_2) A_3 = 1500 + 3000 = 4500$; $A_1 (A_2 A_3) = 9000 + 18000 = 27000$. Answer 4500.

The number of ways to parenthesize $n$ matrices is the Catalan number $C_{n-1}$.

## Other classics

| Problem | State | Time |
|---|---|---|
| Coin change (count ways) | `ways[a]`, loop coins outside | $O(nA)$ |
| Coin change (min coins) | `best[a] = 1 + min best[a - c]` | $O(nA)$ |
| Subset sum | boolean `S[i][s]` | $O(nS)$ |
| Rod cutting | `r[n] = max(p_i + r[n-i])` | $O(n^2)$ |
| Optimal BST | like matrix chain over key ranges | $O(n^3)$ |
| Bellman–Ford | `d_k[v]` = shortest path with ≤ k edges | $O(VE)$ |
| Floyd–Warshall | `d_k[i][j]` = via vertices 1..k | $O(V^3)$ |
| Travelling salesman (Held–Karp) | `dp[mask][v]` | $O(2^n n^2)$ |

> [!NOTE]
> For "count the ways" coin problems: coins in the **outer** loop counts combinations ({1,2} same as {2,1}); amounts in the outer loop counts permutations. GATE has asked exactly this distinction.

## Quick check

1. LCS length of `AGGTAB` and `GXTXAYB`?
2. Matrix dimensions $5 \times 4$, $4 \times 6$, $6 \times 2$. Minimum scalar multiplications?
3. Number of ways to make 5 using coins $\{1, 2, 5\}$ (order doesn't matter)?

<details>
<summary>Answers</summary>

1. 4 (`GTAB`).
2. $A_1(A_2A_3)$: $4\cdot6\cdot2 + 5\cdot4\cdot2 = 48 + 40 = 88$. The other order costs $120 + 60 = 180$. So 88.
3. 4: {5}, {2,2,1}, {2,1,1,1}, {1,1,1,1,1}.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Algorithms page](https://gateoverflow.in/subject/algorithms). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
