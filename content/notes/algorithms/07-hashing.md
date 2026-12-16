---
title: Hashing
tags: conceptual, pyq
time: 1.5 hrs
papers: CS, DA
summary: Hash functions, chaining vs open addressing, probing schemes and clustering, load factor and expected probe counts.
---

# Hashing

## Hash functions

- **Division:** $h(k) = k \bmod m$. Pick $m$ prime and not close to a power of 2.
- **Multiplication:** $h(k) = \lfloor m \cdot \operatorname{frac}(kA) \rfloor$ with $0 < A < 1$. $m$ can be a power of 2.
- **Universal hashing:** choose $h$ randomly from a family where any two keys collide with probability $\le 1/m$.

Load factor $\alpha = n / m$.

## Chaining

Each slot holds a linked list. Insert $O(1)$ (at the head). Under simple uniform hashing:

- unsuccessful search: $\Theta(1 + \alpha)$
- successful search: $\Theta(1 + \alpha/2)$
- worst case: all keys in one chain, $O(n)$

$\alpha$ can exceed 1.

## Open addressing

Everything lives in the table, so $\alpha \le 1$. Probe sequence $h(k, i)$ for $i = 0, 1, 2, \dots$

| Scheme | $h(k, i)$ | Problem |
|---|---|---|
| Linear probing | $(h(k) + i) \bmod m$ | primary clustering |
| Quadratic probing | $(h(k) + c_1 i + c_2 i^2) \bmod m$ | secondary clustering; may not visit every slot |
| Double hashing | $(h_1(k) + i\,h_2(k)) \bmod m$ | none of the above; need $h_2(k)$ coprime to $m$ |

Linear probing gives only $m$ distinct probe sequences; double hashing gives about $m^2$.

Expected probes under uniform hashing:

- unsuccessful search / insert: $\le \dfrac{1}{1 - \alpha}$
- successful search: $\le \dfrac{1}{\alpha} \ln \dfrac{1}{1-\alpha}$

At $\alpha = 0.5$, an unsuccessful search takes about 2 probes; at $\alpha = 0.9$, about 10.

**Deletion** in open addressing needs a tombstone marker. Simply emptying the slot breaks later searches.

## Worked example

Table size 10, $h(k) = k \bmod 10$, linear probing. Insert 43, 165, 62, 123, 142 in order.

- 43 → 3
- 165 → 5
- 62 → 2
- 123 → 3 taken, 4
- 142 → 2, 3, 4, 5 taken, 6

Final: slot 2: 62, 3: 43, 4: 123, 5: 165, 6: 142. That's the shape of most GATE hashing questions.

## Counting questions

Probability that $n$ keys hashed into $m$ slots have no collision: $\prod_{i=0}^{n-1} \frac{m - i}{m}$ (birthday problem).

Expected number of empty slots after $n$ insertions: $m (1 - 1/m)^n$. Expected number of colliding pairs: $\binom{n}{2}/m$.

## Quick check

1. Table of size 7, $h(k) = k \bmod 7$, quadratic probing $h(k) + i^2$. Insert 14, 21, 28. Where does 28 go?
2. With chaining, $m = 100$, $n = 250$. Expected chain length?

<details>
<summary>Answers</summary>

1. 14 → 0; 21 → 0 taken, $0 + 1 = 1$; 28 → 0, 1 taken, $0 + 4 = 4$. Slot 4.
2. $\alpha = 2.5$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Algorithms page](https://gateoverflow.in/subject/algorithms). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
