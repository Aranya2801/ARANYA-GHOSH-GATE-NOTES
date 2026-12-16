---
title: Transactions & Serializability
tags: important, pyq
time: 2–3 hrs
papers: CS, DA
summary: ACID, conflict and view serializability with precedence graphs, recoverable/cascadeless/strict schedules, and log-based recovery.
---

# Transactions & Serializability

## ACID

- **Atomicity** — all or nothing. Handled by the recovery manager (undo log).
- **Consistency** — a transaction takes the DB from one valid state to another. Mostly the programmer's job.
- **Isolation** — concurrent execution looks like some serial order. Handled by concurrency control.
- **Durability** — committed changes survive crashes (redo log, write-ahead logging).

## Conflicts

Two operations **conflict** if they're from different transactions, touch the same item, and at least one is a write: R-W, W-R, W-W. Two reads never conflict.

## Conflict serializability

A schedule is conflict serializable iff its **precedence graph** is acyclic. Draw an edge $T_i \to T_j$ whenever an operation of $T_i$ conflicts with and comes before an operation of $T_j$.

Example: `r1(A) w2(A) r2(B) w1(B)`

- `r1(A)` before `w2(A)` → $T_1 \to T_2$
- `r2(B)` before `w1(B)` → $T_2 \to T_1$

Cycle, so not conflict serializable.

If acyclic, any topological order of the graph is an equivalent serial schedule. "How many conflict-equivalent serial schedules" = number of topological orders.

## View serializability

Two schedules are view equivalent if they have the same initial reads, the same reads-from relationships, and the same final writes.

- Every conflict-serializable schedule is view serializable.
- A view-serializable schedule that isn't conflict serializable must contain a **blind write** (a write without a preceding read of that item by the same transaction).
- Testing view serializability is NP-complete.

Example: `r1(A) w2(A) w1(A) w3(A)` — the precedence graph has a cycle between $T_1$ and $T_2$, but it's view equivalent to $T_1 T_2 T_3$ (same initial read by $T_1$, final write by $T_3$). The blind writes make this possible.

## Recoverability

| Property | Rule |
|---|---|
| Recoverable | if $T_j$ reads from $T_i$, then $T_i$ commits before $T_j$ commits |
| Cascadeless (ACA) | transactions only read **committed** data |
| Strict | no read **or write** of an item until the last writer of it commits/aborts |

Strict ⊂ cascadeless ⊂ recoverable. Serializability and recoverability are independent properties — a schedule can be serializable and unrecoverable.

Example: `w1(A) r2(A) c2 c1` is **not** recoverable: $T_2$ committed after reading $T_1$'s uncommitted write; if $T_1$ aborts, $T_2$ can't be undone.

## Log-based recovery

- **Write-ahead logging:** the log record must hit stable storage before the data page.
- **Deferred update:** writes applied only after commit → only redo needed.
- **Immediate update:** writes may reach disk before commit → undo and redo.
- After a crash with a checkpoint: transactions that committed after the checkpoint → **redo**; transactions active at the crash (no commit record) → **undo**. Undo runs backwards through the log, redo forwards.

## Quick check

1. `r1(X) r2(X) w1(X) w2(X)` — conflict serializable?
2. `r1(A) w1(A) r2(A) c1 c2` — recoverable? cascadeless?
3. Number of serial schedules for 3 transactions?

<details>
<summary>Answers</summary>

1. No. `r1(X)` before `w2(X)` gives $T_1 \to T_2$; `r2(X)` before `w1(X)` gives $T_2 \to T_1$.
2. Recoverable (T1 commits before T2), but not cascadeless (T2 read uncommitted data).
3. $3! = 6$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Databases page](https://gateoverflow.in/subject/databases). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
