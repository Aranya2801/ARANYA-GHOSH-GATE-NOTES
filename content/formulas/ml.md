# Machine Learning

## Regression

| Result | Formula |
|---|---|
| Normal equations | $\hat\beta = (X^TX)^{-1}X^Ty$ |
| Ridge | $\hat\beta = (X^TX + \lambda I)^{-1}X^Ty$ |
| Simple slope | $\hat\beta_1 = S_{xy}/S_{xx}$, $\hat\beta_0 = \bar y - \hat\beta_1 \bar x$ |
| $R^2$ | $1 - SS_{res}/SS_{tot}$ |
| GD step | $\beta \leftarrow \beta - \eta\nabla J$ |

## Classification

| Result | Formula |
|---|---|
| Sigmoid | $\sigma(z) = 1/(1 + e^{-z})$, $\sigma' = \sigma(1 - \sigma)$ |
| Cross-entropy gradient | $\nabla_w L = \sum (p_i - y_i)x_i$ |
| Naive Bayes | $P(y \mid x) \propto P(y)\prod_j P(x_j \mid y)$ |
| Laplace smoothing | $(\text{count} + 1)/(N_y + \lvert V\rvert)$ |
| Fisher LDA | $w \propto S_W^{-1}(\mu_1 - \mu_2)$ |

## SVM

| Result | Formula |
|---|---|
| Margin | $2/\lVert w\rVert$ |
| Primal | $\min \frac12\lVert w\rVert^2 + C\sum\xi_i$ |
| Dual solution | $w = \sum \alpha_i y_i x_i$, $0 \le \alpha_i \le C$ |
| Hinge loss | $\max(0, 1 - y f(x))$ |
| RBF kernel | $\exp(-\gamma\lVert x - z\rVert^2)$ |
| Polynomial kernel dimension | $\binom{d+p}{p}$ |

## Trees & ensembles

| Result | Formula |
|---|---|
| Entropy | $-\sum p_k\log_2 p_k$ |
| Gini | $1 - \sum p_k^2$ |
| Information gain | $H(S) - \sum \frac{\lvert S_v\rvert}{\lvert S\rvert}H(S_v)$ |
| Bootstrap unique fraction | $1 - 1/e \approx 0.632$ |
| AdaBoost learner weight | $\alpha = \frac12\ln\frac{1-\epsilon}{\epsilon}$ |

## Neural networks

| Result | Formula |
|---|---|
| Dense layer params | $n_{in} n_{out} + n_{out}$ |
| Conv output size | $\lfloor (n + 2p - f)/s \rfloor + 1$ |
| Conv params | $K(f^2 C + 1)$ |
| Backprop delta | $\delta^{(l)} = (W^{(l+1)})^T\delta^{(l+1)} \odot g'(z^{(l)})$ |
| Softmax + CE output delta | $\hat y - y$ |

## Evaluation

| Result | Formula |
|---|---|
| Bias–variance | $E[(y - \hat f)^2] = \text{Bias}^2 + \text{Var} + \sigma^2$ |
| Precision / recall | $TP/(TP+FP)$ / $TP/(TP+FN)$ |
| F1 | $2PR/(P + R)$ |

## Unsupervised

| Result | Formula |
|---|---|
| k-means objective | $\sum_k\sum_{x \in C_k}\lVert x - \mu_k\rVert^2$ |
| PCA | $Su = \lambda u$, explained variance $\lambda_i/\sum\lambda_j$ |
| GMM responsibility | $\gamma_{ik} \propto \pi_k N(x_i \mid \mu_k, \Sigma_k)$ |
