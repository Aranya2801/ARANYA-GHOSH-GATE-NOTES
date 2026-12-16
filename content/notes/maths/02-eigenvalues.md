---
title: Eigenvalues, Diagonalization & SVD
tags: important, pyq, formula
time: 3–4 hrs
papers: CS, DA
summary: Characteristic polynomial, trace/determinant tricks, Cayley–Hamilton, diagonalizability, symmetric matrices, positive definiteness and SVD.
---

# Eigenvalues, Diagonalization & SVD

If you only memorize one page of linear algebra, make it this one. The trick-based questions (trace of $A^3$, determinant of $A^2 + I$, etc.) are 30-second questions once the properties are automatic.

## Definition

$\lambda$ is an eigenvalue of $A$ if $Av = \lambda v$ for some $v \neq 0$. Equivalently $\det(A - \lambda I) = 0$.

## Properties that do all the work

For an $n \times n$ matrix with eigenvalues $\lambda_1, \dots, \lambda_n$ (counted with multiplicity):

- $\operatorname{tr}(A) = \sum \lambda_i$ and $\det(A) = \prod \lambda_i$
- $A$ is singular $\iff$ 0 is an eigenvalue
- If $p$ is a polynomial, $p(A)$ has eigenvalues $p(\lambda_i)$, with the same eigenvectors
- $A^{-1}$ has eigenvalues $1/\lambda_i$; $A^k$ has $\lambda_i^k$; $A + cI$ has $\lambda_i + c$
- $A$ and $A^T$ have the same eigenvalues (not the same eigenvectors)
- $AB$ and $BA$ have the same non-zero eigenvalues
- Triangular (or diagonal) matrix: eigenvalues are the diagonal entries
- Similar matrices ($B = P^{-1} A P$) have the same eigenvalues, trace, determinant and rank

> [!WARNING]
> $\operatorname{tr}(A^2) = \sum \lambda_i^2$, which is **not** $(\operatorname{tr} A)^2$. Classic one-mark trap.

For a $2 \times 2$ matrix, the characteristic polynomial is just

$$
\lambda^2 - (\operatorname{tr} A)\lambda + \det A = 0.
$$

I never expanded a 2×2 determinant for eigenvalues after learning this.

## Cayley–Hamilton

Every matrix satisfies its own characteristic polynomial. If $\lambda^2 - 5\lambda + 6 = 0$ is the characteristic polynomial, then $A^2 - 5A + 6I = 0$. Uses:

- **Inverse:** $A^2 - 5A + 6I = 0 \Rightarrow A(A - 5I) = -6I \Rightarrow A^{-1} = \frac{1}{6}(5I - A)$.
- **High powers:** reduce $A^{10}$ to a linear combination $\alpha A + \beta I$.

## Algebraic vs geometric multiplicity

- **AM** of $\lambda$: how many times it's a root of the characteristic polynomial.
- **GM** of $\lambda$: $\dim N(A - \lambda I) = n - \operatorname{rank}(A - \lambda I)$.
- Always $1 \le \text{GM} \le \text{AM}$.

$A$ is **diagonalizable** iff GM = AM for every eigenvalue, i.e. it has $n$ independent eigenvectors. Sufficient (not necessary): $n$ distinct eigenvalues.

Example: $\begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ has $\lambda = 2$ with AM 2 but $A - 2I$ has rank 1, so GM 1. Not diagonalizable.

If $A = P D P^{-1}$ then $A^k = P D^k P^{-1}$.

## Symmetric matrices

Real symmetric matrices are the nice case and GATE loves them:

- All eigenvalues are real.
- Eigenvectors for distinct eigenvalues are orthogonal.
- Always diagonalizable, by an orthogonal matrix: $A = Q \Lambda Q^T$ (spectral theorem).
- Rank = number of non-zero eigenvalues (this is **not** true for general matrices — e.g. a nilpotent matrix has all eigenvalues 0 but non-zero rank).

Skew-symmetric real matrices have purely imaginary (or zero) eigenvalues. Odd-order skew-symmetric matrices are always singular.

## Positive definite matrices

For symmetric $A$, these are equivalent:

1. $x^T A x > 0$ for all $x \neq 0$
2. All eigenvalues $> 0$
3. All leading principal minors $> 0$ (Sylvester's criterion)
4. $A = R^T R$ for some $R$ with independent columns

Positive **semi**definite: replace $>$ with $\ge$ in (1) and (2). For (3) you need **all** principal minors $\ge 0$, not just the leading ones — this is a known trap.

$A^T A$ is always positive semidefinite, which is why covariance matrices and Gram matrices are PSD.

## Singular value decomposition

Any $A \in \mathbb{R}^{m \times n}$ can be written

$$
A = U \Sigma V^T
$$

- $V$: eigenvectors of $A^T A$ (right singular vectors)
- $U$: eigenvectors of $A A^T$ (left singular vectors)
- $\sigma_i = \sqrt{\lambda_i(A^T A)} \ge 0$
- $\operatorname{rank}(A)$ = number of non-zero singular values
- $\|A\|_2 = \sigma_{\max}$, and $\|A\|_F^2 = \sum \sigma_i^2 = \operatorname{tr}(A^T A)$

For a symmetric matrix, singular values are $|\lambda_i|$. For a symmetric PSD matrix they're equal to the eigenvalues.

Truncating the SVD to the top $k$ singular values gives the best rank-$k$ approximation (Eckart–Young). That's the whole idea behind PCA.

## Worked example

$A$ is $3 \times 3$ with eigenvalues $1, 2, 3$. Find $\det(A^2 + A^{-1})$ and $\operatorname{tr}(A^2 - 2A)$.

Eigenvalues of $A^2 + A^{-1}$ are $\lambda^2 + 1/\lambda$: $2,\ 4.5,\ 9.\overline{3}$. Product $= 2 \times 4.5 \times 28/3 = 84$.

Eigenvalues of $A^2 - 2A$ are $\lambda^2 - 2\lambda$: $-1, 0, 3$. Trace $= 2$.

## Quick check

1. $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$. Eigenvalues?
2. A $3 \times 3$ matrix has $\operatorname{tr} A = 6$, $\det A = 6$, and one eigenvalue is 1. The others?
3. Is $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$ positive definite?

<details>
<summary>Answers</summary>

1. $\lambda^2 - 7\lambda + 10 = 0$, so $2$ and $5$.
2. The other two sum to 5 and multiply to 6: $2$ and $3$.
3. No. Leading minors are 1 and $1 - 4 = -3$. Eigenvalues are $3$ and $-1$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [linear-algebra](https://gateoverflow.in/tag/linear-algebra). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Engineering Mathematics page](https://gateoverflow.in/mathematics).
