---
title: Concurrency Control
tags: conceptual, pyq
time: 2 hrs
papers: CS, DA
summary: Shared/exclusive locks, 2PL and its variants, deadlock handling (wait-die, wound-wait), timestamp ordering, Thomas write rule and isolation levels.
---

# Concurrency Control

## Locks

| | S held | X held |
|---|---|---|
| request S | ✓ | ✗ |
| request X | ✗ | ✗ |

## Two-phase locking

- **Growing phase:** acquire locks, never release. **Shrinking phase:** release, never acquire.
- Guarantees **conflict serializability** (serialization order = order of lock points).
- Does **not** prevent deadlock, and basic 2PL does not prevent cascading aborts.

| Variant | Extra rule | Gives |
|---|---|---|
| Basic 2PL | — | conflict serializable |
| Strict 2PL | hold all **X** locks until commit/abort | + strict (so cascadeless, recoverable) |
| Rigorous 2PL | hold **all** locks until commit/abort | + serial order = commit order |
| Conservative 2PL | acquire every lock before starting | + deadlock-free |

Not every conflict-serializable schedule can be produced by 2PL.

## Deadlock prevention with timestamps

Older transaction = smaller timestamp. When $T_i$ requests a lock held by $T_j$:

| Scheme | $T_i$ older | $T_i$ younger |
|---|---|---|
| **Wait–die** (non-preemptive) | $T_i$ waits | $T_i$ dies (aborts) |
| **Wound–wait** (preemptive) | $T_i$ wounds $T_j$ (aborts it) | $T_i$ waits |

Memory aid: in both schemes, **older transactions never get killed** by younger ones' requests, and a restarted transaction keeps its original timestamp, so no starvation.

## Timestamp ordering protocol

Each item keeps `RTS(X)` and `WTS(X)`. For transaction $T$ with timestamp $TS$:

- `read(X)`: if $TS < WTS(X)$, abort $T$ (it would read a value from its future). Else read, $RTS = \max(RTS, TS)$.
- `write(X)`: if $TS < RTS(X)$, abort. If $TS < WTS(X)$, abort — **or**, under the **Thomas write rule**, just ignore the write (it's obsolete). Else write, $WTS = TS$.

- Basic TO guarantees conflict serializability and is deadlock-free (nobody waits), but can starve and isn't recoverable on its own.
- With the Thomas write rule, schedules are view serializable but not necessarily conflict serializable.

## MVCC

Keep multiple versions; readers get a consistent snapshot and never block writers. Used by PostgreSQL, Oracle, etc.

## Isolation levels and anomalies

| Level | Dirty read | Non-repeatable read | Phantom |
|---|---|---|---|
| Read uncommitted | possible | possible | possible |
| Read committed | – | possible | possible |
| Repeatable read | – | – | possible |
| Serializable | – | – | – |

## Quick check

1. Under wait–die, T5 (timestamp 5) requests a lock held by T10. What happens?
2. Does strict 2PL prevent deadlocks?
3. `RTS(X) = 10`, `WTS(X) = 5`. Transaction with timestamp 8 writes $X$. Result under basic TO?

<details>
<summary>Answers</summary>

1. T5 is older, so it waits.
2. No.
3. $8 < RTS = 10$ → abort.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Databases page](https://gateoverflow.in/subject/databases). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
