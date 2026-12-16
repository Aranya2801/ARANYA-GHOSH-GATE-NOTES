---
title: Greedy Algorithms
tags: important, pyq
time: 2–3 hrs
papers: CS, DA
summary: When greedy works (exchange argument), activity selection, fractional knapsack, Huffman coding, job sequencing and optimal merge patterns.
---

# Greedy Algorithms

Greedy = make the locally best choice and never undo it. It works when the problem has **optimal substructure** and the **greedy-choice property** (some optimal solution starts with the greedy choice). The usual proof is an exchange argument: take any optimal solution, swap in the greedy choice, show it doesn't get worse.

When greedy fails, the answer is usually DP. 0/1 knapsack and coin change with arbitrary denominations are the standard examples.

## Activity selection

Pick the maximum number of non-overlapping intervals.

**Sort by finish time**, take the first, then repeatedly take the next interval that starts after the last chosen one finishes. $O(n \log n)$.

Sorting by start time or by shortest duration does **not** work. Counterexample for shortest-first: $[1,5], [4,7], [6,10]$ — picking $[4,7]$ blocks the other two.

## Fractional knapsack

Sort by value/weight ratio, take greedily, take a fraction of the last item. $O(n \log n)$. Optimal because items are divisible.

For **0/1 knapsack** this fails: capacity 50, items $(w, v) = (10, 60), (20, 100), (30, 120)$. Greedy by ratio takes the first two for 160; the optimum is items 2 and 3 for 220.

## Huffman coding

Build a prefix-free code minimizing $\sum f_i \cdot \text{len}_i$:

1. Put all symbols in a min-heap keyed by frequency.
2. Repeatedly remove the two smallest, merge them into a node with the summed frequency, push it back.
3. $n - 1$ merges, $O(n \log n)$.

Worked example — frequencies a:5, b:9, c:12, d:13, e:16, f:45.

| Step | Merge | New node |
|---|---|---|
| 1 | 5 + 9 | 14 |
| 2 | 12 + 13 | 25 |
| 3 | 14 + 16 | 30 |
| 4 | 25 + 30 | 55 |
| 5 | 45 + 55 | 100 |

Code lengths: f:1, c:3, d:3, e:3, a:4, b:4. Total bits $= 45 + 3(12+13+16) + 4(5+9) = 45 + 123 + 56 = 224$. Average $= 2.24$ bits/symbol.

> [!TIP]
> Shortcut: the total cost equals the **sum of all the merged node values** (excluding leaves). Here $14 + 25 + 30 + 55 + 100 = 224$. Much faster than drawing the tree.

The same trick gives the **optimal merge pattern** (cost of merging sorted files of sizes $s_1, \dots, s_n$ two at a time).

## Job sequencing with deadlines

Each job takes unit time, has a deadline and a profit. Sort by profit descending; place each job in the latest free slot on or before its deadline. $O(n^2)$ naively, $O(n \log n)$ with union-find.

## Minimum spanning trees

Kruskal and Prim are greedy too — they're in the graph algorithms note. The cut property is what makes them correct: the lightest edge crossing any cut belongs to some MST.

## Dijkstra

Also greedy (always settle the closest unsettled vertex). Breaks with negative edges because a settled distance might later improve.

## Quick check

1. Intervals $[1,4], [3,5], [0,6], [5,7], [3,9], [5,9], [6,10], [8,11], [8,12], [2,14], [12,16]$. Max non-overlapping?
2. Huffman with frequencies 1, 1, 2, 3, 5. Total cost?
3. Coins $\{1, 3, 4\}$, amount 6. Does greedy (largest first) give the optimum?

<details>
<summary>Answers</summary>

1. 4 — e.g. $[1,4], [5,7], [8,11], [12,16]$.
2. Merges: 2, 4, 7, 12 → $2 + 4 + 7 + 12 = 25$.
3. No. Greedy gives $4 + 1 + 1$ (3 coins); optimal is $3 + 3$ (2 coins).

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Algorithms page](https://gateoverflow.in/subject/algorithms). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
