---
title: Regular Languages & Finite Automata
tags: important, pyq
time: 4 hrs
papers: CS
summary: DFA/NFA equivalence, minimization, regular expressions and their identities, closure properties, and proving non-regularity with the pumping lemma.
---

# Regular Languages & Finite Automata

## DFA, NFA, ε-NFA

All three accept exactly the regular languages. Subset construction turns an $n$-state NFA into a DFA with at most $2^n$ states — and that bound is tight (e.g. "the $n$-th symbol from the end is 1" needs $2^n$ DFA states but only $n + 1$ NFA states).

## Designing DFAs — patterns

| Language over {0,1} | Min DFA states |
|---|---|
| strings ending in `01` | 3 |
| strings containing `101` as a substring | 4 |
| number of 0s divisible by $k$ | $k$ |
| binary numbers divisible by $k$ | $k$ (if $k$ is odd; fewer for some even $k$) |
| length divisible by $m$ **and** by $n$ | $\operatorname{lcm}(m, n)$ |
| $\lvert w \rvert \bmod 3 = 1$ | 3 |
| strings where the $k$-th symbol from the **left** is 1 | $k + 2$ |
| strings where the $k$-th symbol from the **right** is 1 | $2^k$ |

For "divisible by $k$" in binary: state $r$ on reading bit $b$ goes to $(2r + b) \bmod k$.

**Counting minimal DFA states** for "contains substring $w$" ($|w| = n$): $n + 1$ states (the last one is an accepting trap state). For "doesn't contain $w$": also $n + 1$ (complement swaps final states).

> [!WARNING]
> "Minimal DFA" questions usually expect a **complete** DFA, including the dead state. A DFA for strings starting with `ab` over {a,b} needs 4 states, not 3.

## Minimization

Myhill–Nerode / table filling: mark pairs (final, non-final) as distinguishable, then repeatedly mark $(p, q)$ if some symbol takes them to a marked pair. Unmarked pairs merge. Remove unreachable states first. The minimal DFA is unique up to renaming.

## Regular expressions

Identities worth knowing:

- $(a + b)^* = (a^* b^*)^* = (a^* + b^*)^*$
- $(a^*)^* = a^*$, $a^* a^* = a^*$, $\varepsilon^* = \varepsilon$, $\emptyset^* = \varepsilon$
- $(ab)^* a = a (ba)^*$
- $a^* + b^* \ne (a + b)^*$ — the left can't produce `ab`

Arden's theorem: $R = Q + RP$ (with $\varepsilon \notin P$) has the unique solution $R = QP^*$. Used to convert a DFA into a regex.

## Closure properties

Regular languages are closed under: union, intersection, complement, difference, concatenation, Kleene star, reversal, homomorphism, inverse homomorphism, quotient, prefix, suffix.

Not closed under: infinite union, subset ("a subset of a regular language" can be anything — e.g. $\{a^n b^n\} \subseteq a^* b^*$).

Finite languages are always regular.

## Pumping lemma

If $L$ is regular, there's a $p$ such that every $w \in L$ with $|w| \ge p$ can be split $w = xyz$ with $|xy| \le p$, $|y| \ge 1$ and $x y^i z \in L$ for all $i \ge 0$.

It's only used to prove languages **not** regular. Standard non-regular languages:

- $\{a^n b^n\}$, $\{ww^R\}$, $\{ww\}$, balanced parentheses
- $\{a^{n^2}\}$, $\{a^p : p \text{ prime}\}$, $\{a^{2^n}\}$
- $\{w : n_a(w) = n_b(w)\}$

Regular, despite looking tricky:

- $\{a^m b^n : m, n \ge 0\}$ (no relation between $m$ and $n$)
- $\{a^n b^m : n + m \text{ even}\}$
- $\{w : n_a(w) - n_b(w) \equiv 0 \pmod 3\}$
- $\{w x w^R : w, x \in \{0,1\}^+\}$ — reduces to "starts and ends with the same symbol, length ≥ 3"
- $\{a^n : n \ge 0\}$ over a **unary** alphabet with a linear condition

Rule of thumb: if checking membership needs unbounded counting/comparison, it's not regular. If it only needs a bounded amount of memory (mod counts, fixed patterns), it is.

## Mealy and Moore machines

Moore: output depends on the state ($n$ inputs → $n + 1$ outputs). Mealy: output on transitions ($n$ outputs). Converting Mealy → Moore can increase states.

## Quick check

1. Is $\{a^n b^m : n \ne m\}$ regular?
2. Minimum DFA states for binary strings whose value is divisible by 5?
3. Is the intersection of a regular language and a non-regular language always non-regular?

<details>
<summary>Answers</summary>

1. No. If it were, its complement intersected with $a^*b^*$ would give $\{a^n b^n\}$, which is regular — contradiction.
2. 5.
3. No. $\emptyset \cap L = \emptyset$, which is regular.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [regular-language](https://gateoverflow.in/tag/regular-language), [regular-expression](https://gateoverflow.in/tag/regular-expression), [finite-automata](https://gateoverflow.in/tag/finite-automata). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Theory of Computation page](https://gateoverflow.in/subject/theory-of-computation).
