---
title: Linear Regression & Regularization
tags: important, formula, pyq
time: 3–4 hrs
papers: DA
summary: Simple and multiple regression, the normal equations and their geometry, MLE view, gradient descent, ridge and lasso.
---

# Linear Regression & Regularization

## Simple linear regression

Fit $\hat y = \beta_0 + \beta_1 x$ by minimizing $\sum (y_i - \hat y_i)^2$:

$$
\hat\beta_1 = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2} = \frac{S_{xy}}{S_{xx}}, \qquad \hat\beta_0 = \bar y - \hat\beta_1 \bar x
$$

The fitted line passes through $(\bar x, \bar y)$ and the residuals sum to zero (when there's an intercept).

## Multiple regression — normal equations

With design matrix $X$ ($n \times d$, first column of ones for the intercept):

$$
J(\beta) = \|y - X\beta\|^2, \qquad \nabla J = -2X^T(y - X\beta) = 0
$$

$$
\boxed{\hat\beta = (X^T X)^{-1} X^T y}
$$

- Requires $X^T X$ invertible, i.e. $X$ has full column rank. With $d > n$ or collinear features it isn't, and you need regularization or a pseudo-inverse.
- **Geometry:** $\hat y = X\hat\beta$ is the orthogonal projection of $y$ onto the column space of $X$. The residual $y - \hat y$ is orthogonal to every column of $X$: $X^T(y - \hat y) = 0$.
- Hat matrix $H = X(X^TX)^{-1}X^T$ is symmetric and idempotent, with trace $d$.
- Cost of the closed form: $O(nd^2 + d^3)$. For huge $d$, gradient descent is preferred.

## MLE view

If $y = X\beta + \varepsilon$ with $\varepsilon \sim N(0, \sigma^2 I)$, then maximizing the likelihood is exactly minimizing squared error. So least squares = MLE under Gaussian noise. (Laplace noise would give least absolute deviations instead.)

## Goodness of fit

$$
R^2 = 1 - \frac{SS_{\text{res}}}{SS_{\text{tot}}} = 1 - \frac{\sum (y_i - \hat y_i)^2}{\sum (y_i - \bar y)^2}
$$

$R^2$ never decreases when you add features (on training data), which is why adjusted $R^2$ exists. For simple regression, $R^2 = r^2$.

## Gradient descent

$$
\beta \leftarrow \beta - \eta \cdot \frac{2}{n} X^T (X\beta - y)
$$

- **Batch GD:** full gradient each step. **SGD:** one sample — noisy but cheap. **Mini-batch:** in between.
- Feature scaling matters: unscaled features make the loss surface elongated and GD zig-zags.
- The loss is convex (quadratic), so GD with a suitable step size reaches the global minimum.

## Ridge regression (L2)

$$
J(\beta) = \|y - X\beta\|^2 + \lambda \|\beta\|_2^2 \quad\Rightarrow\quad \hat\beta = (X^T X + \lambda I)^{-1} X^T y
$$

- $X^T X + \lambda I$ is always invertible for $\lambda > 0$.
- Shrinks all coefficients toward 0 but rarely to exactly 0.
- Adds bias, reduces variance. MAP estimate with a Gaussian prior on $\beta$.
- Usually the intercept isn't penalized.

## Lasso (L1)

$$
J(\beta) = \|y - X\beta\|^2 + \lambda \|\beta\|_1
$$

- No closed form (the L1 norm isn't differentiable at 0). Solved by coordinate descent / subgradient methods.
- Produces **sparse** solutions — some coefficients become exactly 0, so it does feature selection.
- Why: the L1 constraint region is a diamond with corners on the axes; the loss contours usually touch it at a corner. The L2 ball is round, so the contact point is rarely on an axis.
- MAP with a Laplace prior.

**Elastic net:** $\lambda_1 \|\beta\|_1 + \lambda_2 \|\beta\|_2^2$ — sparsity plus stability with correlated features.

As $\lambda \to \infty$, coefficients go to 0 (high bias). As $\lambda \to 0$, you get back OLS (high variance).

## Polynomial regression

Still linear regression — linear in the parameters. Add features $x, x^2, \dots, x^k$. Higher $k$: lower training error, eventually higher test error.

## Worked example

Data: $(1, 2), (2, 3), (3, 5)$. $\bar x = 2$, $\bar y = 10/3$.

$S_{xy} = (-1)(-4/3) + 0 + (1)(5/3) = 3$, $S_{xx} = 2$. So $\hat\beta_1 = 1.5$, $\hat\beta_0 = 10/3 - 3 = 1/3$.

Line: $\hat y = 1/3 + 1.5x$.

## Quick check

1. In OLS with an intercept, what's $\sum_i (y_i - \hat y_i)$?
2. Which regularizer can set coefficients exactly to zero?
3. For ridge with a single feature (no intercept), $\hat\beta = ?$

<details>
<summary>Answers</summary>

1. 0.
2. L1 (lasso).
3. $\dfrac{\sum x_i y_i}{\sum x_i^2 + \lambda}$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [machine-learning](https://gateoverflow.in/tag/machine-learning). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Machine Learning page](https://gateoverflow.in/machine-learning).
