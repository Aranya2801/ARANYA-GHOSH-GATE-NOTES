---
title: Random Variables & Distributions
tags: important, pyq, formula
time: 4 hrs
papers: CS, DA
summary: PMF/PDF/CDF, expectation and variance rules, covariance, the standard distributions, joint distributions, CLT and the inequalities.
---

# Random Variables & Distributions

## PMF, PDF, CDF

- Discrete: $p(x) = P(X = x)$, $\sum p(x) = 1$.
- Continuous: $f(x) \ge 0$, $\int f = 1$, and $P(X = x) = 0$ for any single point. $f(x)$ itself can be greater than 1.
- CDF $F(x) = P(X \le x)$: non-decreasing, right-continuous, $0$ at $-\infty$, $1$ at $\infty$. For continuous $X$, $f = F'$.

## Expectation and variance

$$
E[X] = \sum x\, p(x) \;\text{ or }\; \int x f(x)\,dx, \qquad \operatorname{Var}(X) = E[X^2] - (E[X])^2
$$

- $E[aX + b] = aE[X] + b$, and $E[X + Y] = E[X] + E[Y]$ **always** (no independence needed).
- $\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$.
- $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$.
- $\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) - 2\operatorname{Cov}(X,Y)$. If independent, variances **add** even for a difference.
- For non-negative integer $X$: $E[X] = \sum_{k \ge 1} P(X \ge k)$. For non-negative continuous: $E[X] = \int_0^\infty P(X > x)\,dx$.

**Indicator trick:** write a count as a sum of indicators and use linearity. Expected number of fixed points in a random permutation of $n$: each position is fixed with probability $1/n$, so the answer is $n \cdot 1/n = 1$, regardless of $n$.

## Covariance and correlation

$$
\operatorname{Cov}(X,Y) = E[XY] - E[X]E[Y], \qquad \rho = \frac{\operatorname{Cov}(X,Y)}{\sigma_X \sigma_Y} \in [-1, 1]
$$

- Independent $\Rightarrow$ uncorrelated. The converse is false: $X \sim U(-1,1)$ and $Y = X^2$ are uncorrelated but obviously dependent.
- (For jointly Gaussian variables, uncorrelated does imply independent.)
- $\operatorname{Cov}(aX + b, cY + d) = ac \operatorname{Cov}(X,Y)$, and $\rho$ only changes sign.

## Discrete distributions

| Distribution | PMF | Mean | Variance |
|---|---|---|---|
| Bernoulli($p$) | $p^x(1-p)^{1-x}$ | $p$ | $p(1-p)$ |
| Binomial($n,p$) | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Geometric($p$), trials to first success | $(1-p)^{k-1}p$ | $1/p$ | $(1-p)/p^2$ |
| Poisson($\lambda$) | $e^{-\lambda}\lambda^k/k!$ | $\lambda$ | $\lambda$ |
| Discrete uniform on $\{1..n\}$ | $1/n$ | $(n+1)/2$ | $(n^2-1)/12$ |

- Geometric is **memoryless**: $P(X > m + n \mid X > m) = P(X > n)$.
- Binomial → Poisson when $n$ is large, $p$ small, $np = \lambda$ fixed.
- Sum of independent Poissons is Poisson with the rates added.

## Continuous distributions

| Distribution | PDF | Mean | Variance |
|---|---|---|---|
| Uniform($a,b$) | $\frac{1}{b-a}$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| Exponential($\lambda$) | $\lambda e^{-\lambda x}$, $x \ge 0$ | $1/\lambda$ | $1/\lambda^2$ |
| Normal($\mu,\sigma^2$) | $\frac{1}{\sigma\sqrt{2\pi}} e^{-(x-\mu)^2/2\sigma^2}$ | $\mu$ | $\sigma^2$ |

- Exponential is the only continuous memoryless distribution. $P(X > t) = e^{-\lambda t}$.
- Min of independent exponentials with rates $\lambda_1, \lambda_2$ is exponential with rate $\lambda_1 + \lambda_2$, and $P(X_1 < X_2) = \frac{\lambda_1}{\lambda_1 + \lambda_2}$.
- Normal: standardize with $Z = (X - \mu)/\sigma$. Rough areas: 68% within $1\sigma$, 95% within $2\sigma$, 99.7% within $3\sigma$.
- Linear combinations of independent normals are normal: $aX + bY \sim N(a\mu_X + b\mu_Y,\ a^2\sigma_X^2 + b^2\sigma_Y^2)$.

## Joint distributions

- Marginal: $f_X(x) = \int f_{X,Y}(x,y)\,dy$.
- Independent iff $f_{X,Y}(x,y) = f_X(x) f_Y(y)$ everywhere — including the **support**. If the support isn't a rectangle (e.g. $0 < x < y < 1$), they're not independent.
- Conditional: $f_{Y\mid X}(y \mid x) = f_{X,Y}(x,y) / f_X(x)$.
- **Tower rule:** $E[Y] = E[E[Y \mid X]]$. **Total variance:** $\operatorname{Var}(Y) = E[\operatorname{Var}(Y\mid X)] + \operatorname{Var}(E[Y \mid X])$.

## Limit theorems and inequalities

- **Markov:** $X \ge 0 \Rightarrow P(X \ge a) \le E[X]/a$.
- **Chebyshev:** $P(|X - \mu| \ge k\sigma) \le 1/k^2$.
- **Law of large numbers:** the sample mean converges to $\mu$.
- **CLT:** for i.i.d. $X_i$ with mean $\mu$, variance $\sigma^2$: $\bar{X}_n \approx N(\mu, \sigma^2/n)$ for large $n$, whatever the original distribution.

## Worked example

$X \sim \text{Exp}(\lambda = 2)$. Find $P(X > 1.5 \mid X > 1)$ and $E[X^2]$.

Memoryless: $P(X > 1.5 \mid X > 1) = P(X > 0.5) = e^{-1} \approx 0.368$.

$E[X^2] = \operatorname{Var}(X) + E[X]^2 = 1/4 + 1/4 = 1/2$.

## Quick check

1. $X$ has $E[X] = 3$, $E[X^2] = 13$. Find $\operatorname{Var}(2X + 1)$.
2. $X \sim \text{Bin}(10, 0.3)$, $Y = 10 - X$. Find $\operatorname{Cov}(X, Y)$.
3. A fair die is rolled until a 6 appears. Expected number of rolls?

<details>
<summary>Answers</summary>

1. $\operatorname{Var}(X) = 13 - 9 = 4$, so $4 \times 4 = 16$.
2. $\operatorname{Cov}(X, 10 - X) = -\operatorname{Var}(X) = -10(0.3)(0.7) = -2.1$.
3. Geometric with $p = 1/6$: $6$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [probability](https://gateoverflow.in/tag/probability). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Engineering Mathematics page](https://gateoverflow.in/mathematics).
