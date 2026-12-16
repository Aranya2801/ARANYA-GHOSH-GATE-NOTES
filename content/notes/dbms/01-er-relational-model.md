---
title: ER Model, Keys & Relational Algebra
tags: conceptual, important, pyq
time: 3 hrs
papers: CS, DA
summary: ER to relations, cardinality and participation, keys, relational algebra operators and their output sizes, joins, division and tuple calculus.
---

# ER Model, Keys & Relational Algebra

## ER to tables

| ER construct | Minimum tables / rule |
|---|---|
| Strong entity | one table |
| Weak entity | one table; PK = owner's PK + partial key |
| 1:1 relationship | merge into either side (prefer the total-participation side) |
| 1:N relationship | add the "1" side's key as a foreign key on the "N" side |
| M:N relationship | separate table; PK = both keys |
| Multivalued attribute | separate table |

"Minimum number of tables" questions: merge 1:1 and 1:N relationships into an entity table, keep M:N and multivalued attributes separate.

## Keys

- **Superkey:** any set of attributes that determines all others.
- **Candidate key:** minimal superkey. **Primary key:** the chosen candidate key (no NULLs).
- **Prime attribute:** part of *some* candidate key.
- A relation with $n$ attributes has at most $2^n - 1$ superkeys. If $A$ alone is a key, every superset is a superkey: $2^{n-1}$ of them.

Superkey counting with two candidate keys $A$ and $B$ (in $n$ attributes): $2^{n-1} + 2^{n-1} - 2^{n-2}$ (inclusion–exclusion). With $AB$ and $CD$ as keys in $n$ attributes: $2^{n-2} + 2^{n-2} - 2^{n-4}$.

## Relational algebra

| Operator | Symbol | Notes |
|---|---|---|
| Selection | $\sigma_{\text{cond}}(R)$ | filters rows; $\lvert\sigma(R)\rvert \le \lvert R\rvert$ |
| Projection | $\pi_{\text{attrs}}(R)$ | removes duplicates (set semantics) |
| Union, intersection, difference | $\cup, \cap, -$ | relations must be union-compatible |
| Cartesian product | $\times$ | $\lvert R \times S\rvert = \lvert R\rvert \cdot \lvert S\rvert$ |
| Natural join | $\bowtie$ | equality on common attributes; if none are common, it's a cross product |
| Rename | $\rho$ | |
| Division | $\div$ | "for all" queries |

Size bounds for $R(A, B) \bowtie S(B, C)$ with $|R| = m$, $|S| = n$:

- If $B$ is a key of $S$: at most $m$ tuples.
- If $B$ is a key of both: at most $\min(m, n)$.
- In general: between 0 and $mn$.

**Outer joins:** left outer keeps every tuple of $R$, padding with NULLs; full outer keeps both sides.

**Division:** $R(A, B) \div S(B)$ returns the $A$-values paired with **every** $B$ in $S$. "Students who took all courses" is division. Equivalent expression:

$$
\pi_A(R) - \pi_A\big( (\pi_A(R) \times S) - R \big)
$$

The basic (complete) set of operators is $\{\sigma, \pi, \cup, -, \times, \rho\}$. Intersection, join and division can be derived.

## Tuple relational calculus

$\{ t \mid P(t) \}$. A query is **safe** if it's guaranteed to return a finite result — $\{t \mid \neg R(t)\}$ is unsafe.

Safe TRC, safe DRC and relational algebra have the same expressive power (relationally complete). SQL adds aggregates and more on top.

## Integrity constraints

- **Entity integrity:** PK can't be NULL.
- **Referential integrity:** a foreign key value must exist in the referenced table (or be NULL).
- `ON DELETE CASCADE` deletes referencing rows too; this can chain. GATE likes asking how many tuples get deleted when one row is removed from a self-referencing table — follow the chain carefully.

## Quick check

1. $R$ has attributes $A, B, C, D$ and the only candidate key is $A$. How many superkeys?
2. $R(A,B)$ has 10 tuples, $S(B,C)$ has 20, and $B$ is the primary key of $S$. Max tuples in $R \bowtie S$?
3. Which operator expresses "suppliers who supply every part"?

<details>
<summary>Answers</summary>

1. $2^3 = 8$.
2. 10.
3. Division.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Databases page](https://gateoverflow.in/subject/databases). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
