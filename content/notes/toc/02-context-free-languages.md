---
title: Context-Free Languages & PDAs
tags: important, pyq
time: 3 hrs
papers: CS
summary: CFGs and ambiguity, normal forms, PDAs (deterministic vs non-deterministic), closure properties of CFLs and DCFLs, and the CFL pumping lemma.
---

# Context-Free Languages & PDAs

## Grammars

A CFG has productions $A \to \alpha$ with a single variable on the left.

- $\{a^n b^n\}$: $S \to aSb \mid \varepsilon$
- Palindromes: $S \to aSa \mid bSb \mid a \mid b \mid \varepsilon$
- Equal numbers of $a$ and $b$: $S \to aSbS \mid bSaS \mid \varepsilon$

**Ambiguous:** some string has two different parse trees (equivalently two leftmost derivations). Checking ambiguity is **undecidable** in general. Some CFLs are **inherently ambiguous**: e.g. $\{a^i b^j c^k : i = j \text{ or } j = k\}$.

**Chomsky normal form:** $A \to BC$ or $A \to a$. A string of length $n$ takes exactly $2n - 1$ steps to derive. CYK parsing runs in $O(n^3)$.

**Greibach normal form:** $A \to a\alpha$. A string of length $n$ takes exactly $n$ steps.

## Pushdown automata

PDA = NFA + a stack. Non-deterministic PDAs accept exactly the CFLs. **Deterministic** PDAs accept the DCFLs, a strict subset.

- $\{a^n b^n\}$, $\{w c w^R\}$ — deterministic CFLs.
- $\{w w^R\}$ — CFL but **not** deterministic (you can't know where the middle is).

Acceptance by final state and by empty stack are equivalent for NPDAs (not quite for DPDAs).

## Is it a CFL?

A single stack can match **one** pair of counts at a time.

| Language | Class |
|---|---|
| $a^n b^n$ | DCFL |
| $a^n b^n c^m$ | DCFL |
| $a^n b^m c^n$ | DCFL |
| $a^n b^m c^m d^n$ | CFL (nested) |
| $a^n b^m c^n d^m$ | not CFL (crossing) |
| $a^n b^n c^n$ | not CFL |
| $ww$ | not CFL |
| $ww^R$ | CFL, not DCFL |
| $a^i b^j c^k$, $i = j$ or $j = k$ | CFL, not DCFL |
| $a^n b^{2n}$ | DCFL |
| $a^{n^2}$, $a^{\text{prime}}$ | not CFL (and over one letter, CFL = regular) |

Over a unary alphabet, every CFL is regular.

## Closure properties

| Operation | Regular | DCFL | CFL |
|---|---|---|---|
| Union | ✓ | ✗ | ✓ |
| Intersection | ✓ | ✗ | ✗ |
| Intersection with regular | ✓ | ✓ | ✓ |
| Complement | ✓ | ✓ | ✗ |
| Concatenation | ✓ | ✗ | ✓ |
| Kleene star | ✓ | ✗ | ✓ |
| Reversal | ✓ | ✗ | ✓ |
| Homomorphism | ✓ | ✗ | ✓ |

Classic proof that CFLs aren't closed under intersection: $\{a^n b^n c^m\} \cap \{a^m b^n c^n\} = \{a^n b^n c^n\}$.

## Pumping lemma for CFLs

$w = uvxyz$ with $|vxy| \le p$, $|vy| \ge 1$, and $u v^i x y^i z \in L$ for all $i \ge 0$. Two pieces pump together, which is why one matched pair is fine but two crossing pairs aren't.

## Decision problems

| Problem | Regular | CFL |
|---|---|---|
| Membership | decidable | decidable (CYK) |
| Emptiness | decidable | decidable |
| Finiteness | decidable | decidable |
| Equivalence | decidable | **undecidable** |
| Ambiguity | – | **undecidable** |
| Is $L = \Sigma^*$? | decidable | **undecidable** |
| Is $L$ regular? | – | **undecidable** |

(Equivalence of DCFLs is decidable, but that's a deep result you just need to remember.)

## Quick check

1. Is $\{a^n b^n : n \ge 0\} \cup \{a^n b^{2n} : n \ge 0\}$ a DCFL?
2. Is the complement of a CFL always a CFL?
3. Derivation length for a 6-symbol string in CNF?

<details>
<summary>Answers</summary>

1. No — it's a CFL but a DPDA can't decide after the $a$s whether to match one or two $b$s per $a$.
2. No.
3. $2 \cdot 6 - 1 = 11$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [context-free-language](https://gateoverflow.in/tag/context-free-language). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Theory of Computation page](https://gateoverflow.in/subject/theory-of-computation).
