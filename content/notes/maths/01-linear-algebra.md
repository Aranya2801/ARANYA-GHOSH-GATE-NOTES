---
title: Linear Algebra — Spaces, Rank, Systems
tags: important, pyq, formula
time: 4–5 hrs
papers: CS, DA
summary: Vector spaces, rank–nullity, solving Ax = b, projections, orthogonality and the four fundamental subspaces.
---

# Linear Algebra — Spaces, Rank, Systems

Most GATE linear algebra questions are one of three things: find a rank, decide how many solutions a system has, or use eigenvalue properties (that's the next note). If rank is automatic for you, half the section is free marks.

## Vector spaces and subspaces

A subset $W$ of $V$ is a **subspace** iff it contains $\mathbf{0}$ and is closed under addition and scalar multiplication. A quick way to kill a candidate subspace: check whether $\mathbf{0}$ is in it.

- $\{x \in \mathbb{R}^3 : x_1 + x_2 = 0\}$ — subspace (it's a null space).
- $\{x : x_1 + x_2 = 1\}$ — not a subspace (no zero vector).
- $\{x : x_1 x_2 = 0\}$ — not closed under addition: $(1,0) + (0,1) = (1,1)$.

Vectors $v_1, \dots, v_k$ are **linearly independent** if $c_1 v_1 + \dots + c_k v_k = 0$ forces every $c_i = 0$. A **basis** is an independent spanning set, and every basis has the same size: the **dimension**.

Useful dimensions to remember:

| Space | Dimension |
|---|---|
| $n \times n$ matrices | $n^2$ |
| symmetric $n \times n$ | $n(n+1)/2$ |
| skew-symmetric $n \times n$ | $n(n-1)/2$ |
| upper triangular $n \times n$ | $n(n+1)/2$ |
| polynomials of degree $\le n$ | $n + 1$ |

## Rank

Rank = number of pivots after row reduction = dimension of the column space = dimension of the row space. Row rank always equals column rank.

Properties I used constantly:

- $\operatorname{rank}(AB) \le \min(\operatorname{rank} A, \operatorname{rank} B)$
- $\operatorname{rank}(A + B) \le \operatorname{rank} A + \operatorname{rank} B$
- $\operatorname{rank}(A^T A) = \operatorname{rank}(A)$
- Multiplying by an invertible matrix doesn't change rank.
- An outer product $u v^T$ (both non-zero) has rank exactly 1. Every rank-1 matrix looks like this.

> [!TIP]
> For a rank-1 matrix $A = u v^T$, the only possibly non-zero eigenvalue is $v^T u = \operatorname{tr}(A)$. The remaining $n-1$ eigenvalues are 0. This shows up a lot — e.g. the all-ones $n \times n$ matrix has eigenvalues $n, 0, \dots, 0$.

## Rank–nullity

For $A \in \mathbb{R}^{m \times n}$:

$$
\operatorname{rank}(A) + \operatorname{nullity}(A) = n
$$

where $n$ is the number of **columns**. Nullity is the number of free variables in $Ax = 0$. I made the mistake of using $m$ here more than once in mocks — it's always the number of unknowns.

## Solving $Ax = b$

Let $r = \operatorname{rank}(A)$, $r' = \operatorname{rank}([A \mid b])$, and $n$ = number of unknowns.

| Condition | Solutions |
|---|---|
| $r < r'$ | none (inconsistent) |
| $r = r' = n$ | exactly one |
| $r = r' < n$ | infinitely many, with $n - r$ free parameters |

For a homogeneous system $Ax = 0$ there is always the trivial solution, and there's a non-trivial one iff $r < n$. For a square $A$ that means $\det A = 0$.

The solution set of $Ax = b$ (when consistent) is $x_p + \operatorname{Null}(A)$: one particular solution plus anything from the null space.

## The four fundamental subspaces

For $A \in \mathbb{R}^{m \times n}$ with rank $r$:

| Subspace | Lives in | Dimension |
|---|---|---|
| Column space $C(A)$ | $\mathbb{R}^m$ | $r$ |
| Null space $N(A)$ | $\mathbb{R}^n$ | $n - r$ |
| Row space $C(A^T)$ | $\mathbb{R}^n$ | $r$ |
| Left null space $N(A^T)$ | $\mathbb{R}^m$ | $m - r$ |

Row space $\perp$ null space, and column space $\perp$ left null space. This is the picture Strang draws in every lecture and it's worth having it in your head.

## Orthogonality and projections

A square matrix $Q$ is **orthogonal** if $Q^T Q = I$. Then $Q^{-1} = Q^T$, $\det Q = \pm 1$, all eigenvalues have $|\lambda| = 1$, and $\|Qx\| = \|x\|$.

Projection of $b$ onto the column space of $A$ (full column rank):

$$
p = A (A^T A)^{-1} A^T b, \qquad P = A (A^T A)^{-1} A^T
$$

$P$ is symmetric and idempotent ($P^2 = P$), so its eigenvalues are only 0 or 1, and $\operatorname{tr}(P) = \operatorname{rank}(P)$. Projection onto a single vector $a$: $P = \dfrac{a a^T}{a^T a}$.

This is exactly the least-squares / normal equations setup from linear regression — see the ML regression note.

## Determinants (the bits that get asked)

- $\det(AB) = \det A \cdot \det B$, $\det(A^T) = \det A$, $\det(A^{-1}) = 1/\det A$
- $\det(kA) = k^n \det A$ for $n \times n$ $A$ (not $k \det A$)
- Swapping two rows flips the sign; adding a multiple of one row to another changes nothing
- Triangular matrix: product of the diagonal
- $\det(\operatorname{adj} A) = (\det A)^{n-1}$

## Worked example

Find the values of $k$ for which the system has infinitely many solutions:

$$
x + y + z = 1, \quad x + 2y + 3z = 2, \quad x + 3y + kz = 3
$$

Subtract row 1 from rows 2 and 3:

$$
\begin{bmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & 1 \\ 0 & 2 & k-1 & 2 \end{bmatrix}
\to
\begin{bmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & k-5 & 0 \end{bmatrix}
$$

If $k = 5$ the last row is all zeros, so $r = r' = 2 < 3$: infinitely many solutions. If $k \neq 5$: unique solution. There's no value of $k$ that makes it inconsistent, because the last augmented entry is 0.

## Quick check

1. $A$ is $5 \times 7$ with rank 4. What's the dimension of $N(A)$? Of $N(A^T)$?
2. True or false: if $A$ is $3 \times 3$ and $A^2 = 0$, then $\operatorname{rank}(A) \le 1$.
3. $P$ is a $4\times 4$ projection matrix with trace 2. How many eigenvalues equal 1?

<details>
<summary>Answers</summary>

1. $7 - 4 = 3$ and $5 - 4 = 1$.
2. True. $A^2 = 0$ means $C(A) \subseteq N(A)$, so $r \le 3 - r$, giving $r \le 1.5$.
3. Two. Eigenvalues are 0 or 1 and they sum to the trace.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [linear-algebra](https://gateoverflow.in/tag/linear-algebra). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Engineering Mathematics page](https://gateoverflow.in/mathematics).
