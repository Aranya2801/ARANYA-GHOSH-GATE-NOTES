---
title: PCA & Dimensionality Reduction
tags: important, formula, pyq
time: 2–3 hrs
papers: DA
summary: PCA as variance maximization and as minimum reconstruction error, the eigen/SVD computation, explained variance, a 2-D worked example, and PCA vs LDA.
---

# PCA & Dimensionality Reduction

## Setup

Centre the data: $\tilde x_i = x_i - \bar x$. Sample covariance $S = \frac{1}{n} \tilde X^T \tilde X$ (or $\frac{1}{n-1}$; it doesn't change the directions).

## Two equivalent views

**Maximum variance:** find unit $u$ maximizing the variance of the projection, $u^T S u$. With a Lagrange multiplier for $\|u\| = 1$:

$$
S u = \lambda u
$$

so $u$ is an eigenvector of $S$, and the projected variance equals $\lambda$. The first principal component is the eigenvector with the **largest** eigenvalue; the next ones are orthogonal and take the next largest.

**Minimum reconstruction error:** projecting onto the top-$k$ eigenvectors minimizes $\sum_i \|\tilde x_i - \hat x_i\|^2$. The error equals the sum of the discarded eigenvalues (times $n$).

## Computation

1. Centre (and usually standardize, if features have different units).
2. Eigen-decompose $S$, or compute the SVD $\tilde X = U \Sigma V^T$. The columns of $V$ are the principal directions and $\lambda_i = \sigma_i^2 / n$.
3. Project: $z = V_k^T \tilde x$.

SVD is numerically preferable to forming $\tilde X^T \tilde X$.

**Explained variance ratio** of component $i$: $\lambda_i / \sum_j \lambda_j$. Choose $k$ to keep, say, 95%.

## Properties

- Principal components are uncorrelated (their covariance matrix is diagonal).
- PCA is **unsupervised** — it ignores labels. The highest-variance direction can be useless for classification.
- It's linear. Kernel PCA or autoencoders handle non-linear structure.
- Sensitive to scaling: a feature in metres vs millimetres changes the result.
- Number of non-zero eigenvalues ≤ $\min(n - 1, d)$.

## Worked example

Centred 2-D data with covariance

$$
S = \begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix}
$$

Eigenvalues: $\lambda^2 - 6\lambda + 8 = 0 \Rightarrow \lambda = 4, 2$.

- PC1 $\propto (1, 1)/\sqrt2$, variance 4.
- PC2 $\propto (1, -1)/\sqrt2$, variance 2.
- PC1 explains $4/6 \approx 66.7\%$ of the variance.

The point $(2, 0)$ projects to $z_1 = 2/\sqrt2 = \sqrt2$ on PC1, and reconstructs as $\sqrt2 \cdot (1,1)/\sqrt2 = (1, 1)$. Reconstruction error $\|(2,0) - (1,1)\|^2 = 2$.

## PCA vs LDA

| | PCA | LDA |
|---|---|---|
| Uses labels | no | yes |
| Objective | maximize total variance | maximize class separation |
| Max components | $\min(n-1, d)$ | $K - 1$ |

## Other methods (one line each)

- **t-SNE / UMAP:** non-linear, for visualization; distances between far-apart clusters aren't meaningful.
- **Autoencoders:** a linear autoencoder with squared loss learns the same subspace as PCA.
- **Feature selection** (filter, wrapper, embedded like lasso) keeps original features instead of building new ones.

## Quick check

1. Covariance matrix has eigenvalues 5, 3, 1, 1. Fraction of variance kept with 2 components?
2. Are the principal directions orthogonal?
3. Should you standardize before PCA when features are height (cm) and income (₹)?

<details>
<summary>Answers</summary>

1. $8/10 = 80\%$.
2. Yes (eigenvectors of a symmetric matrix).
3. Yes, otherwise income's scale dominates.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Machine Learning page](https://gateoverflow.in/machine-learning). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
