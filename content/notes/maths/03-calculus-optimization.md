---
title: Calculus & Optimization
tags: formula, pyq
time: 3–4 hrs
papers: CS, DA
summary: Limits, continuity, differentiability, Taylor series, single and multivariable maxima/minima, gradients, Hessians and convexity.
---

# Calculus & Optimization

The CS paper asks mostly limits and single-variable maxima/minima. DA adds the multivariable side (gradient, Hessian, convexity) because that's what ML optimization is built on.

## Limits

Standard limits worth knowing cold:

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad
\lim_{x \to 0} \frac{e^x - 1}{x} = 1, \quad
\lim_{x \to 0} \frac{\ln(1+x)}{x} = 1, \quad
\lim_{x \to \infty} \left(1 + \frac{a}{x}\right)^x = e^a
$$

For $1^\infty$ forms: if $f \to 1$ and $g \to \infty$, then $\lim f^g = e^{\lim g (f - 1)}$. Saves a lot of log-taking.

**L'Hôpital** only for $0/0$ or $\infty/\infty$. For $0 \cdot \infty$ or $\infty - \infty$, rewrite first.

**Taylor expansions** are often faster than repeated L'Hôpital:

$$
e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots, \quad
\sin x = x - \frac{x^3}{6} + \cdots, \quad
\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots
$$

$$
\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots \quad (|x| < 1)
$$

Example: $\lim_{x \to 0} \dfrac{x - \sin x}{x^3} = \dfrac{x^3/6}{x^3} = \dfrac{1}{6}$.

## Continuity and differentiability

- $f$ is continuous at $a$ if the left limit, right limit and $f(a)$ all agree.
- Differentiable $\Rightarrow$ continuous. Not the other way: $|x|$ at 0.
- For piecewise functions, check left and right derivatives separately.

$x^n \sin(1/x)$ (with $f(0) = 0$) is a favourite: continuous at 0 for $n \ge 1$, differentiable for $n \ge 2$, and the derivative is continuous at 0 only for $n \ge 3$.

## Mean value theorems

- **Rolle:** $f$ continuous on $[a,b]$, differentiable on $(a,b)$, $f(a) = f(b)$ $\Rightarrow$ some $c \in (a,b)$ has $f'(c) = 0$.
- **Lagrange MVT:** same conditions minus the equal endpoints $\Rightarrow f'(c) = \dfrac{f(b) - f(a)}{b - a}$.

## Integration bits

- $\int_0^a f(x)\,dx = \int_0^a f(a - x)\,dx$ — kills a lot of "nasty-looking" definite integrals.
- Odd function on $[-a, a]$ integrates to 0. Even function: $2\int_0^a$.
- $\int_0^\infty x^{n} e^{-x} dx = n!$ (Gamma function), and $\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}$. Both come up in probability.

## Single-variable maxima and minima

1. Find critical points: $f'(x) = 0$ (or $f'$ undefined).
2. $f''(x) > 0$ → local min; $f''(x) < 0$ → local max; $f'' = 0$ → check higher derivatives or sign change of $f'$.
3. On a closed interval, the **global** max/min is the best of the critical points **and the endpoints**.

> [!WARNING]
> Forgetting to check endpoints on a closed interval is the most common way to lose these marks.

## Multivariable: gradient and Hessian

For $f: \mathbb{R}^n \to \mathbb{R}$:

$$
\nabla f = \left( \frac{\partial f}{\partial x_1}, \dots, \frac{\partial f}{\partial x_n} \right), \qquad
H_{ij} = \frac{\partial^2 f}{\partial x_i \partial x_j}
$$

- $\nabla f$ points in the direction of steepest increase. Directional derivative along unit $u$ is $\nabla f \cdot u$.
- At a critical point ($\nabla f = 0$): $H$ positive definite → local min, negative definite → local max, indefinite → saddle, singular → test is inconclusive.

For two variables with $r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$:

| Condition | Result |
|---|---|
| $rt - s^2 > 0$, $r > 0$ | minimum |
| $rt - s^2 > 0$, $r < 0$ | maximum |
| $rt - s^2 < 0$ | saddle point |
| $rt - s^2 = 0$ | inconclusive |

Matrix calculus identities I used for ML derivations:

$$
\nabla_x (a^T x) = a, \qquad \nabla_x (x^T A x) = (A + A^T)x \;(= 2Ax \text{ if } A \text{ symmetric}), \qquad \nabla_x \|Ax - b\|^2 = 2A^T(Ax - b)
$$

## Convexity

$f$ is convex if $f(\theta x + (1-\theta) y) \le \theta f(x) + (1-\theta) f(y)$ for $\theta \in [0,1]$.

- Twice differentiable $f$ is convex iff $H \succeq 0$ everywhere (for one variable: $f'' \ge 0$).
- For convex $f$, **every local minimum is global**. This is why linear regression, logistic regression and SVMs have no bad local minima but neural nets do.
- Sums of convex functions and non-negative multiples are convex; max of convex functions is convex; norms are convex.

## Gradient descent

$$
x_{t+1} = x_t - \eta \nabla f(x_t)
$$

For $f(x) = \frac{1}{2} x^T A x$ with $A \succ 0$, gradient descent converges iff $0 < \eta < 2/\lambda_{\max}(A)$. In 1-D, for $f(x) = \frac{a}{2}x^2$, the update is $x \leftarrow (1 - \eta a)x$, which converges iff $|1 - \eta a| < 1$.

**Constrained optimization (Lagrange multipliers):** to optimize $f$ subject to $g = 0$, solve $\nabla f = \lambda \nabla g$ together with $g = 0$. KKT conditions generalize this to inequalities — the SVM note uses them.

## Quick check

1. $\lim_{x\to 0} (1 + 3x)^{2/x}$?
2. Classify the critical point of $f(x,y) = x^2 + xy + y^2 - 3x$.
3. Max of $f(x) = x^3 - 3x$ on $[0, 3]$?

<details>
<summary>Answers</summary>

1. $1^\infty$ form: $e^{\lim (2/x)(3x)} = e^6$.
2. $f_x = 2x + y - 3 = 0$, $f_y = x + 2y = 0$ → $(2, -1)$. $r = 2, s = 1, t = 2$, $rt - s^2 = 3 > 0$, $r > 0$: minimum.
3. Critical point in range: $x = 1$ gives $-2$. Endpoints: $f(0) = 0$, $f(3) = 18$. Max is $18$ — at the endpoint.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [calculus](https://gateoverflow.in/tag/calculus). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Engineering Mathematics page](https://gateoverflow.in/mathematics).
