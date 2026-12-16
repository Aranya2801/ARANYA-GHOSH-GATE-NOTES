---
title: Statistics & Estimation
tags: important, formula, pyq
time: 3–4 hrs
papers: DA
summary: Descriptive stats, sampling distributions, MLE and MAP, bias/consistency, confidence intervals, hypothesis tests (z, t, chi-square) and correlation.
---

# Statistics & Estimation

This is DA-only territory. The questions are mostly direct application, so knowing which statistic or test to use is most of the work.

## Descriptive statistics

- Mean is pulled by outliers; median isn't. For right-skewed data: mean > median > mode (usually).
- Sample variance uses $n - 1$:

$$
s^2 = \frac{1}{n-1} \sum_{i=1}^{n} (x_i - \bar{x})^2
$$

  Dividing by $n-1$ makes $s^2$ an **unbiased** estimator of $\sigma^2$ (Bessel's correction). Dividing by $n$ gives the MLE, which is biased.
- Adding a constant to every value shifts the mean but not the variance. Multiplying by $c$ multiplies the SD by $|c|$.

## Sampling distributions

For i.i.d. samples with mean $\mu$ and variance $\sigma^2$:

$$
E[\bar{X}] = \mu, \qquad \operatorname{Var}(\bar{X}) = \frac{\sigma^2}{n}, \qquad \text{SE} = \frac{\sigma}{\sqrt{n}}
$$

If the population is normal:

- $\dfrac{\bar{X} - \mu}{\sigma/\sqrt{n}} \sim N(0,1)$ when $\sigma$ is known
- $\dfrac{\bar{X} - \mu}{S/\sqrt{n}} \sim t_{n-1}$ when $\sigma$ is estimated
- $\dfrac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$

The $t$ distribution has heavier tails than the normal and tends to it as $n \to \infty$. A $\chi^2_k$ variable is a sum of $k$ squared standard normals, with mean $k$ and variance $2k$.

## Estimators

- **Bias:** $E[\hat\theta] - \theta$.
- **MSE** $= \text{Bias}^2 + \text{Variance}$. A slightly biased estimator can have lower MSE (this is the whole argument for ridge regression).
- **Consistent:** $\hat\theta_n \to \theta$ as $n \to \infty$.

## Maximum likelihood

Pick $\theta$ maximizing $L(\theta) = \prod p(x_i \mid \theta)$; in practice maximize $\ell(\theta) = \sum \log p(x_i \mid \theta)$.

Results worth memorizing:

| Model | MLE |
|---|---|
| Bernoulli($p$) | $\hat p = \bar x$ (fraction of successes) |
| Poisson($\lambda$) | $\hat\lambda = \bar x$ |
| Exponential($\lambda$) | $\hat\lambda = 1/\bar x$ |
| Normal($\mu, \sigma^2$) | $\hat\mu = \bar x$, $\hat\sigma^2 = \frac{1}{n}\sum(x_i - \bar x)^2$ |
| Uniform($0, \theta$) | $\hat\theta = \max_i x_i$ (not from setting a derivative to 0!) |

Derivation for exponential, since it's quick: $\ell(\lambda) = n \log\lambda - \lambda \sum x_i$, so $\ell'(\lambda) = n/\lambda - \sum x_i = 0$, giving $\hat\lambda = n / \sum x_i$.

> [!WARNING]
> For Uniform$(0, \theta)$ the likelihood is $\theta^{-n}$ for $\theta \ge \max x_i$ and 0 otherwise. It's decreasing, so the maximum is at the boundary. Differentiating blindly gives nonsense.

MLE is **invariant**: the MLE of $g(\theta)$ is $g(\hat\theta)$.

## MAP and Bayesian estimation

$$
\hat\theta_{\text{MAP}} = \arg\max_\theta \; p(x \mid \theta)\, p(\theta)
$$

- With a uniform prior, MAP = MLE.
- Gaussian prior on weights ⇒ MAP = ridge regression. Laplace prior ⇒ lasso.
- Beta($\alpha, \beta$) prior with Bernoulli data ($k$ successes in $n$): posterior is Beta($\alpha + k, \beta + n - k$). Posterior mean $= \frac{\alpha + k}{\alpha + \beta + n}$, MAP $= \frac{\alpha + k - 1}{\alpha + \beta + n - 2}$.

## Confidence intervals

For the mean with known $\sigma$:

$$
\bar x \pm z_{\alpha/2} \frac{\sigma}{\sqrt n}, \qquad z_{0.025} = 1.96
$$

With unknown $\sigma$ and small $n$, use $t_{\alpha/2, n-1}$ and $s$ instead.

To halve the width of a CI, you need **4×** the sample size.

A 95% CI does **not** mean "95% probability the true mean is in this interval". It means 95% of intervals built this way would contain it.

## Hypothesis testing

- $H_0$: the null (no effect). $H_1$: the alternative.
- **Type I error** ($\alpha$): rejecting a true $H_0$. **Type II** ($\beta$): failing to reject a false $H_0$. **Power** $= 1 - \beta$.
- **p-value:** probability, under $H_0$, of seeing data at least as extreme as what was observed. Reject if $p < \alpha$.

| Test | When |
|---|---|
| z-test | mean, $\sigma$ known (or large $n$) |
| one-sample t-test | mean, $\sigma$ unknown, $df = n-1$ |
| two-sample t-test | compare two means |
| paired t-test | before/after on the same subjects (test the differences) |
| $\chi^2$ goodness-of-fit | do counts match a distribution? $df = k - 1 - (\text{params estimated})$ |
| $\chi^2$ independence | contingency table, $df = (r-1)(c-1)$ |

$\chi^2$ statistic: $\sum \frac{(O - E)^2}{E}$.

## Correlation and simple regression

Pearson $r = \dfrac{\sum (x_i - \bar x)(y_i - \bar y)}{\sqrt{\sum (x_i - \bar x)^2 \sum (y_i - \bar y)^2}}$.

Least-squares line $y = a + bx$: $b = r \dfrac{s_y}{s_x}$, $a = \bar y - b \bar x$. The line always passes through $(\bar x, \bar y)$. For simple linear regression, $R^2 = r^2$.

Spearman's rank correlation: Pearson on the ranks, or $1 - \frac{6\sum d_i^2}{n(n^2-1)}$ when there are no ties.

## Quick check

1. Sample: 2, 4, 4, 6. Sample variance $s^2$?
2. Exponential data 1, 2, 3. MLE of $\lambda$?
3. A coin with a Beta(2,2) prior shows 3 heads in 4 tosses. Posterior mean of $p$?

<details>
<summary>Answers</summary>

1. Mean 4; squared deviations 4, 0, 0, 4; $s^2 = 8/3$.
2. $\hat\lambda = 1/\bar x = 1/2$.
3. Beta(5, 3), mean $5/8$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [probability](https://gateoverflow.in/tag/probability). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Engineering Mathematics page](https://gateoverflow.in/mathematics).
