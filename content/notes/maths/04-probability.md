---
title: Probability Fundamentals
tags: important, pyq, formula
time: 4 hrs
papers: CS, DA
summary: Axioms, counting, conditional probability, independence, total probability, Bayes' theorem and the classic problem patterns.
---

# Probability Fundamentals

Probability questions in GATE are rarely hard maths. They're hard because it's easy to set up the sample space wrong. My rule: write down what one outcome looks like before computing anything.

## Basics

- $P(A^c) = 1 - P(A)$
- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$
- Inclusion–exclusion for three events:
  $P(A \cup B \cup C) = \sum P(A) - \sum P(A \cap B) + P(A \cap B \cap C)$

**Mutually exclusive** ($A \cap B = \emptyset$) is not the same as **independent** ($P(A \cap B) = P(A)P(B)$). Two exclusive events with non-zero probability are always dependent: knowing one happened tells you the other didn't.

## Counting

| Situation | Count |
|---|---|
| Arrange $n$ distinct items | $n!$ |
| Choose $r$ of $n$, order matters | $\dfrac{n!}{(n-r)!}$ |
| Choose $r$ of $n$, order doesn't matter | $\binom{n}{r}$ |
| Put $n$ identical balls in $k$ distinct boxes | $\binom{n+k-1}{k-1}$ |
| Arrangements of MISSISSIPPI-type words | $\dfrac{n!}{n_1! n_2! \cdots}$ |
| Derangements of $n$ | $D_n = n! \sum_{i=0}^{n} \frac{(-1)^i}{i!}$ ($D_3 = 2$, $D_4 = 9$, $D_5 = 44$) |

## Conditional probability

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B) > 0
$$

**Chain rule:** $P(A_1 \cap \cdots \cap A_n) = P(A_1) P(A_2 \mid A_1) \cdots P(A_n \mid A_1 \cap \cdots \cap A_{n-1})$.

**Law of total probability** — if $B_1, \dots, B_k$ partition the sample space:

$$
P(A) = \sum_i P(A \mid B_i) P(B_i)
$$

**Bayes' theorem:**

$$
P(B_j \mid A) = \frac{P(A \mid B_j) P(B_j)}{\sum_i P(A \mid B_i) P(B_i)}
$$

## The medical test problem (do it once properly)

A disease has prevalence 1%. A test has sensitivity 99% ($P(+ \mid D) = 0.99$) and false positive rate 5% ($P(+ \mid \bar{D}) = 0.05$). Given a positive test, what's $P(D \mid +)$?

$$
P(D \mid +) = \frac{0.99 \times 0.01}{0.99 \times 0.01 + 0.05 \times 0.99} = \frac{0.0099}{0.0099 + 0.0495} = \frac{1}{6} \approx 0.167
$$

Only about 17%, because the disease is rare. The prior matters. This is also the entire intuition behind naive Bayes and the base-rate fallacy.

> [!TIP]
> When Bayes problems get messy, imagine 10,000 people and count. 100 have the disease, 99 test positive. 9,900 don't, 495 test positive. So $99/(99+495) = 1/6$.

## Independence

$A, B, C$ are **mutually independent** if every pair is independent **and** $P(A \cap B \cap C) = P(A)P(B)P(C)$. Pairwise independence alone isn't enough.

Standard counterexample: toss two fair coins. $A$ = first is H, $B$ = second is H, $C$ = both match. Each pair is independent, but $P(A \cap B \cap C) = 1/4 \neq 1/8$.

**Conditional independence** ($A \perp B \mid C$) neither implies nor is implied by independence. This matters a lot in Bayesian networks (see the AI note).

## Patterns that keep coming back

**At least one:** $P(\text{at least one}) = 1 - P(\text{none})$. E.g. probability of at least one six in 4 rolls $= 1 - (5/6)^4 \approx 0.518$.

**Birthday-type:** probability that $k$ people all have distinct birthdays is $\prod_{i=0}^{k-1} \frac{365 - i}{365}$.

**Geometric probability:** pick $X, Y$ uniformly from $[0,1]$; $P(|X - Y| < 1/2)$ is the area of the band $= 1 - 2 \cdot \frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = 3/4$.

**Sequential draws without replacement:** the probability that the $k$-th draw is red equals the probability the first is red (symmetry). Saves a lot of tree diagrams.

**Gambler's ruin / first-to-win:** if A wins each round with probability $p$, B with $q$, and rounds repeat on a draw (probability $1 - p - q$), then $P(A \text{ wins first}) = \dfrac{p}{p + q}$.

## Quick check

1. Two cards drawn without replacement from a deck. $P(\text{second is an ace} \mid \text{first is an ace})$?
2. $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cup B) = 0.7$. Are $A$ and $B$ independent?
3. Box 1 has 2 red, 3 blue. Box 2 has 4 red, 1 blue. Pick a box at random, draw one ball — it's red. $P(\text{box 2})$?

<details>
<summary>Answers</summary>

1. $3/51 = 1/17$.
2. $P(A \cap B) = 0.5 + 0.4 - 0.7 = 0.2 = 0.5 \times 0.4$. Yes.
3. $\dfrac{0.5 \cdot 0.8}{0.5 \cdot 0.4 + 0.5 \cdot 0.8} = \dfrac{2}{3}$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [probability](https://gateoverflow.in/tag/probability). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Engineering Mathematics page](https://gateoverflow.in/mathematics).
