---
title: Syntax-Directed Translation & Intermediate Code
tags: important, pyq
time: 2–3 hrs
papers: CS
summary: Synthesized and inherited attributes, S- and L-attributed definitions, evaluating an SDT on a parse tree, three-address code, quadruples and triples, DAGs, and SSA.
---

# Syntax-Directed Translation & Intermediate Code

## Attributes

- **Synthesized:** computed from the children (flows up). $E.val = E_1.val + T.val$.
- **Inherited:** computed from the parent or left siblings (flows down or sideways). Typical use: passing a declared type to a list of identifiers.

| Definition | Allowed attributes | Evaluation |
|---|---|---|
| S-attributed | synthesized only | bottom-up, fits LR parsing |
| L-attributed | synthesized, plus inherited that depend only on the parent and **left** siblings | one left-to-right depth-first pass, fits LL parsing |

Every S-attributed definition is L-attributed.

## Evaluating an SDT

GATE gives a grammar with actions such as `{ print("1"); }` embedded in the productions and asks what a given input prints.

1. Build the parse tree for the input.
2. Treat each action as a leaf at its position in the production.
3. Walk the tree depth-first, left to right, and run each action when you reach it.

Example:

```
E → E * T   { print("*") }
E → T
T → T + F   { print("+") }
T → F
F → num     { print(num.val) }
```

Here `+` binds tighter than `*` (it is lower in the grammar). For `2 * 3 + 4` the tree is $2 * (3 + 4)$, and the actions print `2 3 4 + *`, the postfix form.

If the actions compute values instead, e.g. `E.val = E1.val * T.val`, the same tree gives $2 \times 7 = 14$.

## Three-address code

At most one operator on the right of each instruction:

```
x = y op z      x = op y      x = y
goto L          if x relop y goto L
param x         call p, n     return y
x = y[i]        x[i] = y      x = &y     x = *y
```

`a = b * -c + b * -c` becomes

```
t1 = -c
t2 = b * t1
t3 = -c
t4 = b * t3
t5 = t2 + t4
a  = t5
```

### Representations

| Form | Fields | Note |
|---|---|---|
| Quadruples | op, arg1, arg2, result | results named by temporaries; easy to move code |
| Triples | op, arg1, arg2 | results referred to by instruction number; moving code breaks references |
| Indirect triples | a list of pointers to triples | reordering means reordering the pointer list |

### DAG for a basic block

Shares common subexpressions. For the code above, `-c` and `b * -c` each appear once:

```
t1 = -c
t2 = b * t1
a  = t2 + t2
```

Counting DAG nodes: one node per distinct leaf (variable or constant at the start of the block) and one per distinct operation.

## Static single assignment (SSA)

Every variable is assigned exactly once. A reassigned variable gets a new version (`x1`, `x2`, …). Where control-flow paths join, a $\phi$ function picks the version from the path taken: `x3 = φ(x1, x2)`.

Questions ask for the minimum number of variables or temporaries after converting a block to SSA. Count one new name per assignment.

## Quick check

1. Is an SDT that uses only synthesized attributes L-attributed?
2. Postfix translation of `a + b * c` with the usual precedence?
3. Which representation makes it hardest to move instructions around: quadruples or triples?

<details>
<summary>Answers</summary>

1. Yes. S-attributed definitions are a special case.
2. `a b c * +`.
3. Triples, because other instructions refer to results by position.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Compiler Design page](https://gateoverflow.in/subject/compiler-design). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
