---
title: Clustering
tags: pyq, formula
time: 2–3 hrs
papers: DA
summary: k-means (objective, convergence, a hand-worked run), k-medoids, hierarchical clustering with single/complete/average linkage, and GMMs with EM.
---

# Clustering

## k-means

Objective (within-cluster sum of squares):

$$
J = \sum_{k=1}^{K} \sum_{x \in C_k} \|x - \mu_k\|^2
$$

Lloyd's algorithm:

1. Pick $K$ initial centroids.
2. **Assign** each point to its nearest centroid.
3. **Update** each centroid to the mean of its points.
4. Repeat until assignments stop changing.

- Each step never increases $J$, and there are finitely many partitions, so it **always converges** — but to a local minimum, depending on initialization. Run several times or use k-means++ seeding.
- Cost per iteration: $O(nKd)$.
- Assumes roughly spherical, similar-size clusters; sensitive to outliers and to feature scaling.
- Boundaries between clusters are linear (Voronoi cells).
- Choosing $K$: elbow method on $J$, silhouette score. $J$ always decreases as $K$ increases ($J = 0$ when $K = n$).

### A run by hand

1-D points: 1, 2, 3, 8, 9, 10, 25. $K = 2$, initial centroids 1 and 10.

- Assign: {1, 2, 3} → 1 (since 3 is closer to 1 than to 10); {8, 9, 10, 25} → 10.
- Update: $\mu_1 = 2$, $\mu_2 = 13$.
- Assign: {1, 2, 3} → 2; 8: $|8 - 2| = 6$ vs $|8 - 13| = 5$ → cluster 2. {8, 9, 10, 25} → 13. No change. Converged.

Note how the outlier 25 dragged $\mu_2$ to 13.

## k-medoids

Centres must be actual data points (medoids); minimize the sum of distances (any metric). More robust to outliers than k-means, more expensive (PAM is $O(K(n-K)^2)$ per iteration).

## Hierarchical clustering

**Agglomerative (bottom-up):** start with each point alone; repeatedly merge the two closest clusters. **Divisive (top-down):** start with one cluster and split. The result is a **dendrogram**; cut it at a height to get clusters.

Distance between clusters $A$ and $B$:

| Linkage | Distance | Behaviour |
|---|---|---|
| Single | $\min_{a, b} d(a, b)$ | chaining, finds elongated shapes, sensitive to noise |
| Complete | $\max_{a, b} d(a, b)$ | compact clusters, sensitive to outliers |
| Average | mean of all pairwise distances | in between |
| Centroid / Ward | distance between means / increase in SSE | Ward ≈ k-means flavour |

Single linkage clustering is equivalent to building a minimum spanning tree and cutting its largest edges.

### Worked example

Points on a line: A = 0, B = 1, C = 4, D = 5, E = 11.

Single linkage: merge A–B (1), C–D (1), then {A,B}–{C,D} (distance $4 - 1 = 3$), then with E (distance $11 - 5 = 6$).

Complete linkage: merge A–B (1), C–D (1), then {A,B}–{C,D} at $\max = 5 - 0 = 5$; E joins at $11 - 0 = 11$.

Naive agglomerative clustering is $O(n^3)$ time, $O(n^2)$ space.

## Gaussian mixture models

Soft clustering: $p(x) = \sum_k \pi_k\, N(x \mid \mu_k, \Sigma_k)$.

**EM algorithm:**

- **E-step:** responsibilities $\gamma_{ik} = \dfrac{\pi_k N(x_i \mid \mu_k, \Sigma_k)}{\sum_j \pi_j N(x_i \mid \mu_j, \Sigma_j)}$
- **M-step:** $N_k = \sum_i \gamma_{ik}$, $\pi_k = N_k / n$, $\mu_k = \frac{1}{N_k}\sum_i \gamma_{ik} x_i$, $\Sigma_k$ = weighted covariance.

Log-likelihood never decreases; converges to a local optimum. k-means is the limit of a GMM with shared spherical covariance $\sigma^2 I$ as $\sigma \to 0$ (hard assignments).

## DBSCAN (briefly)

Density-based: core points have $\ge$ MinPts neighbours within $\varepsilon$. Finds arbitrary shapes, labels outliers as noise, doesn't need $K$. Struggles with varying density.

## Quick check

1. Does k-means always reach the global minimum of $J$?
2. Which linkage tends to produce long chain-like clusters?
3. Points 2, 4, 10, 12, 20 with $K = 2$ and initial centroids 2 and 20. Final centroids?

<details>
<summary>Answers</summary>

1. No, only a local minimum.
2. Single linkage.
3. First assignment: {2, 4, 10} → 2 (10 is 8 from 2, 10 from 20), {12, 20} → 20. Means 5.33 and 16. Reassign: 10 → $|10 - 5.33| = 4.67$ vs 6 → stays; 12 → 6.67 vs 4 → stays with 16. Converged at $16/3 \approx 5.33$ and $16$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Machine Learning page](https://gateoverflow.in/machine-learning). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
