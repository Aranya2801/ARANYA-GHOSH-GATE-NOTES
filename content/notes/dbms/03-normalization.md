---
title: Functional Dependencies & Normalization
tags: important, pyq, formula
time: 3–4 hrs
papers: CS, DA
summary: Armstrong's axioms, attribute closure, finding all candidate keys, minimal cover, 1NF–BCNF, lossless join and dependency preservation.
---

# Functional Dependencies & Normalization

Almost guaranteed to appear. The entire topic reduces to computing attribute closures quickly and accurately.

## Armstrong's axioms

- **Reflexivity:** $Y \subseteq X \Rightarrow X \to Y$
- **Augmentation:** $X \to Y \Rightarrow XZ \to YZ$
- **Transitivity:** $X \to Y, Y \to Z \Rightarrow X \to Z$

Derived: union ($X \to Y, X \to Z \Rightarrow X \to YZ$), decomposition, pseudo-transitivity. Sound and complete.

Note: $XY \to Z$ does **not** imply $X \to Z$.

## Attribute closure

$X^+$: start with $X$, keep applying any FD whose left side is inside the current set.

$R(A,B,C,D,E)$, $F = \{A \to B,\ BC \to D,\ D \to E\}$. $(AC)^+$: $AC \to ABC \to ABCD \to ABCDE$. So $AC$ is a superkey.

## Finding all candidate keys

1. Attributes that appear on **no right-hand side** must be in every key. Call this set $N$.
2. Attributes only on right-hand sides are in no key.
3. If $N^+$ = all attributes, $N$ is the only key. Otherwise, add the "middle" attributes (appear on both sides) one at a time, then in pairs, and check closures. Skip supersets of keys you already found.

Example: $R(A,B,C,D)$, $F = \{A \to B, B \to C, C \to D, D \to A\}$. Every attribute appears on some right side and each alone determines everything (it's a cycle), so the candidate keys are $A$, $B$, $C$, $D$.

## Minimal (canonical) cover

1. Split right sides into single attributes.
2. Remove extraneous attributes from left sides: in $AB \to C$, $B$ is extraneous if $C \in A^+$.
3. Remove redundant FDs: $X \to A$ is redundant if $A \in X^+$ computed without it.

The minimal cover isn't unique.

## Normal forms

| NF | Condition |
|---|---|
| 1NF | atomic values |
| 2NF | 1NF + no **partial dependency**: no non-prime attribute depends on a proper subset of a candidate key |
| 3NF | for every non-trivial $X \to A$: $X$ is a superkey **or** $A$ is prime |
| BCNF | for every non-trivial $X \to A$: $X$ is a superkey |

- BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF.
- A relation with only two attributes is always in BCNF.
- If every candidate key is a single attribute, 2NF is automatic.
- If every attribute is prime, the relation is automatically in 3NF (but maybe not BCNF).

To find the highest normal form: check BCNF first. If some FD fails BCNF, check whether its right side is prime (3NF). If that fails, check for partial dependencies (2NF).

## Decomposition

**Lossless join** (two-way): $R \to R_1, R_2$ is lossless iff

$$
(R_1 \cap R_2) \to R_1 \quad \text{or} \quad (R_1 \cap R_2) \to R_2,
$$

i.e. the common attributes are a superkey of one side. For three or more pieces, use the chase (tableau) test.

**Dependency preserving:** $(F_1 \cup F_2 \cup \cdots)^+ = F^+$, where $F_i$ is the projection of $F^+$ onto $R_i$. Don't just check which FDs are visibly inside each piece — an FD can be preserved through a chain.

- 3NF synthesis always gives a lossless, dependency-preserving decomposition.
- BCNF decomposition is always lossless but may **not** preserve dependencies. Classic example: $R(A,B,C)$ with $AB \to C$, $C \to B$. It's in 3NF; any BCNF decomposition loses $AB \to C$.

## 4NF (briefly)

Multivalued dependency $X \twoheadrightarrow Y$. 4NF: every non-trivial MVD has a superkey on the left. Every FD is an MVD, so 4NF ⊂ BCNF.

## Worked example

$R(A,B,C,D)$, $F = \{AB \to C,\ C \to D\}$.

- Key: $A$ and $B$ never appear on the right. $(AB)^+ = ABCD$. Only key: $AB$.
- $C \to D$: $C$ isn't a superkey and $D$ isn't prime. Not 3NF.
- Partial dependency? $AB \to C$ is a full dependency; $C \to D$ is a transitive one, not partial. So it's in **2NF**.
- BCNF decomposition: $R_1(C, D)$, $R_2(A, B, C)$. Common attribute $C$ is a key of $R_1$ → lossless; both FDs preserved.

## Quick check

1. $R(A,B,C,D,E)$, $F = \{A \to B, B \to C, C \to D, D \to E\}$. Candidate keys?
2. $R(A,B,C)$, $F = \{A \to B, B \to C\}$, split into $(A, B)$ and $(A, C)$. Lossless? Dependency preserving?
3. Highest normal form of $R(A,B,C)$ with $AB \to C$ and $C \to A$?

<details>
<summary>Answers</summary>

1. Just $A$.
2. Lossless (common attribute $A$ is a key of both). Not preserving — $B \to C$ is lost.
3. 3NF. Keys are $AB$ and $BC$, so $A$ is prime, but $C$ isn't a superkey (not BCNF).

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [database-normalization](https://gateoverflow.in/tag/database-normalization). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Databases page](https://gateoverflow.in/subject/databases).
