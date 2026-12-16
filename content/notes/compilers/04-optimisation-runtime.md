---
title: Optimisation & Runtime Environments
tags: important, pyq
time: 2–3 hrs
papers: CS
summary: Basic blocks and leaders, control-flow graphs, the standard local and loop optimisations, liveness analysis, register allocation by graph colouring, and activation records.
---

# Optimisation & Runtime Environments

## Basic blocks

A **leader** is:

1. the first instruction,
2. any target of a jump,
3. any instruction right after a jump.

Each basic block runs from a leader up to (not including) the next leader. Control enters only at the top and leaves only at the bottom.

**Control-flow graph (CFG):** one node per block, and an edge where control can pass from the end of one block to the start of another.

Cyclomatic complexity of a CFG: $E - N + 2$ (for one connected component). Equivalently, the number of decision points plus 1.

## Common optimisations

| Optimisation | Example |
|---|---|
| Constant folding | `x = 2 * 3` → `x = 6` |
| Constant propagation | `x = 6; y = x + 1` → `y = 7` |
| Copy propagation | `y = x; z = y + 1` → `z = x + 1` |
| Common subexpression elimination | reuse `b * c` instead of recomputing it |
| Dead code elimination | remove assignments whose result is never used |
| Strength reduction | `x * 2` → `x + x` or `x << 1`; `i * 4` in a loop → add 4 each time |
| Loop-invariant code motion | move a computation that doesn't change inside the loop to before it |
| Loop unrolling | fewer iterations, more work per iteration, fewer branches |
| Peephole | look at a few instructions at a time: redundant loads/stores, jumps to jumps |

## Liveness

A variable is **live** at a point if its current value may be read later before being overwritten.

Backward data-flow equations for a block $B$:

$$
\text{IN}[B] = \text{USE}[B] \cup (\text{OUT}[B] - \text{DEF}[B])
$$

$$
\text{OUT}[B] = \bigcup_{S \in \text{succ}(B)} \text{IN}[S]
$$

$\text{USE}[B]$ = variables read in $B$ before any write in $B$. $\text{DEF}[B]$ = variables written in $B$ before any read.

**Reaching definitions** is the forward counterpart: $\text{OUT}[B] = \text{GEN}[B] \cup (\text{IN}[B] - \text{KILL}[B])$, with IN the union over predecessors.

## Register allocation

Build an **interference graph**: one node per variable, an edge between two variables that are live at the same time. Assigning registers is colouring the graph; the minimum number of registers without spilling is its chromatic number.

To find it in a straight-line code question, list the live set after each instruction. The largest live set is a lower bound, and for straight-line code it's usually the answer.

## Runtime environment

An **activation record** (stack frame) usually holds:

- actual parameters
- return value
- control link (the caller's frame)
- access link (the enclosing scope's frame, for nested procedures)
- saved machine state (return address, registers)
- local variables and temporaries

| Storage | What lives there | Allocated |
|---|---|---|
| Static | globals, `static` locals, code | at compile/load time |
| Stack | activation records | on each call |
| Heap | `malloc`/`new` data | on request, freed explicitly or by a garbage collector |

Recursion needs stack allocation: purely static allocation (old Fortran) can't support it, because each call needs its own copy of the locals.

## Quick check

1. Which instructions are leaders: `1: i = 0`, `2: if i > n goto 6`, `3: x = x + i`, `4: i = i + 1`, `5: goto 2`, `6: print x`?
2. Replacing `i * 8` inside a loop with a running sum that adds 8 each time is called what?
3. A CFG has 9 edges and 7 nodes. Cyclomatic complexity?

<details>
<summary>Answers</summary>

1. 1 (first), 2 (target of 5), 3 (after the jump at 2), 6 (target of 2, and after the jump at 5).
2. Strength reduction (with induction-variable elimination).
3. $9 - 7 + 2 = 4$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Compiler Design page](https://gateoverflow.in/subject/compiler-design). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
