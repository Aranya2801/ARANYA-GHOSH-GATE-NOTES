---
title: Decision Trees & Ensembles
tags: pyq, conceptual, formula
time: 2–3 hrs
papers: DA
summary: Entropy, information gain, Gini, a full split computation, overfitting and pruning, bagging and random forests, boosting.
---

# Decision Trees & Ensembles

## Impurity measures

For a node with class proportions $p_1, \dots, p_K$:

$$
H = -\sum_k p_k \log_2 p_k, \qquad \text{Gini} = 1 - \sum_k p_k^2, \qquad \text{Misclassification} = 1 - \max_k p_k
$$

| Split | Entropy | Gini |
|---|---|---|
| pure (1, 0) | 0 | 0 |
| 50/50 | 1 | 0.5 |
| (3/4, 1/4) | 0.811 | 0.375 |
| $K$ classes uniform | $\log_2 K$ | $1 - 1/K$ |

**Information gain** of splitting $S$ on attribute $A$:

$$
IG(S, A) = H(S) - \sum_{v} \frac{|S_v|}{|S|} H(S_v)
$$

Choose the attribute with the highest gain (ID3). IG is biased toward attributes with many values (an ID column has perfect gain); C4.5 uses the **gain ratio** to correct this. CART uses Gini and only binary splits.

## Worked split

14 examples: 9 yes, 5 no. $H(S) = -\frac{9}{14}\log_2\frac{9}{14} - \frac{5}{14}\log_2\frac{5}{14} \approx 0.940$.

Attribute *Wind*: Weak → 8 examples (6 yes, 2 no), Strong → 6 examples (3 yes, 3 no).

- $H(\text{Weak}) = 0.811$, $H(\text{Strong}) = 1$
- Weighted $= \frac{8}{14}(0.811) + \frac{6}{14}(1) \approx 0.892$
- $IG \approx 0.940 - 0.892 = 0.048$

(This is the standard "Play Tennis" dataset; *Outlook* wins with $IG \approx 0.246$.)

## Overfitting and pruning

A fully grown tree can reach zero training error by memorizing. Controls:

- **Pre-pruning:** max depth, min samples per leaf, min gain to split.
- **Post-pruning:** grow fully, then remove subtrees that don't help on validation data (reduced-error pruning, cost-complexity pruning).

Trees are high-variance: small changes in data can change the whole tree. They need no feature scaling and handle mixed feature types. Decision boundaries are axis-aligned.

A tree of depth $d$ on binary features can represent any boolean function of $d$ variables; XOR of $n$ bits needs $2^n$ leaves.

## Bagging and random forests

**Bagging:** train $B$ models on bootstrap samples (sample $n$ with replacement), average/vote.

- Each bootstrap sample contains about $1 - 1/e \approx 63.2\%$ of the distinct original points. The rest (~36.8%) are **out-of-bag** and give a free validation estimate.
- Reduces **variance**, not bias. Works best for unstable, low-bias models — like deep trees.

**Random forest** = bagging + at each split, consider only a random subset of $m$ features (often $\sqrt{d}$ for classification). This decorrelates the trees, so averaging helps more.

If each of $B$ models has variance $\sigma^2$ and pairwise correlation $\rho$, the average has variance $\rho\sigma^2 + \frac{1 - \rho}{B}\sigma^2$. Random forests reduce $\rho$.

## Boosting

Train weak learners **sequentially**, each focusing on the previous ones' mistakes. Reduces **bias** (and some variance).

**AdaBoost:** weight of learner $t$ is $\alpha_t = \frac{1}{2}\ln\frac{1 - \epsilon_t}{\epsilon_t}$; misclassified points get their weights multiplied by $e^{\alpha_t}$, correct ones by $e^{-\alpha_t}$, then renormalize. A learner with $\epsilon = 0.5$ gets weight 0.

**Gradient boosting:** each new tree fits the negative gradient of the loss (the residuals, for squared loss). XGBoost/LightGBM are optimized versions.

## Quick check

1. Entropy of a node with 4 positive and 4 negative examples?
2. Gini of a node with class proportions 0.5, 0.25, 0.25?
3. Does bagging mainly reduce bias or variance?

<details>
<summary>Answers</summary>

1. 1.
2. $1 - (0.25 + 0.0625 + 0.0625) = 0.625$.
3. Variance.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Machine Learning page](https://gateoverflow.in/machine-learning). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
