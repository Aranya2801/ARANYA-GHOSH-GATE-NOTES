---
title: Reasoning Under Uncertainty — Bayesian Networks
tags: important, pyq, formula
time: 3 hrs
papers: DA
summary: Conditional independence, Bayesian network factorization and parameter counts, d-separation, exact inference by enumeration and variable elimination, and sampling-based approximate inference.
---

# Reasoning Under Uncertainty — Bayesian Networks

This is the exact wording of the DA syllabus: conditional independence, exact inference through variable elimination, approximate inference through sampling. Every year there's a Bayes net question.

## Conditional independence

$X \perp Y \mid Z$ iff $P(X, Y \mid Z) = P(X \mid Z) P(Y \mid Z)$, equivalently $P(X \mid Y, Z) = P(X \mid Z)$.

Independence and conditional independence don't imply each other.

## Bayesian networks

A DAG where each node has a CPT $P(X_i \mid \text{Parents}(X_i))$. The joint distribution factorizes:

$$
P(X_1, \dots, X_n) = \prod_i P(X_i \mid \text{Parents}(X_i))
$$

**Parameter count** (boolean variables): a node with $k$ boolean parents needs $2^k$ numbers. The full joint needs $2^n - 1$.

The burglary network (B, E → A → J, M): $1 + 1 + 4 + 2 + 2 = 10$ parameters, versus $2^5 - 1 = 31$.

Each node is conditionally independent of its **non-descendants** given its parents. Each node is independent of everything else given its **Markov blanket** (parents, children, children's other parents).

## d-separation

Three building blocks, for a path through middle node $Z$:

| Structure | Name | Path blocked when |
|---|---|---|
| $X \to Z \to Y$ | chain | $Z$ is observed |
| $X \leftarrow Z \to Y$ | common cause (fork) | $Z$ is observed |
| $X \to Z \leftarrow Y$ | common effect (v-structure / collider) | $Z$ **and all its descendants** are unobserved |

The collider is the counter-intuitive one: two independent causes become **dependent** once you observe the common effect ("explaining away"). If the alarm went off and you learn there was an earthquake, a burglary becomes less likely.

$X \perp Y \mid \mathbf{E}$ holds if every undirected path between $X$ and $Y$ is blocked given $\mathbf{E}$.

## Exact inference by enumeration

$$
P(X \mid \mathbf{e}) = \alpha \sum_{\mathbf{y}} P(X, \mathbf{e}, \mathbf{y})
$$

Sum the joint over hidden variables, then normalize.

### Worked example

Network $Rain \to WetGrass \leftarrow Sprinkler$. $P(R) = 0.2$, $P(S) = 0.1$ (independent).

| R | S | $P(W = 1 \mid R, S)$ |
|---|---|---|
| 1 | 1 | 0.99 |
| 1 | 0 | 0.9 |
| 0 | 1 | 0.8 |
| 0 | 0 | 0.0 |

$P(R = 1 \mid W = 1)$?

- $P(R{=}1, W{=}1) = 0.2[0.1(0.99) + 0.9(0.9)] = 0.2(0.099 + 0.81) = 0.1818$
- $P(R{=}0, W{=}1) = 0.8[0.1(0.8) + 0.9(0)] = 0.064$
- $P(R = 1 \mid W = 1) = 0.1818 / 0.2458 \approx 0.740$

Now also observe $S = 1$:

- $P(R{=}1, S{=}1, W{=}1) = 0.2 \cdot 0.1 \cdot 0.99 = 0.0198$
- $P(R{=}0, S{=}1, W{=}1) = 0.8 \cdot 0.1 \cdot 0.8 = 0.064$
- $P(R = 1 \mid W, S) = 0.0198 / 0.0838 \approx 0.236$

Learning the sprinkler was on **explains away** the wet grass and the probability of rain drops from 0.74 to 0.24 — even though R and S are marginally independent.

## Variable elimination

Enumeration recomputes the same products repeatedly. Variable elimination pushes sums inside products and caches intermediate **factors**:

1. Write the query as a product of CPT factors.
2. For each hidden variable (in some order): multiply the factors that mention it, sum it out, producing a new factor.
3. Multiply what's left and normalize.

Complexity is exponential in the size of the largest factor created, which depends on the elimination order. For **polytrees** (singly connected networks) it's linear in the network size; in general exact inference is NP-hard.

Variables that are neither query, evidence, nor ancestors of them are irrelevant and can be dropped before starting.

## Approximate inference by sampling

| Method | Idea | Weakness |
|---|---|---|
| Prior (direct) sampling | sample each variable in topological order from its CPT | can't condition directly |
| Rejection sampling | prior-sample, throw away samples inconsistent with evidence | wastes almost everything when evidence is unlikely |
| Likelihood weighting | fix evidence variables, sample the rest, weight each sample by $\prod P(e_i \mid \text{parents})$ | degrades when evidence is downstream and unlikely |
| Gibbs sampling (MCMC) | start anywhere; repeatedly resample one non-evidence variable from $P(X_i \mid \text{Markov blanket})$ | samples are correlated, needs burn-in |

All are consistent: estimates converge to the true posterior as the number of samples grows.

## Quick check

1. Boolean network: A → C ← B, C → D. Number of CPT parameters?
2. In A → C ← B (no evidence), are A and B independent? What if C is observed?
3. Which sampling method discards samples?

<details>
<summary>Answers</summary>

1. $1 + 1 + 4 + 2 = 8$.
2. Independent with no evidence; dependent once C (or D, a descendant of C) is observed.
3. Rejection sampling.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Artificial Intelligence page](https://gateoverflow.in/artificial-intelligence). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
