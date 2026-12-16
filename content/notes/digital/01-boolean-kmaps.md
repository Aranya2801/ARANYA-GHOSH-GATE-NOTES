---
title: Boolean Algebra & K-Maps
tags: important, pyq
time: 2–3 hrs
papers: CS
summary: Boolean identities, duality, SOP/POS and minterms, counting Boolean functions, K-map grouping with don't-cares, prime and essential prime implicants, and universal gates.
---

# Boolean Algebra & K-Maps

## Identities worth knowing by heart

| Law | Form |
|---|---|
| Absorption | $A + AB = A$, $\;A(A + B) = A$ |
| Redundancy | $A + \bar A B = A + B$, $\;A(\bar A + B) = AB$ |
| Consensus | $AB + \bar A C + BC = AB + \bar A C$ |
| De Morgan | $\overline{A + B} = \bar A \bar B$, $\;\overline{AB} = \bar A + \bar B$ |
| Distribution (the unusual one) | $A + BC = (A + B)(A + C)$ |

**XOR facts:** $A \oplus B = \bar A B + A \bar B$, $A \oplus A = 0$, $A \oplus 1 = \bar A$, and XOR is associative. XNOR is its complement. An $n$-input XOR is 1 when an **odd** number of inputs are 1.

**Duality:** swap $+ \leftrightarrow \cdot$ and $0 \leftrightarrow 1$, leave the variables alone. A function is **self-dual** if $f^D = f$. There are $2^{2^{n-1}}$ self-dual functions of $n$ variables.

## Counting Boolean functions

- Functions of $n$ variables: $2^{2^n}$ (each of the $2^n$ rows can be 0 or 1).
- Neutral functions (equal numbers of 0s and 1s): $\binom{2^n}{2^{n-1}}$.
- Symmetric functions (output depends only on how many inputs are 1): $2^{n+1}$.

## Minterms and maxterms

- A **minterm** is a product with every variable once; it is 1 on exactly one row. $f = \sum m(\ldots)$ lists the rows where $f = 1$.
- A **maxterm** is a sum with every variable once; it is 0 on exactly one row. $f = \prod M(\ldots)$ lists the rows where $f = 0$.
- The two lists are complementary: $\sum m(1, 3, 5) = \prod M(0, 2, 4, 6, 7)$ for 3 variables.

## K-maps

Rows and columns follow Gray code (00, 01, 11, 10) so neighbouring cells differ in one bit. The map wraps around: the left and right edges touch, and so do the top and bottom.

Rules for grouping:

1. Groups are rectangles of size $1, 2, 4, 8, \ldots$
2. Make each group as large as possible.
3. Use as few groups as possible while covering every 1.
4. Don't-cares (X) may be included when they make a group bigger; they never have to be covered.

A group of $2^k$ cells eliminates $k$ variables.

### Prime and essential prime implicants

- **Implicant:** any group of 1s (and Xs).
- **Prime implicant (PI):** a group that can't be made bigger.
- **Essential PI (EPI):** a PI that covers some 1 that no other PI covers. Every minimal SOP contains all EPIs.

GATE asks for the number of PIs or EPIs directly, so draw every maximal group first, then check which ones are the only cover for some 1.

Example: $f(A, B, C) = \sum m(0, 1, 2, 5, 6, 7)$. The PIs are $\bar A \bar B$, $\bar A \bar C$, $\bar B C$, $B \bar C$, $A C$, $AB$: six of them. None is essential (each 1 is covered by two PIs). Minimal SOPs have 3 terms, e.g. $\bar A \bar B + B \bar C + AC$.

## Universal gates

NAND and NOR can each build any function.

| Function | NAND gates | NOR gates |
|---|---|---|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| XOR | 4 | 5 |
| XNOR | 5 | 4 |

Two-level AND-OR maps directly to NAND-NAND; two-level OR-AND maps to NOR-NOR.

## Quick check

1. How many Boolean functions of 3 variables are there?
2. Simplify $A + \bar A B + A \bar B C$.
3. In a K-map, a group of 8 cells in a 5-variable map leaves how many literals?

<details>
<summary>Answers</summary>

1. $2^{8} = 256$.
2. $A + \bar A B = A + B$; the last term is absorbed by $A$. Result $A + B$.
3. $5 - 3 = 2$ literals.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Digital Logic page](https://gateoverflow.in/subject/digital-logic). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
