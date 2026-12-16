---
title: Parsing
tags: important, pyq
time: 4 hrs
papers: CS
summary: Ambiguity, left recursion and left factoring, FIRST and FOLLOW, LL(1) tables and conflicts, LR(0)/SLR/LALR/CLR items, how the four LR parsers compare, and shift-reduce vs reduce-reduce conflicts.
---

# Parsing

## Grammar clean-up for top-down parsing

**Ambiguous:** some string has two different parse trees (equivalently, two leftmost derivations). No parser of the LL or LR families works with an ambiguous grammar without extra rules. Deciding whether a CFG is ambiguous is undecidable in general.

**Left recursion** $A \to A\alpha \mid \beta$ sends a top-down parser into an infinite loop. Remove it:

$$
A \to \beta A', \qquad A' \to \alpha A' \mid \varepsilon
$$

**Left factoring** $A \to \alpha\beta_1 \mid \alpha\beta_2$ becomes $A \to \alpha A'$, $A' \to \beta_1 \mid \beta_2$.

## FIRST and FOLLOW

- $\text{FIRST}(\alpha)$: terminals that can begin a string derived from $\alpha$, plus $\varepsilon$ if $\alpha \Rightarrow^* \varepsilon$.
- $\text{FOLLOW}(A)$: terminals that can appear right after $A$ in some sentential form. $\$ \in \text{FOLLOW}(S)$.

Rules for FOLLOW:

1. For $B \to \alpha A \beta$: add $\text{FIRST}(\beta) - \{\varepsilon\}$ to $\text{FOLLOW}(A)$.
2. If $\beta \Rightarrow^* \varepsilon$ (or $A$ is at the end), add $\text{FOLLOW}(B)$ to $\text{FOLLOW}(A)$.

Example:

```
E  → T E'
E' → + T E' | ε
T  → F T'
T' → * F T' | ε
F  → ( E ) | id
```

| | FIRST | FOLLOW |
|---|---|---|
| E | ( id | ) \$ |
| E' | + ε | ) \$ |
| T | ( id | + ) \$ |
| T' | * ε | + ) \$ |
| F | ( id | * + ) \$ |

## LL(1)

Table entry $M[A, a]$ gets $A \to \alpha$ for every $a \in \text{FIRST}(\alpha)$, and for every $a \in \text{FOLLOW}(A)$ if $\varepsilon \in \text{FIRST}(\alpha)$.

A grammar is LL(1) iff for every pair $A \to \alpha \mid \beta$:

1. $\text{FIRST}(\alpha) \cap \text{FIRST}(\beta) = \varnothing$
2. at most one of them derives $\varepsilon$
3. if $\beta \Rightarrow^* \varepsilon$, then $\text{FIRST}(\alpha) \cap \text{FOLLOW}(A) = \varnothing$

Left-recursive and ambiguous grammars are never LL(1).

## LR parsers

Bottom-up: shift tokens onto a stack and **reduce** a handle (the right side of a production) to its left side. The parser traces a rightmost derivation in reverse.

| Parser | Items | Reduce on | States |
|---|---|---|---|
| LR(0) | LR(0) | every terminal | LR(0) count |
| SLR(1) | LR(0) | FOLLOW of the LHS | LR(0) count |
| LALR(1) | LR(1) merged by core | the item's lookahead | LR(0) count |
| CLR(1) / LR(1) | LR(1) | the item's lookahead | most |

Power (grammars accepted):

$$
\text{LR(0)} \subset \text{SLR(1)} \subset \text{LALR(1)} \subset \text{CLR(1)}
$$

and $\text{LL(1)} \subset \text{LR(1)}$. LL(1) and LALR(1) are incomparable in general.

### Conflicts

- **Shift-reduce:** a state has a complete item $A \to \alpha\cdot$ and an item $B \to \beta \cdot a \gamma$, and the reduce lookahead includes $a$.
- **Reduce-reduce:** two complete items in one state with overlapping lookaheads.

Merging CLR states into LALR states can create reduce-reduce conflicts but **never** shift-reduce conflicts that weren't already in CLR.

### Counting LR(0) states

Build the canonical collection: start with the closure of $S' \to \cdot S$, then take GOTO on every symbol after a dot, and add new closures until nothing new appears. LALR and SLR use the same number of states as this LR(0) collection.

## Operator precedence and handles

- An **operator grammar** has no ε-productions and no two adjacent non-terminals on any right side.
- In a right-sentential form, the handle is the leftmost substring that matches a production's right side and whose reduction is a step of the rightmost derivation.

## Quick check

1. Remove left recursion from $S \to S a \mid b$.
2. Can an LALR(1) parser have a shift-reduce conflict that the CLR(1) parser for the same grammar doesn't have?
3. For the grammar above, FOLLOW(T')?

<details>
<summary>Answers</summary>

1. $S \to b S'$, $S' \to a S' \mid \varepsilon$.
2. No. Merging only joins lookaheads of items with the same core.
3. $\{+, ), \$\}$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [parsing](https://gateoverflow.in/tag/parsing). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Compiler Design page](https://gateoverflow.in/subject/compiler-design).
