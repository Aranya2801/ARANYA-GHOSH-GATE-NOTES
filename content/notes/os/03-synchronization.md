---
title: Synchronization
tags: important, pyq
time: 3 hrs
papers: CS
summary: Critical-section requirements, Peterson's solution, test-and-set, semaphores, monitors and the classic problems (producer–consumer, readers–writers, dining philosophers).
---

# Synchronization

## The critical-section problem

A solution must satisfy:

1. **Mutual exclusion** — at most one process in the critical section.
2. **Progress** — if nobody's inside, a process that wants in can't be postponed forever by processes not trying to enter.
3. **Bounded waiting** — there's a limit on how many times others can enter ahead of a waiting process.

Most GATE questions give you some code and ask which of these it violates. Check mutual exclusion by trying to interleave two processes into the critical section at once; check progress by asking "what if the other process never wants to enter?".

## Strict alternation (fails progress)

```c
// process i, other is j
while (turn != i);
/* critical section */
turn = j;
```

Mutual exclusion holds, but if $j$ never wants in, $i$ can't enter twice in a row.

## Peterson's solution (two processes)

```c
flag[i] = true;
turn = j;
while (flag[j] && turn == j);
/* critical section */
flag[i] = false;
```

Satisfies all three requirements. Swap the order of the first two lines and mutual exclusion breaks. (On modern hardware it needs memory barriers, but for GATE it's correct.)

## Hardware support

`TestAndSet` atomically returns the old value and sets it to true:

```c
while (TestAndSet(&lock));   // spin
/* critical section */
lock = false;
```

Mutual exclusion and progress, but **not** bounded waiting (an unlucky process can lose every race). Compare-and-swap is the same story.

## Semaphores

Integer with atomic `wait` (P, down) and `signal` (V, up).

- `wait`: decrement; if the value becomes negative, block.
- `signal`: increment; if processes are blocked, wake one.

With a counting semaphore, a negative value $-k$ means $k$ processes are blocked.

Typical numerical: "semaphore starts at 7, then 20 P operations and 15 V operations happen. Final value?" → $7 - 20 + 15 = 2$.

A binary semaphore initialized to 1 works as a mutex. Initialized to 0, it's a signalling mechanism (enforces ordering: "B runs after A").

**Deadlock with semaphores:** P0 does `wait(S); wait(Q)`, P1 does `wait(Q); wait(S)`. Interleave the first waits and both block forever.

## Producer–consumer (bounded buffer of size n)

```c
semaphore mutex = 1, empty = n, full = 0;

producer:                consumer:
  wait(empty);             wait(full);
  wait(mutex);             wait(mutex);
  /* add item */           /* remove item */
  signal(mutex);           signal(mutex);
  signal(full);            signal(empty);
```

> [!WARNING]
> Swapping `wait(empty)` and `wait(mutex)` in the producer causes deadlock: the producer holds the mutex while waiting for a free slot, and the consumer can't get the mutex to make one. Swapping the two `signal`s is harmless.

## Readers–writers

Multiple readers can read together; writers need exclusive access. The first-readers-writers solution (readers' preference) can starve writers:

```c
semaphore rw = 1, mutex = 1; int readcount = 0;

reader:
  wait(mutex);
  if (++readcount == 1) wait(rw);   // first reader locks out writers
  signal(mutex);
  /* read */
  wait(mutex);
  if (--readcount == 0) signal(rw); // last reader lets writers in
  signal(mutex);
```

## Dining philosophers

Five philosophers, five forks. Everyone picking up the left fork first can deadlock. Fixes: allow at most 4 to sit; make one philosopher pick right-first; pick up both forks only if both are free (inside a monitor).

## Monitors

A monitor allows one active process at a time. Condition variables have `wait` and `signal`; unlike semaphores, a `signal` with nobody waiting is **lost** (no counter).

## Quick check

1. Counting semaphore $S = 10$. Six P and four V operations, then two more P. Final value?
2. Does test-and-set guarantee bounded waiting?
3. In producer–consumer, a process is blocked inside `wait(full)`. What does that tell you about the buffer?

<details>
<summary>Answers</summary>

1. $10 - 6 + 4 - 2 = 6$.
2. No.
3. It's empty — `full` counts filled slots.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Operating System page](https://gateoverflow.in/subject/operating-system). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
