---
title: Discrete Mathematics
tags: important, conceptual, pyq
time: 4 hrs
papers: CS
summary: Propositional and first-order logic, sets and relations, functions, partial orders and lattices, groups, combinatorics and recurrences.
---

# Discrete Mathematics

Discrete maths in GATE CS is a set of small, self-contained question types. Each one has a standard method, and the marks come from recognizing which one you're looking at.

## Propositional logic

| $p$ | $q$ | $p \to q$ | $p \leftrightarrow q$ |
|---|---|---|---|
| T | T | T | T |
| T | F | F | F |
| F | T | T | F |
| F | F | T | T |

- $p \to q \equiv \neg p \lor q \equiv \neg q \to \neg p$ (contrapositive). The converse $q \to p$ is **not** equivalent.
- De Morgan: $\neg(p \land q) \equiv \neg p \lor \neg q$.
- **Tautology:** true under every assignment. **Contradiction:** never true. **Satisfiable:** true under at least one.
- To check validity of an argument $P_1, \dots, P_n \vdash Q$, check whether $(P_1 \land \cdots \land P_n) \to Q$ is a tautology. Fastest way: try to make all premises true and $Q$ false. If you can't, it's valid.

Inference rules: modus ponens ($p, p \to q \vdash q$), modus tollens ($\neg q, p \to q \vdash \neg p$), hypothetical syllogism, resolution ($p \lor q, \neg p \lor r \vdash q \lor r$).

## First-order logic

- $\neg \forall x\, P(x) \equiv \exists x\, \neg P(x)$ and $\neg \exists x\, P(x) \equiv \forall x\, \neg P(x)$.
- $\forall$ distributes over $\land$; $\exists$ distributes over $\lor$. Not the other way round:
  - $\forall x (P \lor Q) \not\equiv \forall x P \lor \forall x Q$ (but the right side implies the left)
  - $\exists x (P \land Q) \not\equiv \exists x P \land \exists x Q$ (left implies right)
- $\exists y \forall x\, P(x,y) \Rightarrow \forall x \exists y\, P(x,y)$, but not conversely. "Someone loves everyone" implies "everyone is loved by someone".

Translating English: "Every student who passed studied" is $\forall x (\text{Passed}(x) \to \text{Studied}(x))$. With $\forall$ use $\to$; with $\exists$ use $\land$. Mixing these up is the classic mistake.

## Sets and relations

- $|A \cup B| = |A| + |B| - |A \cap B|$; power set of an $n$-set has $2^n$ elements.
- A relation on $A$ is a subset of $A \times A$. For $|A| = n$:

| Type | Count |
|---|---|
| all relations | $2^{n^2}$ |
| reflexive | $2^{n^2 - n}$ |
| symmetric | $2^{n(n+1)/2}$ |
| antisymmetric | $2^n \cdot 3^{n(n-1)/2}$ |
| reflexive and symmetric | $2^{n(n-1)/2}$ |
| equivalence relations | Bell number $B_n$ ($B_3 = 5$, $B_4 = 15$) |

- **Equivalence relation** = reflexive + symmetric + transitive. Equivalence classes partition the set.
- **Partial order** = reflexive + antisymmetric + transitive.
- Transitive closure: Warshall's algorithm, $O(n^3)$.

## Functions

For $|A| = m$, $|B| = n$:

- Functions $A \to B$: $n^m$
- One-to-one ($m \le n$): $\frac{n!}{(n-m)!}$
- Onto: $\sum_{k=0}^{n} (-1)^k \binom{n}{k} (n-k)^m$. For $m = 4, n = 2$: $16 - 2 = 14$.
- Bijections ($m = n$): $n!$

Composition: if $g \circ f$ is one-to-one then $f$ is one-to-one; if $g \circ f$ is onto then $g$ is onto.

## Posets and lattices

- Hasse diagram: drop reflexive and transitive edges.
- **Lattice:** every pair has a least upper bound (join) and greatest lower bound (meet).
- **Distributive** lattice: no sublattice isomorphic to the diamond $M_3$ or the pentagon $N_5$.
- **Complemented:** every element has a complement. A **Boolean algebra** is a complemented distributive lattice; its size is always a power of 2.
- The divisors of $n$ under divisibility form a lattice (join = lcm, meet = gcd). It's a Boolean algebra iff $n$ is square-free.

## Groups

A **group** is a set with an associative binary operation, an identity and inverses. **Abelian** if commutative.

- Closure + associativity = semigroup; + identity = monoid; + inverses = group.
- **Lagrange:** the order of a subgroup divides the order of the group. So a group of prime order is cyclic and has no proper non-trivial subgroups.
- Every group of order $\le 5$ is abelian. Every cyclic group is abelian.
- Order of an element divides the order of the group. $\mathbb{Z}_n$ has $\varphi(n)$ generators.

## Combinatorics

- **Pigeonhole:** $n$ items in $k$ boxes means some box has $\ge \lceil n/k \rceil$.
- **Catalan numbers** $C_n = \frac{1}{n+1}\binom{2n}{n}$: 1, 1, 2, 5, 14, 42. Count balanced parenthesizations, BSTs on $n$ keys, triangulations of an $(n+2)$-gon, monotone lattice paths that don't cross the diagonal.
- **Stirling numbers of the second kind** $S(n,k)$: ways to partition $n$ items into $k$ non-empty unlabelled groups. Onto functions $= k!\,S(n,k)$.

## Recurrences

Linear homogeneous with constant coefficients: try $a_n = r^n$, solve the characteristic equation.

- Distinct roots $r_1, r_2$: $a_n = c_1 r_1^n + c_2 r_2^n$
- Repeated root $r$: $a_n = (c_1 + c_2 n) r^n$

Example: $a_n = 5a_{n-1} - 6a_{n-2}$, $a_0 = 1$, $a_1 = 4$. Roots 2 and 3: $a_n = c_1 2^n + c_2 3^n$. From the initial conditions $c_1 = -1$, $c_2 = 2$, so $a_n = 2 \cdot 3^n - 2^n$.

Generating functions: $\frac{1}{1-x} = \sum x^n$, $\frac{1}{(1-x)^k} = \sum \binom{n+k-1}{k-1} x^n$.

## Quick check

1. Is $(p \to q) \to (\neg q \to \neg p)$ a tautology?
2. Number of symmetric relations on a 3-element set?
3. Number of onto functions from a 5-set to a 3-set?

<details>
<summary>Answers</summary>

1. Yes, it's the contrapositive equivalence.
2. $2^{3 \cdot 4/2} = 2^6 = 64$.
3. $3^5 - 3 \cdot 2^5 + 3 \cdot 1 = 243 - 96 + 3 = 150$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [propositional-logic](https://gateoverflow.in/tag/propositional-logic), [set-theory & algebra](https://gateoverflow.in/tag/set-theory%26algebra), [combinatory](https://gateoverflow.in/tag/combinatory), [recurrence-relation](https://gateoverflow.in/tag/recurrence-relation). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Engineering Mathematics page](https://gateoverflow.in/mathematics).
