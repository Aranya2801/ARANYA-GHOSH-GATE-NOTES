# Mathematics

## Linear algebra

| Result | Formula |
|---|---|
| Rank–nullity | $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$ (columns) |
| Trace / determinant | $\operatorname{tr} A = \sum \lambda_i$, $\det A = \prod \lambda_i$ |
| 2×2 characteristic polynomial | $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$ |
| Scalar multiple | $\det(kA) = k^n \det A$ |
| Adjugate | $A^{-1} = \operatorname{adj}(A)/\det A$, $\det(\operatorname{adj} A) = (\det A)^{n-1}$ |
| Projection onto $C(A)$ | $P = A(A^TA)^{-1}A^T$, $P^2 = P$ |
| SVD | $A = U\Sigma V^T$, $\sigma_i = \sqrt{\lambda_i(A^TA)}$ |
| Rank-1 matrix $uv^T$ | eigenvalues $v^Tu, 0, \dots, 0$ |

## Probability

| Result | Formula |
|---|---|
| Bayes | $P(B_j \mid A) = \dfrac{P(A \mid B_j)P(B_j)}{\sum_i P(A \mid B_i)P(B_i)}$ |
| Variance | $\operatorname{Var}(X) = E[X^2] - E[X]^2$, $\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)$ |
| Sum | $\operatorname{Var}(X \pm Y) = \operatorname{Var}X + \operatorname{Var}Y \pm 2\operatorname{Cov}(X,Y)$ |
| Covariance | $\operatorname{Cov}(X,Y) = E[XY] - E[X]E[Y]$ |
| Chebyshev | $P(\lvert X-\mu\rvert \ge k\sigma) \le 1/k^2$ |
| Markov | $P(X \ge a) \le E[X]/a$ for $X \ge 0$ |
| CLT | $\bar X_n \approx N(\mu, \sigma^2/n)$ |

| Distribution | Mean | Variance |
|---|---|---|
| Binomial$(n,p)$ | $np$ | $np(1-p)$ |
| Geometric$(p)$ | $1/p$ | $(1-p)/p^2$ |
| Poisson$(\lambda)$ | $\lambda$ | $\lambda$ |
| Uniform$(a,b)$ | $(a+b)/2$ | $(b-a)^2/12$ |
| Exponential$(\lambda)$ | $1/\lambda$ | $1/\lambda^2$ |
| Normal$(\mu,\sigma^2)$ | $\mu$ | $\sigma^2$ |

## Statistics

| Result | Formula |
|---|---|
| Sample variance (unbiased) | $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$ |
| Standard error | $\sigma/\sqrt n$ |
| CI for mean | $\bar x \pm z_{\alpha/2}\,\sigma/\sqrt n$ ($z_{0.025} = 1.96$) |
| MLE: Bernoulli / Poisson / Exponential | $\bar x$ / $\bar x$ / $1/\bar x$ |
| MLE: Uniform$(0,\theta)$ | $\max_i x_i$ |
| $\chi^2$ statistic | $\sum (O - E)^2/E$, independence $df = (r-1)(c-1)$ |
| Regression slope | $b = r\,s_y/s_x = S_{xy}/S_{xx}$ |

## Calculus

| Result | Formula |
|---|---|
| $1^\infty$ limits | $\lim f^g = e^{\lim g(f-1)}$ |
| 2-variable extrema | $rt - s^2 > 0$: min if $r > 0$, max if $r < 0$; $< 0$: saddle |
| Gradients | $\nabla(a^Tx) = a$, $\nabla(x^TAx) = (A + A^T)x$ |
| Least squares gradient | $\nabla\lVert Ax - b\rVert^2 = 2A^T(Ax - b)$ |
| Gamma | $\int_0^\infty x^n e^{-x}dx = n!$ |

## Discrete maths & graphs

| Result | Formula |
|---|---|
| Relations on $n$-set: all / reflexive / symmetric | $2^{n^2}$ / $2^{n^2-n}$ / $2^{n(n+1)/2}$ |
| Onto functions $m \to n$ | $\sum_{k=0}^{n}(-1)^k\binom{n}{k}(n-k)^m$ |
| Catalan | $C_n = \frac{1}{n+1}\binom{2n}{n}$: 1, 1, 2, 5, 14, 42 |
| Derangements | $D_n = n!\sum_{i=0}^n (-1)^i/i!$: 1, 0, 1, 2, 9, 44 |
| Handshake | $\sum \deg v = 2\lvert E\rvert$ |
| Euler (planar) | $v - e + f = 2$, $e \le 3v - 6$ ($e \le 2v - 4$ if triangle-free) |
| Spanning trees of $K_n$ | $n^{n-2}$ |
