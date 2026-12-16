---
title: Graph Theory
tags: conceptual, pyq
time: 2–3 hrs
papers: CS
summary: Degree sums, connectivity, trees, Euler and Hamiltonian graphs, planarity, colouring, matching and counting spanning trees.
---

# Graph Theory

Mostly counting and property questions. The algorithmic side (BFS, Dijkstra, MSTs) is in the Algorithms section.

## Basics

- **Handshake lemma:** $\sum \deg(v) = 2|E|$. So the number of odd-degree vertices is even.
- Simple graph on $n$ vertices has at most $\binom{n}{2}$ edges. $K_n$ has exactly that many.
- Number of labelled simple graphs on $n$ vertices: $2^{\binom{n}{2}}$.
- Complement $\bar G$: $|E(G)| + |E(\bar G)| = \binom{n}{2}$. A self-complementary graph has $n \equiv 0$ or $1 \pmod 4$.
- $K_{m,n}$ has $mn$ edges. A graph is bipartite iff it has no odd cycle.

## Connectivity

- A graph with $n$ vertices and $k$ components has at least $n - k$ edges.
- A simple graph with $n$ vertices and more than $\binom{n-1}{2}$ edges must be connected.
- **Cut vertex:** removing it increases the number of components. **Bridge:** same for an edge.
- Vertex connectivity $\kappa \le$ edge connectivity $\lambda \le \delta$ (min degree). Whitney's inequality.

## Trees

For a tree on $n$ vertices, any two of these imply the third: connected, acyclic, $n - 1$ edges.

- A forest with $n$ vertices and $k$ trees has $n - k$ edges.
- Every tree with $n \ge 2$ has at least 2 leaves.
- **Cayley:** $K_n$ has $n^{n-2}$ labelled spanning trees ($K_4$: 16).
- For a general graph, use **Kirchhoff's matrix tree theorem:** the number of spanning trees is any cofactor of the Laplacian $L = D - A$.

> [!NOTE]
> If all edge weights are distinct, the minimum spanning tree is **unique**. So "number of distinct MSTs of $K_4$ with distinct weights" is 1, not 16.

## Euler and Hamilton

- **Euler circuit** (every edge exactly once, closed): connected (ignoring isolated vertices) and every vertex has even degree.
- **Euler path** (open): exactly 0 or 2 odd-degree vertices.
- **Hamiltonian cycle** (every vertex once): no simple characterization — it's NP-complete. Sufficient conditions:
  - **Dirac:** $n \ge 3$ and every $\deg(v) \ge n/2$.
  - **Ore:** $\deg(u) + \deg(v) \ge n$ for every non-adjacent pair.
- $K_n$ has $(n-1)!/2$ distinct Hamiltonian cycles. $K_{n,n}$ is Hamiltonian; $K_{m,n}$ with $m \ne n$ is not.

## Planarity

**Euler's formula** for a connected planar graph: $v - e + f = 2$. With $k$ components: $v - e + f = k + 1$.

Consequences for simple planar graphs with $v \ge 3$:

- $e \le 3v - 6$
- if there are no triangles (e.g. bipartite): $e \le 2v - 4$
- some vertex has degree $\le 5$

$K_5$ ($e = 10 > 9$) and $K_{3,3}$ ($e = 9 > 8$) are non-planar. **Kuratowski:** a graph is planar iff it has no subdivision of $K_5$ or $K_{3,3}$.

## Colouring

- **Chromatic number** $\chi(G)$: minimum colours so adjacent vertices differ.
- $\chi(K_n) = n$; bipartite (with an edge) = 2; odd cycle = 3; even cycle = 2; tree with $\ge 2$ vertices = 2.
- $\chi(G) \ge \omega(G)$ (clique size) and $\chi(G) \ge n / \alpha(G)$ (independence number).
- $\chi(G) \le \Delta + 1$. **Brooks:** $\chi \le \Delta$ unless $G$ is complete or an odd cycle.
- Four colour theorem: planar ⇒ $\chi \le 4$.
- Chromatic polynomial of a tree on $n$ vertices: $k(k-1)^{n-1}$. Of $K_n$: $k(k-1)\cdots(k-n+1)$. Of the cycle $C_n$: $(k-1)^n + (-1)^n (k-1)$.

## Matching and covering

- **Matching:** set of edges with no shared vertex. Perfect matching covers every vertex.
- **Vertex cover:** set of vertices touching every edge. **Independent set:** no two adjacent.
- $\alpha(G) + \beta(G) = n$ (independence number + min vertex cover), since the complement of a vertex cover is an independent set.
- **König:** in a bipartite graph, max matching = min vertex cover.
- **Hall:** a bipartite graph $(X, Y)$ has a matching saturating $X$ iff $|N(S)| \ge |S|$ for every $S \subseteq X$.
- Number of perfect matchings in $K_{2n}$: $(2n-1)!! = (2n-1)(2n-3)\cdots 1$. In $K_{n,n}$: $n!$.

## Quick check

1. A connected planar graph has 10 vertices, each of degree 3. How many faces?
2. Minimum edges to guarantee a simple graph on 8 vertices is connected?
3. Chromatic number of the Petersen graph?

<details>
<summary>Answers</summary>

1. $e = 30/2 = 15$, $f = 2 - 10 + 15 = 7$.
2. $\binom{7}{2} + 1 = 22$.
3. 3 (it has odd cycles, and Brooks gives $\le 3$).

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [graph-theory](https://gateoverflow.in/tag/graph-theory). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Engineering Mathematics page](https://gateoverflow.in/mathematics).
