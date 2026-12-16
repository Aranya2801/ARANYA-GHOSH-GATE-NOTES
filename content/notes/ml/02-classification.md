---
title: Logistic Regression, k-NN, Naive Bayes & LDA
tags: important, formula, pyq
time: 4 hrs
papers: DA
summary: Logistic regression and cross-entropy, decision boundaries, k-NN and the curse of dimensionality, naive Bayes with Laplace smoothing, and Fisher's LDA.
---

# Logistic Regression, k-NN, Naive Bayes & LDA

## Logistic regression

Model the probability of class 1:

$$
P(y = 1 \mid x) = \sigma(w^T x + b), \qquad \sigma(z) = \frac{1}{1 + e^{-z}}
$$

- $\sigma(0) = 0.5$, $\sigma(-z) = 1 - \sigma(z)$, $\sigma'(z) = \sigma(z)(1 - \sigma(z))$.
- **Log-odds is linear:** $\log \frac{p}{1-p} = w^T x + b$. A unit increase in $x_j$ multiplies the odds by $e^{w_j}$.
- Decision boundary $w^T x + b = 0$ is **linear**.

Loss = negative log-likelihood = binary cross-entropy:

$$
L = -\sum_i \big[ y_i \log p_i + (1 - y_i) \log(1 - p_i) \big], \qquad \nabla_w L = \sum_i (p_i - y_i)\, x_i
$$

Convex, but no closed form, so gradient descent / Newton's method. Same gradient form as linear regression, interestingly.

If the data is linearly separable, the MLE doesn't exist — weights grow without bound. Regularization fixes it.

**Multiclass:** softmax regression, $P(y = k \mid x) = \frac{e^{w_k^T x}}{\sum_j e^{w_j^T x}}$, with categorical cross-entropy.

## k-nearest neighbours

Predict by majority vote (or average, for regression) of the $k$ closest training points.

- Non-parametric, "lazy": no training, all the cost is at prediction time ($O(nd)$ per query naively).
- $k = 1$: zero training error, high variance, jagged boundary. Large $k$: smoother, higher bias. $k = n$ predicts the majority class everywhere.
- Needs feature scaling — distances are dominated by large-range features.
- **Curse of dimensionality:** in high dimensions, all points are roughly equally far apart, so "nearest" stops meaning much.
- 1-NN's asymptotic error is at most twice the Bayes error.

## Naive Bayes

$$
P(y \mid x_1, \dots, x_d) \propto P(y) \prod_{j=1}^{d} P(x_j \mid y)
$$

The "naive" assumption: features are **conditionally independent given the class**. Usually false, but the classifier still works well, especially for text.

- Parameters: just counts. For $d$ binary features and $K$ classes: $K - 1 + Kd$ parameters (vs $K(2^d - 1)$ without the assumption).
- **Laplace smoothing:** $P(x_j = v \mid y) = \dfrac{\text{count}(x_j = v, y) + 1}{\text{count}(y) + |V_j|}$. Without it, one unseen value zeros out the whole product.
- Gaussian NB for continuous features: estimate mean and variance per class per feature.
- Generative model (models $P(x, y)$); logistic regression is the discriminative counterpart.

### Worked example

Spam filter. $P(\text{spam}) = 0.4$. $P(\text{"free"} \mid \text{spam}) = 0.5$, $P(\text{"free"} \mid \text{ham}) = 0.1$. $P(\text{"meeting"} \mid \text{spam}) = 0.1$, $P(\text{"meeting"} \mid \text{ham}) = 0.4$.

Email contains both words:

- spam: $0.4 \times 0.5 \times 0.1 = 0.020$
- ham: $0.6 \times 0.1 \times 0.4 = 0.024$

Predict ham. $P(\text{spam} \mid x) = 0.020 / 0.044 \approx 0.45$.

## Linear discriminant analysis

Two views that GATE mixes together:

**Generative LDA:** each class is Gaussian with its own mean $\mu_k$ and a **shared** covariance $\Sigma$. The log-ratio of posteriors is linear in $x$, so the boundary is linear. (Different covariances per class → QDA, quadratic boundary.)

**Fisher's LDA:** find the direction $w$ that maximizes between-class separation relative to within-class scatter:

$$
J(w) = \frac{(w^T(\mu_1 - \mu_2))^2}{w^T S_W w}, \qquad w^* \propto S_W^{-1}(\mu_1 - \mu_2)
$$

With $K$ classes, LDA gives at most $K - 1$ useful directions. Unlike PCA, it uses labels.

## Quick check

1. $w = (2, -1)$, $b = 0$, $x = (1, 2)$. Predicted probability under logistic regression?
2. Increasing $k$ in k-NN increases bias or variance?
3. In naive Bayes, a word never seen with class "spam" appears in a test email. What goes wrong without smoothing?

<details>
<summary>Answers</summary>

1. $w^Tx = 0$, so $0.5$.
2. Bias.
3. $P(\text{word} \mid \text{spam}) = 0$ makes the whole spam score 0 regardless of other evidence.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Machine Learning page](https://gateoverflow.in/machine-learning). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
