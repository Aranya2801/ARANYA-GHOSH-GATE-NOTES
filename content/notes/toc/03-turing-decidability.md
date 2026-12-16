---
title: Turing Machines & Decidability
tags: conceptual, pyq
time: 2–3 hrs
papers: CS
summary: TMs and the Chomsky hierarchy, recursive vs recursively enumerable, closure properties, reductions, the halting problem and Rice's theorem.
---

# Turing Machines & Decidability

## The hierarchy

$$
\text{Regular} \subset \text{DCFL} \subset \text{CFL} \subset \text{CSL} \subset \text{Recursive} \subset \text{RE} \subset \text{all languages}
$$

| Type | Grammar | Machine |
|---|---|---|
| 3 | regular | finite automaton |
| 2 | context-free | PDA |
| 1 | context-sensitive | linear bounded automaton |
| 0 | unrestricted | Turing machine |

Multi-tape, multi-track, non-deterministic TMs — all equivalent in power to a basic TM (they may differ in speed).

## Recursive vs RE

- **Recursive (decidable):** some TM accepts every string in $L$ and **halts and rejects** every string not in $L$.
- **Recursively enumerable (semi-decidable):** some TM accepts every string in $L$; on strings not in $L$ it may loop.
- $L$ is recursive $\iff$ both $L$ and $\bar L$ are RE.
- So if $L$ is RE but not recursive, $\bar L$ is **not** RE.

| Operation | Recursive | RE |
|---|---|---|
| Union, intersection | ✓ | ✓ |
| Complement | ✓ | ✗ |
| Concatenation, Kleene star | ✓ | ✓ |
| Difference | ✓ | ✗ |
| Homomorphism | ✗ | ✓ |

## Undecidable problems

- **Halting problem:** given $\langle M, w \rangle$, does $M$ halt on $w$? RE but not recursive. Its complement is not RE.
- $A_{TM} = \{\langle M, w \rangle : M \text{ accepts } w\}$: RE, not recursive.
- $E_{TM}$ (is $L(M) = \emptyset$?): not RE (its complement is RE).
- $EQ_{TM}$: neither RE nor co-RE.
- Post's Correspondence Problem: undecidable (but RE).
- Is a CFG ambiguous? Is $L(G) = \Sigma^*$? Are two CFGs equivalent? — all undecidable.

## Reductions

If $A \le_m B$ (A reduces to B):

- $B$ decidable ⇒ $A$ decidable
- $A$ undecidable ⇒ $B$ undecidable
- $B$ RE ⇒ $A$ RE; $A$ not RE ⇒ $B$ not RE

Direction matters: to prove $B$ is hard, reduce a **known hard** problem **to** $B$.

## Rice's theorem

Every **non-trivial** property of the **language** recognized by a TM is undecidable.

- "Is $L(M)$ regular?", "Is $L(M)$ empty?", "Does $L(M)$ contain `101`?" — undecidable.
- "Does $M$ have more than 10 states?" — decidable, because it's about the machine, not the language.
- "Does $M$ halt on $\varepsilon$ within 100 steps?" — decidable (simulate 100 steps).

Rice's theorem only gives undecidability; it doesn't tell you whether the problem is RE.

## Countability

The set of all TMs is countable, but the set of all languages over $\Sigma$ is uncountable. So most languages aren't even RE.

## Quick check

1. $L$ is RE and $\bar L$ is RE. What can you say about $L$?
2. Is "does TM $M$ accept at least one string" decidable? RE?
3. $A$ is undecidable and $A \le_m B$. Is $B$ undecidable?

<details>
<summary>Answers</summary>

1. $L$ is recursive.
2. Undecidable (Rice). It is RE — dovetail over all strings.
3. Yes.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Theory of Computation page](https://gateoverflow.in/subject/theory-of-computation). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
