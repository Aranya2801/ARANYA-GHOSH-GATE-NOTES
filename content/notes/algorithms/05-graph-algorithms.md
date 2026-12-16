---
title: Graph Algorithms
tags: important, pyq
time: 4 hrs
papers: CS, DA
summary: BFS and DFS (edge classification, topological sort, SCCs), shortest paths (Dijkstra, Bellman–Ford, Floyd–Warshall) and MSTs (Kruskal, Prim).
---

# Graph Algorithms

## Representations

| | Adjacency matrix | Adjacency list |
|---|---|---|
| Space | $O(V^2)$ | $O(V + E)$ |
| Is $(u,v)$ an edge? | $O(1)$ | $O(\deg u)$ |
| Iterate neighbours | $O(V)$ | $O(\deg u)$ |
| BFS/DFS | $O(V^2)$ | $O(V + E)$ |

## BFS

Explores level by level with a queue. Gives shortest paths (in number of edges) in unweighted graphs. In an undirected graph, BFS produces only tree and cross edges, and every non-tree edge joins vertices whose levels differ by at most 1.

Bipartiteness check: BFS-colour by level parity; any edge within the same level means an odd cycle.

## DFS

Uses a stack (or recursion). Record discovery time $d[v]$ and finish time $f[v]$.

Edge $(u, v)$ in a **directed** graph is a:

| Type | Condition |
|---|---|
| Tree / forward | $d[u] < d[v] < f[v] < f[u]$ |
| Back | $d[v] < d[u] < f[u] < f[v]$ ($v$ is an ancestor) |
| Cross | $d[v] < f[v] < d[u] < f[u]$ |

- A directed graph has a cycle iff DFS finds a back edge.
- Undirected DFS has only tree and back edges.
- **Parenthesis theorem:** the intervals $[d, f]$ of any two vertices are either nested or disjoint.

## Topological sort

Only for DAGs. Two ways:

- DFS and output vertices in **decreasing finish time**.
- Kahn's algorithm: repeatedly remove a vertex with in-degree 0.

Number of topological orders can be counted by hand for small graphs — questions like "how many topological orderings does this DAG have" are common. Work layer by layer.

## Strongly connected components

Kosaraju: DFS on $G$ to get finish order; DFS on $G^T$ in decreasing finish order; each tree is an SCC. $O(V + E)$. Tarjan does it in one pass with low-link values. The condensation (SCCs collapsed) is always a DAG.

Articulation points and bridges are found with low-link values too: $(u,v)$ is a bridge iff $low[v] > d[u]$.

## Shortest paths

| Algorithm | Handles | Time |
|---|---|---|
| BFS | unweighted | $O(V + E)$ |
| DAG relaxation in topological order | any weights, no cycles | $O(V + E)$ |
| Dijkstra (binary heap) | non-negative weights | $O((V + E)\log V)$ |
| Dijkstra (Fibonacci heap) | non-negative weights | $O(E + V \log V)$ |
| Dijkstra (array) | non-negative weights | $O(V^2)$ — better for dense graphs |
| Bellman–Ford | negative weights, detects negative cycles | $O(VE)$ |
| Floyd–Warshall | all pairs, negative edges OK | $O(V^3)$ |

**Relaxation:** if $d[u] + w(u,v) < d[v]$ then $d[v] = d[u] + w(u,v)$.

**Bellman–Ford:** relax every edge $V - 1$ times. If anything still improves in a $V$-th pass, there's a negative cycle reachable from the source.

**Floyd–Warshall:**

```python
for k in range(n):
    for i in range(n):
        for j in range(n):
            d[i][j] = min(d[i][j], d[i][k] + d[k][j])
```

The `k` loop must be outermost. A negative value on the diagonal means a negative cycle.

> [!WARNING]
> Adding a constant to every edge weight does **not** preserve shortest paths (it penalizes paths with more edges). Multiplying by a positive constant does. Squaring weights doesn't either. But for **MSTs**, any strictly increasing transformation of weights keeps the same MST.

## Minimum spanning trees

**Kruskal:** sort edges, add each one that doesn't form a cycle (union-find). $O(E \log E)$.

**Prim:** grow a tree from a start vertex, always add the cheapest edge leaving it. $O(E \log V)$ with a binary heap, $O(V^2)$ with an array.

Properties:

- **Cut property:** the lightest edge crossing any cut is in some MST (in every MST if it's the unique lightest).
- **Cycle property:** the heaviest edge on any cycle is in no MST (if it's unique).
- Distinct weights ⇒ unique MST.
- The MST minimizes the maximum edge weight too (it's a bottleneck spanning tree), but the MST path between two vertices is **not** necessarily their shortest path.

## Quick check

1. Dijkstra on a graph with one negative edge (no negative cycles) — always correct?
2. A DAG has vertices a, b, c, d with edges a→b, a→c, b→d, c→d. Number of topological orders?
3. Max edges of a graph on $n$ vertices that DFS can classify entirely as tree edges?

<details>
<summary>Answers</summary>

1. No. It may settle a vertex before discovering the cheaper path through the negative edge.
2. 2: a b c d and a c b d.
3. $n - 1$ (the DFS forest is a tree when connected).

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Algorithms page](https://gateoverflow.in/subject/algorithms). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
