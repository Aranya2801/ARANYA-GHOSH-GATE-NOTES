---
title: Deadlocks
tags: important, pyq
time: 2 hrs
papers: CS
summary: The four Coffman conditions, resource allocation graphs, prevention vs avoidance vs detection, Banker's algorithm worked end to end, and the minimum-resources formula.
---

# Deadlocks

## Necessary conditions (Coffman)

All four must hold simultaneously:

1. **Mutual exclusion** — resources are non-shareable.
2. **Hold and wait** — a process holds some resources while waiting for others.
3. **No preemption** — resources can't be taken away.
4. **Circular wait** — a cycle of processes, each waiting on the next.

They're necessary, not sufficient (except in the single-instance case below).

## Resource allocation graph

- Single instance per resource type: cycle ⇔ deadlock.
- Multiple instances: cycle is necessary but not sufficient. You have to actually check whether some process can finish and release resources.

## Handling strategies

| Strategy | How |
|---|---|
| Prevention | break one condition: request everything up front (hold & wait), allow preemption, or impose a **global ordering** on resources (circular wait — the practical one) |
| Avoidance | only grant requests that keep the system in a **safe state** (Banker's) |
| Detection + recovery | let it happen, detect cycles / run the detection algorithm, kill or preempt |
| Ignore | the ostrich approach — what most general-purpose OSes actually do |

Unsafe ≠ deadlocked. Unsafe means a deadlock *could* happen; safe means it can't.

## Banker's algorithm

Data: `Available`, `Max`, `Allocation`, and `Need = Max − Allocation`.

**Safety check:** `Work = Available`. Repeatedly find a process with `Need ≤ Work`; pretend it finishes: `Work += Allocation`. If everyone finishes, the state is safe and the order you found is a safe sequence.

**Request:** if `Request ≤ Need` and `Request ≤ Available`, tentatively grant it and run the safety check. Roll back if unsafe.

### Worked example

Total resources (A, B, C) = (10, 5, 7).

| | Allocation | Max | Need |
|---|---|---|---|
| P0 | 0 1 0 | 7 5 3 | 7 4 3 |
| P1 | 2 0 0 | 3 2 2 | 1 2 2 |
| P2 | 3 0 2 | 9 0 2 | 6 0 0 |
| P3 | 2 1 1 | 2 2 2 | 0 1 1 |
| P4 | 0 0 2 | 4 3 3 | 4 3 1 |

Allocated sum = (7, 2, 5), so Available = (3, 3, 2).

- P1: need (1,2,2) ≤ (3,3,2) ✓ → Work = (5,3,2)
- P3: (0,1,1) ≤ (5,3,2) ✓ → (7,4,3)
- P4: (4,3,1) ✓ → (7,4,5)
- P0: (7,4,3) ✓ → (7,5,5)
- P2: (6,0,0) ✓ → (10,5,7)

Safe sequence: ⟨P1, P3, P4, P0, P2⟩. (Not unique.)

Complexity: $O(m n^2)$ for $n$ processes and $m$ resource types.

> [!NOTE]
> You can't decide safety without the Max (or Need) matrix. If a question gives only Allocation and Available, it's asking about the current request graph, not Banker's.

## Minimum resources to guarantee no deadlock

$n$ processes each need at most $k$ instances of a single resource type. Deadlock is impossible iff total instances

$$
R \ge n(k - 1) + 1.
$$

Reasoning: worst case, everyone holds $k - 1$ and waits; one more instance lets someone finish. More generally with maxima $k_i$: $R \ge \sum (k_i - 1) + 1$.

Flip side: "3 processes, each needs 2 units. Max units for which deadlock is *possible*?" → $3(2-1) = 3$.

## Quick check

1. 4 processes each need up to 3 tape drives. Minimum drives that guarantee no deadlock?
2. A single-instance RAG has a cycle. Deadlock?
3. Which prevention method is most practical?

<details>
<summary>Answers</summary>

1. $4 \times 2 + 1 = 9$.
2. Yes.
3. Ordering resources to prevent circular wait.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Operating System page](https://gateoverflow.in/subject/operating-system). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
