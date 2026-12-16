---
title: Algorithms short notes (handwritten, digital copy)
subject: Algorithms
papers: [CS, DA]
author: Anjali Chauhan (GATE CS AIR 13), shared with permission
pages: 30
transcribed: 2026-12-16
---

# Algorithms short notes

> Handwritten by **Anjali Chauhan** (GATE CS AIR 13) and shared here with her permission. Her free resources: [YouTube](https://www.youtube.com/@anjc24) · [LinkedIn](https://www.linkedin.com/in/anjali-chauhan24/) · [GATE CSE free resources sheet](https://docs.google.com/spreadsheets/d/1As59CVH3AVzfKhK0t_Aw3rmF6RY9i2E-e0q2r349LwA/edit). Typed up by Aranya Ghosh.

Typed copy of Anjali's 30-page handwritten algorithms notebook (notebook pages 023 onwards). The scanned pages are in [`pages/`](pages/). Diagrams are described in words. Where the notebook has a slip, the line stays and a "Transcriber's note" follows it. There is also a typeset [PDF](algorithms-short-notes.pdf) and a [Word copy](algorithms-short-notes.docx) of this page.

## Analysis of algorithms

*(page 023)*

Characteristics of an algorithm:

1. Finiteness (finite time)
2. Definiteness (no ambiguity)

Significance of asymptotic notation: to compare two algorithms' rate of growth with respect to time/space.

- Worst case $W(n)$: the algorithm does maximum work.
- Best case $B(n)$: the algorithm does minimum work.
- Average case $A(n)$: the mean.

Notations:

- Big-O: $f(n)=O(g(n))$ iff $\exists\,c>0,k\ge0$ such that $f(n)\le c\cdot g(n)$ for all $n\ge k$. Upper bound.
- Big-Ω: $f(n)=\Omega(g(n))$ iff $c>0,k\ge0$ such that $f(n)\ge c\cdot g(n)$ for all $n\ge k$. Lower bound.
- Θ (theta): $f(n)=\Theta(g(n))$ iff $f(n)=O(g(n))$ and $f(n)=\Omega(g(n))$. Tight bound.
- Little-o: $f(n)=o(g(n))$ iff $f(n)<c\cdot g(n)$ for all $n>k$, all $c>0$.
- Little-ω: $f(n)=\omega(g(n))$ iff $f(n)>c\cdot g(n)$ for all $c>0$, all $n>k$.

### Properties of asymptotic notation

*(page 024)*

| | Reflexive | Symmetric | Transitive |
|---|---|---|---|
| $O$ | ✓ | ✗ | ✓ |
| $\Omega$ | ✓ | ✗ | ✓ |
| $\Theta$ | ✓ | ✓ | ✓ |
| $o$ | ✗ | ✗ | ✓ |
| $\omega$ | ✗ | ✗ | ✓ |

NOTE:

$$c\le\log\log n\le(\log n)^k\le\sqrt n\le n\le n\log n\le n\sqrt n\le n^2\le n^2\log n\le n^2\sqrt n\le n^3\le n^{\log n}\le2^n\le3^n\le\dots\le n!\le n^n$$

- $n!=O(n^n)$
- $\log(n!)=\Theta(n\log n)$ (Stirling's approximation)

For a recursive function:

- $T(n)=O(\text{number of function calls})$
- $S(n)=O(\text{max depth of the runtime stack})$

### Min and max of an array

Straightforward method: $T(n)=(n-1)$ best, $2(n-1)$ worst, $1.5n-1.5$ average.

*(page 025)* Divide and conquer:

$$T(n)=\begin{cases}T(n/2)+T(n/2)+2 & n>2\\1 & n=2\\0 & n=1\end{cases}$$

So $T(n)=1.5n-2$ for best, average and worst case, much better than $2(n-1)$.

### Exponentiation $a^n$

- General approach: $a^n=a\cdot a^{n-1}$ for all $n\in\mathbb{Z}^+$, so $T(n)=T(n-1)+1=O(n)$, linear.
- Divide and conquer: $a^n=(a^{n/2})^2$ if $n$ is even, $a\cdot a^{n-1}$ if $n$ is odd. $T(n)=T(n/2)+1$ ($n$ even), $T(n-1)+1$ ($n$ odd), so $T(n)=O(\log n)$.

### Matrix multiplication

*(page 026)*

- Multiplying $n\times n$ matrices: $T(n)=O(n^3)$.
- Divide and conquer (sub-matrices of order $n/2\times n/2$): $T(n)=O(n^3)$, no improvement.
- Strassen's approach: $T(n)=O(n^{2.81})$, an improvement.

### Binary search

$T(n)=T(n/2)+1$, so $T(n)=\Theta(\log_2n)$.

### Merging (merge sort)

Let $L_1$ and $L_2$ be two sorted lists with $\lvert L_1\rvert=m$, $\lvert L_2\rvert=n$.

- Number of comparisons: worst $=m+n-1$, best $=\min(m,n)$.
- Number of data movements (the dominating cost): $m+n$ in best, worst and average case.
- Time complexity of merging: $O(m+n)$.

### Merge sort

*(page 027)*

$$T(n)=T(n/2)+T(n/2)+O(n/2+n/2)=2T(n/2)+O(n)$$

So $T(n)=O(n\log n)$ in best, average and worst case.

Time complexity = (number of data movements per level) × (number of levels) $=n\times k=n\times\log_2n$.

*(page 028, starred)* Space complexity: $S(n)=n+\log n=O(n)$, where $n$ is the auxiliary space and $\log n$ the stack. Space inefficient; not in-place sorting.

### Quick sort

- Best: the selected pivot always lands in the middle. $T(n)=2T(n/2)+O(n)=O(n\log n)$ (best/average).
- Worst: the selected pivot lands in the first or last position. $T(n)=T(n-1)+O(n)=O(n^2)$.
- Worst case: number of comparisons $O(n^2)$, number of swaps $O(n^2)$.
- (starred) Space complexity: best case $S(n)=\log n=O(\log n)$, worst case $S(n)=n=O(n)$.

## Sorting algorithms

Classification and criteria:

1. Comparison vs non-comparison based (QS, MS, etc. vs radix).
2. Internal vs external sorting. Internal: all elements must be in primary memory. External: doesn't need all elements in primary memory at the same time.
3. Recursive vs non-recursive.
4. Stable vs unstable.

- If the relative order of non-distinct elements is preserved, it's stable sorting. I.B.M (insertion, bubble, merge) is stable.
- *(page 029)* In-place sorting: an algorithm that doesn't need any auxiliary array. The space complexity is $O(\log n)$. (starred) Merge sort is not in-place.
- Adaptive sorting: if a pre-sorted input affects the running time, the sort is adaptive; the sorting time depends on the initial arrangement of the array. Example: bubble and quick are adaptive; merge is non-adaptive.

### Bubble sort

In every iteration, the largest element gets placed in its proper position.

- Comparisons $=\frac{n(n-1)}{2}$
- Swaps $=\frac{n(n-1)}{2}$
- $T(n)=\frac{n(n-1)}{2}+\frac{n(n-1)}{2}=n(n-1)=O(n^2)$ (worst/average)
- (starred) When the array is already sorted, best case $T(n)=O(n)$.

### Selection sort

*(page 030)* In every iteration, the smallest element of the unsorted part gets placed in its proper place.

- Comparisons $=\frac{n(n-1)}{2}$
- Swaps $=n$
- $T(n)=O(n^2)$ in every case.

### Insertion sort

Elements are inserted one by one into a trivially sorted array.

- Comparisons $=\frac{n(n-1)}{2}$, swaps $=\frac{n(n-1)}{2}$, so $T(n)=O(n^2)$.
- When already sorted, it takes $O(n)$ time.

### Inversions

For all $i<j$, if $A[i]>A[j]$, then $(i,j)$ is an inversion. Written $d$:

- min $=0$ (sorted)
- max $=\frac{n(n-1)}{2}$ (reverse sorted)
- mean $=\frac{n(n-1)}{4}$ (average case)

*(page 031)*

- The number of inversions can be found with merge sort in $O(n\log n)$ time.
- Time complexity of insertion sort $=O(n+d)$, where $d$ is the number of inversions.

Insertion sort with binary search:

- Comparisons $=\log(n!)=n\log n$
- Swaps $=\frac{n(n-1)}{2}$
- $T(n)=n\log n+\frac{n(n-1)}{2}\approx O(n^2)$, no improvement asymptotically.

## Heap tree and algorithms

A complete binary tree is a max (min) heap if the value at each node is greater (less) than the values of its children. (Sketches: a max heap with 80 at the root, children 24 and 36, and 12, 18 under 24; a min heap with 10 at the root, children 20 and 30, and 40, 50, 60, 70 at the bottom.)

*(page 032)* Array representation: root index = 1, left child $=2i$, right child $=2i+1$, parent $=\lfloor i/2\rfloor$.

Heap construction:

- Keys inserted one after another: $O(n\log n)$.
- Heapify: $O(n)$.

Inserting a single element: comparisons = height of the CBT $=\log n$, swaps $=\log n$, so $T(n)=O(\log n)$. The same for deletion.

If binary search is used in heap insertion: comparisons $=\log(\log n)$, swaps $=\log n$, so $T(n)=\log\log n+\log n=O(\log n)$, no improvement.

NOTE: in a heap with $n$ elements, leaf node indices start at $\lfloor n/2\rfloor+1$ and end at $n$.

- *(page 033)* The max index of an internal node is $\lfloor n/2\rfloor$.

| find() | Max element | Min element |
|---|---|---|
| Max heap | $O(1)$ | $O(n)$ |
| Min heap | $O(n)$ | $O(1)$ |

Heap sort:

1. Construct the heap tree.
2. In each iteration, delete the root by replacing it with the last leaf; repeat until the array is sorted.

$T(n)=n\times\log n=O(n\log n)$.

Example: how many min heaps are possible for the keys 1, 2, 3, 4, 5, 6, 7? Root is 1, and the notebook counts the cases by which keys sit at the second level: $48+24+8=80$.

## Greedy approach

*(page 034)*

Used for problems whose solutions are viewed as the result of a sequence of decisions.

- The decisions are made step by step.
- It uses local information (greedily) to make the decision at every step (principle of local optimality).

Terms:

- Constraints: conditions/requirements. Explicit (limits, boundaries) and implicit (local).
- Solution space: should satisfy the explicit constraints.
- Feasible solution: a solution in the solution space that satisfies the implicit constraints.
- Objective function: min/max of some given criterion function.
- Optimal solution: the feasible solution that satisfies the objective function.

*(page 035)* Control abstraction:

```
procedure Greedy(A, n) {
    soln <- {}
    for i <- 1 to n {
        x <- Select(A, n)
        if (feasible(x, soln)) then
            add(x, soln);
    }
    return (soln);
}
```

Minimum time $=O(n)$, a lower bound.

### Knapsack problem

Given $n$ objects with profits $P_1,\dots,P_n$ and weights $w_1,\dots,w_n$: maximize $\sum_{i=1}^nP_ix_i$ = total profit.

- The problem exists only if $\sum_{i=1}^n w_i>M$.
- Be greedy about profit per unit weight.
- $T(n)=O(n)+O(n\log n)=O(n\log n)$.

### Job sequencing with deadlines

*(page 036)*

Brute force: $T(n)=O(2^n)$. Instead, schedule the highest-profit job first.

```
Algorithm JSD(D, J, P, n) {
    1) J <- {1}; P <- P[1];
    2) for i <- 2 to n:                                  // O(n^2)
         if (all jobs in J U {i} can be done before their deadlines) {
             J <- J U {i};                               // works like insertion sort
             P <- P + P[i];
         }
    3) return profit
}
```

$T(n)=O(n\log n)+O(n^2)=O(n^2)$, $S(n)=O(1)$.

### Optimal merge pattern

Objective: merge all files into a single file with the minimum number of record movements.

Merging two files, worst case: total record movement $F_1+F_2$, total comparisons $F_1+F_2-1$.

*(page 037)* Working: arrange the files in increasing order of length. In each iteration, pick the 2 files with the fewest records and merge them into one file.

- Average record movement = total record movements / total number of records.
- $T(n)=O(n^2)$ with a linked list, $O(n\log n)$ with a min-heap.

### Huffman encoding

An application of the optimal merge pattern.

Working: arrange the letters in increasing order of frequency. In each iteration, build a binary tree with the least frequent letter as the left child and the second least frequent as the right child, until all letters are used. Then assign 0/1 to left/right branches (or the other way round).

- In Huffman encoding, the most frequent characters get the fewest bits.

## Graph representation

*(page 038)*

Example graph: A–B weight 2, A–C weight 3, B–C weight 4.

- Adjacency matrix: $\begin{bmatrix}0&2&3\\2&0&4\\3&4&0\end{bmatrix}$ (rows and columns A, B, C), $O(V^2)$ space.
- Adjacency list: A → B → C, B → A → C, C → A → B, $O(V+E)$ space.

### Spanning tree

Let $G(V,E)$ be an undirected connected graph. A subgraph $T(V,E')$ is a spanning tree iff $T(V,E')$ is a tree.

- Number of edges $=\lvert V\rvert-1$.
- Every spanning tree is maximally acyclic (adding one more edge forms a cycle).
- Every spanning tree is minimally connected (removing one edge disconnects the graph).
- Total possible spanning trees of a complete graph $=n^{n-2}$.

*(page 039)*

- The spanning tree with the least weight is the MST.
- Number of edges to remove (circuit rank of $G$) $=E-V+1$.
- Number of possible spanning trees in $K_{m,n}$ $=m^{n-1}\times n^{m-1}$.

### Kruskal's algorithm

- Sort the edges by weight in increasing order.
- In each iteration, take the least edge and check whether it forms a cycle; if not, add it.
- $T(n)=E\log E+E$.
- (starred) On a disconnected graph it gives a minimum-cost forest.

### Prim's algorithm

Start at a given vertex, then keep selecting the minimum edge connected to the tree so far.

$T(n)=O((V+E)\log V)$, or $O(V^2)$, the same as Dijkstra's.

## Single-source shortest paths

*(page 040)*

### Dijkstra's algorithm

$C[i][j]$ = edge cost between $i$ and $j$.

Principle of relaxation: with $d_1$ = distance to $v$, $d_2$ = distance to $u$ and edge $v\to u$ of cost $c$: if $d_2>d_1+c$, then $d_2=d_1+c$.

Let the source be $V_0$. Every node $x$ has a $d$-value $d[x]$; $C[V_0,x]$ is the cost of the path from $V_0$ to $x$.

Two ways to run Dijkstra's algorithm:

- Matrix method: gives only the shortest-path value, not the path itself.
- Spanning tree method: gives both the value and the path.

*(page 041)*

- Once a vertex is selected, its $d$-value doesn't change any more.
- Dijkstra's algorithm always terminates, no matter what (even with a −ve weight cycle).

| Implementation | Time |
|---|---|
| Binary heap | $O((V+E)\log V)$ |
| Fibonacci heap | $O(V\log V+E)$ |
| Binomial heap | $O((V+E)\log V)$ |
| Array | $O(V^2+E)$ |

NOTE:

- If there are no −ve weight edges, both Dijkstra and Bellman-Ford give the correct answer.
- With −ve edge weights but no −ve cycles, Dijkstra may or may not give the correct answer.
- If a −ve weight cycle exists, no algorithm gives correct results.

| | No −ve weight | −ve weight | −ve weight cycle |
|---|---|---|---|
| Dijkstra | ✓ | may or may not | ✗ |
| Bellman-Ford | ✓ | ✓ | ✗ |

### Bellman-Ford algorithm (dynamic programming)

*(page 042)*

```
BellmanFord(G, w, s) {
    for each v in G.V:                    // V
        v.d = infinity;
        v.pi = NULL;
    s.d = 0;
    for i = 1 to (V - 1):                 // (V-1)
        for each edge (u, v) in G.E:      // E
            if v.d > u.d + w(u, v) then
                v.d = u.d + w(u, v);
                v.pi = u;
    for each edge (u, v) in G.E:
        if v.d > u.d + w(u, v) then
            "negative weight cycle"
            return FALSE;
    return TRUE;
}
```

$T(n)=V+(V-1)E+E$, so $T(n)=O(VE)$.

## Graph algorithms

*(page 043)*

### Depth-first search (DFS)

Nodes are visited in the deeper direction until reaching a node whose adjacent nodes have all been visited; then it backtracks to the remaining nodes.

- $T(n)=O(V+E)$ (adjacency list).
- A stack is used.
- $d[u]$ = discovery time, $f[u]$ = finishing time.
- (starred) If $f[u]$ > the finish time of all other vertices, the graph is said to be connected from vertex $u$.

NOTE: if DFS has to be started $k$ times to process all vertices, the graph has $k$ connected components.

### Breadth-first search (BFS)

- Nodes are visited level by level, so it's called level-order traversal.
- $T(n)=O(V+E)$ (adjacency list).
- A queue is used.
- (starred) BFS finds the shortest-path distance from source to destination in unweighted graphs.

### Topological ordering

*(page 044)*

- Only possible in a directed acyclic graph.
- Always start from a vertex with in-degree 0.
- Done using DFS: arrange the DFS finishing times in decreasing order.
- Multiple topological orderings are possible.

### Strongly connected components

A directed graph $G(V,E)$ is strongly connected iff there's a path between every pair of vertices. If the graph isn't strongly connected, it has 2 or more strongly connected components, which can be found with DFS:

1. Call DFS on $G$ and store the vertex finishing order in a stack $S$.
2. Compute $G^T$ (reverse the edge directions).
3. Call DFS from the top of the stack on each unvisited vertex. Then the number of DFS calls needed to cover $G$ = the number of strongly connected components.

### Articulation points

*(page 045)*

A vertex $v$ is an articulation point (cut vertex) if removing it disconnects the graph into 2 or more non-empty components.

Biconnected component: a graph with no articulation point is biconnected. A graph that isn't biconnected has several biconnected components.

- DFS is used to find articulation points: $T(n)=O(V+E)$.
- A biconnected component must be maximal.
- The minimum number of edges whose addition makes $G$ biconnected ≤ the number of articulation points (doesn't apply to special graphs like star graphs).

Finding articulation points with DFS:

- Apply DFS to the graph. Edges of $G$ that are in the DFS tree $T$ are tree edges; edges in the graph *(page 046)* but not in $T$ are back edges.
- The root of the DFS tree is not an articulation point if it has only 1 child.
- Leaf nodes of the DFS tree are not articulation points. A non-root vertex $v$ of $T$ is an articulation point of $G$ iff $v$ has a child $w$ such that there's no back edge from $w$, or any descendant of $w$, to a proper ancestor of $v$.

Example (drawn on the page): a 13-vertex graph A–M and its DFS tree A → B, F → D → E → G → C, H, J, with I under H and K, L, M under J. Since A has more than 1 child, it's an articulation point. B, C, I, K, M can't be articulation points. AP: {H, J, G, A}.

*(page 047)* Properties of strongly connected components:

- Every directed graph is a DAG of its strongly connected components.
- Let $C$ and $C'$ be two distinct SCCs of $G$, with $(u,v)\in C$ and $(u',v')\in C'$. If there's a path from $u$ to $u'$, there can't be a path from $v'$ to $v$.
- Let $C$ and $C'$ be two distinct SCCs of a directed graph, and $(u,v)\in E$ with $u\in C$ and $v\in C'$. Then the highest finishing time is in $C$, i.e. $f(C)>f(C')$.

## Dynamic programming

Principle of optimality: whatever the initial stage decisions are, the remaining sequence of decisions must give an optimal solution with respect to the state reached.

- Greedy → stage-wise optimal solution.
- DP → overall optimal solution.

### Multistage graph

*(page 048)*

- $c(i,j)$ = weight of edge $(i,j)$.
- $\text{cost}(i,j)$ = minimum cost of a path from vertex $j$ in stage $i$ to the destination $t$.

$$\text{cost}(i,j)=\min_{\langle j,k\rangle\in E}\{c(j,k)+\text{cost}(i+1,k)\}$$

- $T(n)=O(2^n)$ without DP, $O(V+E)$ with DP.
- $S(n)=O(V^2)$ with or without DP.

### Travelling salesperson

Objective: find the minimum-cost tour starting from city $i$, visiting all cities and returning to the home city $v_0$.

- $c(i,j)$ = cost of edge $(i,j)$.
- $g(i,S)$ = minimum cost of a tour starting from $i$, visiting all cities in set $S$ and ending at home city $v_0$.

*(page 049)*

- Base condition: $g(i,\varnothing)=c(i,v_0)$.
- $g(i,S)=\min_{\langle i,k\rangle\in E}\{c(i,k)+g(k,S-\{k\})\}$

Complexity:

- $T(n)=O(n^22^n)$ with DP, $O(n^n)$ without DP.
- $S(n)=O(n^n)$ with DP, $O(n^2)$ without DP.

Transcriber's note: the DP table has one entry per (city, subset), so the space with DP is $O(n2^n)$.

### All-pairs shortest path (Floyd–Warshall)

Index the vertices $\{1,2,3,\dots,k\}$, where $k$ is the highest index.

$A^k(i,j)$ = minimum cost of a path from vertex $i$ to vertex $j$ that doesn't pass through an intermediate vertex with index greater than $k$.

$$A^k(i,j)=\min\{A^{k-1}(i,k)+A^{k-1}(k,j),\ A^{k-1}(i,j)\}$$

$T(n)=O(n^3)$ with an array, $O(n^2\log n)$ with a heap.

*(page 050)*

- Floyd–Warshall doesn't work with a −ve weight cycle.

### Matrix chain multiplication

Let $M_1,M_2,\dots,M_n$ be $n$ matrices, where $M_i$ has dimension $(d_{i-1}\times d_i)$.

$M_{i,j}$ = minimum number of scalar multiplications needed to multiply the chain $\{M_i,M_{i+1},\dots,M_k,M_{k+1},\dots,M_j\}$.

$$M_{i,j}=\min_{i\le k<j}\{M_{i,k}+M_{k+1,j}+(d_{i-1}\times d_k+d_j)\}$$

Transcriber's note: the last term is the product $d_{i-1}\times d_k\times d_j$.

$$T(n)=\sum_{s=0}^{n-1}(n-s)\cdot s=n\sum_{s=0}^{n-1}s-\sum_{s=0}^{n-1}s^2=n\cdot\frac{n(n-1)}{2}-\frac{n(n-1)(2n-1)}{6}=O(n^3)$$

where $s$ is the diagonal number. $S(n)=\Theta(n^2)$.

### 0/1 knapsack

*(page 051)*

$X[n,w]$ = max profit from placing a subset of $n$ objects into a knapsack of capacity $w$.

$$X[n,w]=\max\{X[n-1,w-w_i]+P_i,\ X[n-1,w]\}$$

- $T(n)=O(nw)$ with DP, $O(2^n)$ without DP.
- $S(n)=O(nw)$.

### Longest common subsequence

A subsequence of a given sequence is the sequence with zero or more characters left out.

Procedure:

1. Let $X[m]$ and $Y[n]$ be two sequences of length $m$ and $n$, indexed from 0.
2. Let $L[m,n]$ be the length of the LCS of the two sequences.
3. To find $L[m,n]$, build a 2D array with $(m+1)$ rows and $(n+1)$ columns, *(page 052)* filled in row-major or column-major order with:

$$L[m,n]=\begin{cases}1+L[m-1,n-1] & \text{if } X[m-1]==Y[n-1]\\\max(L[m-1,n],\,L[m,n-1]) & \text{if } X[m-1]\,!=Y[n-1]\\0 & \text{if } m=0 \text{ or } n=0\end{cases}$$

- $T(n)=O(2^{m+n})$ with brute force, $O(mn)$ with DP.
- $S(n)=O(mn)$.

The notebook ends here.
