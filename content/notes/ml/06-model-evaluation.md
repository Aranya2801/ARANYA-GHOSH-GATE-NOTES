---
title: Bias–Variance, Cross-Validation & Metrics
tags: important, conceptual, pyq
time: 2–3 hrs
papers: DA
summary: The bias–variance decomposition (with proof), under/overfitting diagnostics, k-fold and LOOCV, confusion matrix metrics, ROC/AUC.
---

# Bias–Variance, Cross-Validation & Metrics

## Bias–variance decomposition

Assume $y = f(x) + \varepsilon$ with $E[\varepsilon] = 0$, $\operatorname{Var}(\varepsilon) = \sigma^2$, and $\hat f$ trained on a random dataset $D$. At a fixed $x$:

$$
E\big[(y - \hat f(x))^2\big] = \underbrace{\big(f(x) - E[\hat f(x)]\big)^2}_{\text{bias}^2} + \underbrace{E\big[(\hat f(x) - E[\hat f(x)])^2\big]}_{\text{variance}} + \underbrace{\sigma^2}_{\text{noise}}
$$

**Proof sketch:** write $y - \hat f = (f - E\hat f) + (E\hat f - \hat f) + \varepsilon$. Square and take expectations. The cross terms vanish because $E[\hat f - E\hat f] = 0$ and $\varepsilon$ is independent of $D$ with mean 0.

The noise term is irreducible — no model can beat it.

| | High bias (underfit) | High variance (overfit) |
|---|---|---|
| Training error | high | low |
| Validation error | high, close to training | much higher than training |
| Fix | more complex model, more features, less regularization | more data, simpler model, more regularization, bagging |

More training data reduces variance but doesn't help bias.

Model complexity knobs: polynomial degree ↑, tree depth ↑, $k$ in k-NN ↓, $\lambda$ ↓, $C$ in SVM ↑ — all move towards lower bias, higher variance.

## Cross-validation

**k-fold:** split into $k$ folds; train on $k-1$, validate on the remaining one; average the $k$ scores. Common $k$ = 5 or 10. Training cost: $k$ model fits.

**LOOCV:** $k = n$.

- Nearly unbiased estimate (each model trains on $n - 1$ points).
- Higher variance than 5- or 10-fold, because the $n$ training sets overlap almost entirely, so the errors are highly correlated.
- $n$ fits — expensive, except for linear regression where there's a closed-form shortcut.

**Stratified** k-fold keeps class proportions in each fold. For time series, use forward-chaining splits — never validate on the past using the future.

> [!WARNING]
> Any preprocessing that learns from data (scaling, feature selection, imputation) must be fit on the training folds only. Fitting it on all the data before splitting leaks information and gives optimistic scores.

## Confusion matrix metrics

|  | Predicted + | Predicted − |
|---|---|---|
| Actual + | TP | FN |
| Actual − | FP | TN |

- Accuracy $= \frac{TP + TN}{\text{total}}$ — misleading on imbalanced data.
- Precision $= \frac{TP}{TP + FP}$ — of the predicted positives, how many are right.
- Recall / sensitivity / TPR $= \frac{TP}{TP + FN}$ — of the actual positives, how many we caught.
- Specificity $= \frac{TN}{TN + FP}$; FPR $= 1 -$ specificity.
- $F_1 = \frac{2PR}{P + R}$ (harmonic mean — dominated by the smaller of the two).

Raising the decision threshold usually raises precision and lowers recall.

## ROC and AUC

ROC plots TPR against FPR as the threshold varies. AUC = probability that a random positive is scored higher than a random negative. 0.5 = random, 1 = perfect. AUC is threshold-independent and insensitive to class balance; for heavy imbalance, precision–recall curves are more informative.

## Regression metrics

MSE, RMSE (same units as $y$), MAE (robust to outliers), $R^2$.

## Quick check

1. TP = 40, FP = 10, FN = 20, TN = 30. Precision, recall, F1?
2. Training error 2%, validation error 25%. Bias or variance problem?
3. Compared to 10-fold CV, does LOOCV have higher or lower bias? Variance?

<details>
<summary>Answers</summary>

1. $P = 0.8$, $R = 0.667$, $F_1 = 2(0.8)(0.667)/1.467 \approx 0.727$.
2. Variance (overfitting).
3. Lower bias, higher variance.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Machine Learning page](https://gateoverflow.in/machine-learning). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
