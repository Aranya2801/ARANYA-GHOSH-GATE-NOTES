---
title: Neural Networks & Backpropagation
tags: important, formula
time: 4–5 hrs
papers: DA
summary: Perceptron, MLP forward pass, activation functions, backpropagation derived for one hidden layer, vanishing gradients, initialization, regularization and parameter counting.
---

# Neural Networks & Backpropagation

## Perceptron

$\hat y = \operatorname{sign}(w^T x + b)$. Update on a mistake: $w \leftarrow w + \eta\, y_i x_i$.

- Converges in a finite number of steps **iff** the data is linearly separable (perceptron convergence theorem; at most $(R/\gamma)^2$ mistakes).
- A single perceptron can do AND, OR, NOT, but **not XOR**. One hidden layer fixes that.

## MLP forward pass

For layer $l$:

$$
z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}, \qquad a^{(l)} = g(z^{(l)})
$$

Without non-linear activations, any depth collapses to a single linear map.

**Universal approximation:** one hidden layer with enough units can approximate any continuous function on a compact set — but "enough" may be exponentially many. Depth makes some functions much cheaper to represent.

**Parameter count** of a dense layer from $n_{in}$ to $n_{out}$: $n_{in} \cdot n_{out} + n_{out}$ (weights + biases). A $784 \to 128 \to 10$ network has $784 \cdot 128 + 128 + 128 \cdot 10 + 10 = 101{,}770$ parameters.

## Activation functions

| Function | $g(z)$ | $g'(z)$ | Range |
|---|---|---|---|
| Sigmoid | $\frac{1}{1 + e^{-z}}$ | $g(1 - g)$, max 0.25 | $(0, 1)$ |
| Tanh | $\frac{e^z - e^{-z}}{e^z + e^{-z}}$ | $1 - g^2$, max 1 | $(-1, 1)$ |
| ReLU | $\max(0, z)$ | 0 or 1 | $[0, \infty)$ |
| Leaky ReLU | $\max(\alpha z, z)$ | $\alpha$ or 1 | $\mathbb{R}$ |
| Softmax | $\frac{e^{z_i}}{\sum_j e^{z_j}}$ | $s_i(\delta_{ij} - s_j)$ | probabilities |

$\tanh(z) = 2\sigma(2z) - 1$. Tanh is zero-centred, which usually trains better than sigmoid in hidden layers.

## Backpropagation

Take one hidden layer, squared loss $L = \frac{1}{2}(\hat y - y)^2$, sigmoid hidden units $h = \sigma(W_1 x)$, linear output $\hat y = w_2^T h$.

Chain rule, from the output backwards:

$$
\frac{\partial L}{\partial \hat y} = \hat y - y \equiv \delta_2
$$

$$
\frac{\partial L}{\partial w_2} = \delta_2\, h
$$

$$
\delta_1 = \frac{\partial L}{\partial z_1} = (w_2\, \delta_2) \odot h \odot (1 - h)
$$

$$
\frac{\partial L}{\partial W_1} = \delta_1\, x^T
$$

General pattern: $\delta^{(l)} = (W^{(l+1)})^T \delta^{(l+1)} \odot g'(z^{(l)})$ and $\nabla_{W^{(l)}} L = \delta^{(l)} (a^{(l-1)})^T$.

Nice fact: for **softmax + cross-entropy** (or sigmoid + binary cross-entropy), the output delta is simply $\hat y - y$.

Backprop costs about the same as a forward pass (a small constant multiple). That's what makes training deep nets feasible.

## Vanishing and exploding gradients

Each layer multiplies the gradient by $W^T$ and $g'$. With sigmoid, $g' \le 0.25$, so after 10 layers the gradient can shrink by $0.25^{10} \approx 10^{-6}$.

Fixes: ReLU-family activations, careful initialization (Xavier for tanh, He for ReLU), batch normalization, residual connections, gradient clipping (for exploding).

**Dying ReLU:** a unit whose input is always negative gets zero gradient forever. Leaky ReLU avoids it.

Initializing all weights to the **same** value (e.g. 0) breaks learning: every hidden unit computes the same thing and gets the same gradient (symmetry is never broken).

## Regularization

- L2 weight decay, early stopping, dropout (randomly zero units with probability $p$ during training; scale at test time), data augmentation, batch norm.

## Optimizers (one line each)

- SGD with momentum: $v \leftarrow \beta v + \nabla L$, $w \leftarrow w - \eta v$.
- RMSProp: per-parameter step sizes from a running average of squared gradients.
- Adam: momentum + RMSProp + bias correction.

## CNN parameter / size counting

Output size of a convolution: $\left\lfloor \frac{n + 2p - f}{s} \right\rfloor + 1$.

Parameters of a conv layer with $K$ filters of size $f \times f$ over $C$ input channels: $K(f \cdot f \cdot C + 1)$. Pooling has no parameters.

## Quick check

1. Why can't a single-layer perceptron learn XOR?
2. Input $32 \times 32 \times 3$, ten $5 \times 5$ filters, stride 1, no padding. Output size and parameter count?
3. Sigmoid output is 0.8. What's its derivative?

<details>
<summary>Answers</summary>

1. XOR isn't linearly separable.
2. $28 \times 28 \times 10$; $10 \times (75 + 1) = 760$ parameters.
3. $0.8 \times 0.2 = 0.16$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Machine Learning page](https://gateoverflow.in/machine-learning). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
