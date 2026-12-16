---
title: Support Vector Machines
tags: important, formula
time: 3 hrs
papers: DA
summary: Maximum margin, the primal and dual problems, KKT and support vectors, soft margin and hinge loss, kernels and Mercer's condition.
---

# Support Vector Machines

## Margin

For a separating hyperplane $w^T x + b = 0$, the distance of point $x_i$ to it is $\dfrac{|w^T x_i + b|}{\|w\|}$.

Scale $w, b$ so that the closest points satisfy $y_i(w^T x_i + b) = 1$. Then the margin (distance between the two supporting hyperplanes) is

$$
\frac{2}{\|w\|}
$$

## Hard-margin primal

$$
\min_{w, b} \ \frac{1}{2}\|w\|^2 \quad \text{s.t. } y_i(w^T x_i + b) \ge 1 \ \ \forall i
$$

A convex quadratic program — unique global optimum.

## Dual

Lagrangian with multipliers $\alpha_i \ge 0$. Setting derivatives to zero gives

$$
w = \sum_i \alpha_i y_i x_i, \qquad \sum_i \alpha_i y_i = 0
$$

and the dual

$$
\max_\alpha \ \sum_i \alpha_i - \frac{1}{2}\sum_{i,j} \alpha_i \alpha_j y_i y_j\, x_i^T x_j \quad \text{s.t. } \alpha_i \ge 0,\ \sum \alpha_i y_i = 0
$$

The data appears only through **dot products** $x_i^T x_j$. That's what makes kernels possible.

**KKT complementary slackness:** $\alpha_i \big( y_i(w^T x_i + b) - 1 \big) = 0$. So $\alpha_i > 0$ only for points exactly on the margin — the **support vectors**. Removing any other point doesn't change the solution.

Prediction: $f(x) = \operatorname{sign}\left(\sum_{i \in SV} \alpha_i y_i\, x_i^T x + b\right)$.

## Soft margin

Allow violations with slack $\xi_i \ge 0$:

$$
\min \ \frac{1}{2}\|w\|^2 + C \sum_i \xi_i \quad \text{s.t. } y_i(w^T x_i + b) \ge 1 - \xi_i
$$

- Large $C$: few violations, narrow margin, risk of overfitting (→ hard margin as $C \to \infty$).
- Small $C$: wide margin, more violations, more bias.
- Dual is the same except $0 \le \alpha_i \le C$.
- Equivalent unconstrained form: minimize $\frac{\lambda}{2}\|w\|^2 + \sum_i \max(0,\ 1 - y_i f(x_i))$ — the **hinge loss**.

| Point | $\alpha_i$ | Position |
|---|---|---|
| correctly classified, outside margin | 0 | – |
| on the margin | $0 < \alpha_i < C$ | $\xi_i = 0$ |
| inside the margin or misclassified | $C$ | $\xi_i > 0$ ($> 1$ if misclassified) |

## Kernels

Replace $x_i^T x_j$ with $k(x_i, x_j) = \phi(x_i)^T \phi(x_j)$ — a dot product in some feature space, without computing $\phi$.

| Kernel | $k(x, z)$ |
|---|---|
| Linear | $x^T z$ |
| Polynomial | $(x^T z + c)^p$ |
| RBF / Gaussian | $\exp(-\gamma \|x - z\|^2)$ (infinite-dimensional feature space) |
| Sigmoid | $\tanh(\kappa x^T z + c)$ (not always a valid kernel) |

**Mercer's condition:** $k$ is a valid kernel iff it's symmetric and every Gram matrix $K_{ij} = k(x_i, x_j)$ is positive semidefinite.

Building valid kernels: sums, products, positive scalings, and $\exp$ of valid kernels are valid. $k_1 - k_2$ is **not** necessarily valid.

For the polynomial kernel $(x^T z + 1)^p$ with $x \in \mathbb{R}^d$, the feature space has $\binom{d + p}{p}$ dimensions.

RBF with large $\gamma$: very local, wiggly boundary, overfits. Small $\gamma$: close to linear.

## Quick check

1. $w = (3, 4)$. Margin width?
2. A point has $\alpha_i = 0$. Is it a support vector?
3. Is $k(x, z) = -x^T z$ a valid kernel?

<details>
<summary>Answers</summary>

1. $2 / 5 = 0.4$.
2. No.
3. No — its Gram matrix is negative semidefinite.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Machine Learning page](https://gateoverflow.in/machine-learning). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
