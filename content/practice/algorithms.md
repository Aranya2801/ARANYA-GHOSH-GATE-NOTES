# Practice — Algorithms & Data Structures

## Q1 · MCQ · 2 marks · Asymptotics & Recurrences
$T(n) = 3T(n/4) + n \log n$. Then $T(n)$ is

- (A) $\Theta(n^{\log_4 3})$
- (B) $\Theta(n \log n)$
- (C) $\Theta(n \log^2 n)$
- (D) $\Theta(n^2)$

**Answer:** B

**Solution:** $n^{\log_4 3} \approx n^{0.79}$, and $f(n) = n\log n$ is polynomially larger. Regularity: $3 \cdot \frac{n}{4}\log\frac{n}{4} \le \frac{3}{4} n \log n$. Case 3 of the Master theorem gives $\Theta(n \log n)$.

## Q2 · NAT · 1 mark · Asymptotics & Recurrences
How many times is `x++` executed?

```c
for (i = 1; i < 64; i *= 2)
    for (j = 0; j < i; j++)
        x++;
```

**Answer:** 63

**Solution:** $i$ takes values 1, 2, 4, 8, 16, 32. Total $= 1 + 2 + 4 + 8 + 16 + 32 = 63$.

## Q3 · NAT · 2 marks · Greedy Algorithms
Symbols have frequencies 5, 10, 15, 20, 50. What is the total number of bits in the Huffman encoding of a message with exactly these frequencies?

**Answer:** 195

**Solution:** Merge the two smallest each time: $5 + 10 = 15$ → {15, 15, 20, 50}; $15 + 15 = 30$ → {20, 30, 50}; $20 + 30 = 50$ → {50, 50}; $50 + 50 = 100$. The total cost is the sum of the merged values: $15 + 30 + 50 + 100 = 195$.

## Q4 · NAT · 2 marks · Dynamic Programming
What is the length of the longest common subsequence of `ABCBDAB` and `BDCABA`?

**Answer:** 4

**Solution:** Fill the $8 \times 7$ LCS table; the bottom-right entry is 4. One LCS is `BCBA` (another is `BDAB`).

## Q5 · MCQ · 1 mark · Graph Algorithms
Which algorithm correctly computes single-source shortest paths in a directed graph with negative edge weights but no negative cycles?

- (A) Dijkstra with a binary heap
- (B) Bellman–Ford
- (C) Prim
- (D) BFS

**Answer:** B

**Solution:** Bellman–Ford relaxes every edge $V - 1$ times and handles negative weights. Dijkstra can settle a vertex too early. Prim builds MSTs; BFS ignores weights.

## Q6 · NAT · 2 marks · Data Structures — Stacks, Queues, Trees, Heaps
The keys 50, 30, 70, 20, 40, 60, 80, 35 are inserted into an empty BST in that order. What is the height of the tree (root at height 0)?

**Answer:** 3

**Solution:** 35 goes 50 → 30 → 40 → left of 40, at depth 3. Every other key is at depth ≤ 2.

## Q7 · MSQ · 2 marks · Sorting & Searching
Which of the following sorting algorithms are stable in their standard implementations?

- (A) Merge sort
- (B) Quicksort
- (C) Insertion sort
- (D) Heapsort

**Answer:** A, C

**Solution:** Merge and insertion sort never move an element past an equal one. Quicksort's partition and heapsort's sift-down can reorder equal keys.

## Q8 · NAT · 1 mark · Hashing
A hash table of size 11 uses $h(k) = k \bmod 11$ with linear probing. Keys 22, 33, 44, 12 are inserted in that order. In which slot does 12 end up?

**Answer:** 3

**Solution:** 22, 33, 44 all hash to 0 and occupy slots 0, 1, 2. 12 hashes to 1 → 1, 2 taken → slot 3.
