---
title: Processes & Threads
tags: conceptual, important
time: 2–3 hrs
papers: CS
summary: Process states and PCB, context switches, fork() counting, system calls vs interrupts, user vs kernel threads.
---

# Processes & Threads

## Process states

```
new → ready ⇄ running → terminated
          ↖     ↓
           waiting (blocked)
```

- running → ready: preempted (timer interrupt)
- running → waiting: I/O request or wait on a semaphore
- waiting → ready: I/O done
- A process **never** goes waiting → running directly; it has to be scheduled first.

The **PCB** holds the PID, state, program counter, registers, scheduling info, memory-management info (page table pointer), open files and accounting info.

**Context switch:** save the current PCB, load the next. It's pure overhead. Switching between threads of the same process is cheaper because the address space (and TLB contents) stays the same.

## Schedulers

- **Long-term:** which jobs enter memory (controls degree of multiprogramming).
- **Short-term (CPU scheduler):** which ready process runs next. Runs very often.
- **Medium-term:** swapping processes out and back in.

## User mode, kernel mode, system calls

A system call switches to kernel mode via a trap (software interrupt). Things that **must** be privileged: setting the timer, disabling interrupts, modifying page tables, I/O instructions. Reading the clock or doing arithmetic don't need it.

## fork()

`fork()` returns 0 in the child and the child's PID in the parent. The child gets a copy of the parent's address space (copy-on-write in practice).

```c
for (int i = 0; i < n; i++)
    fork();
```

creates $2^n$ processes in total, i.e. $2^n - 1$ **new** child processes. GATE asks which of the two you mean, so read carefully.

```c
if (fork() && fork())
    fork();
```

Work these out with a tree: the first `fork()` returns non-zero only in the parent, and `&&` short-circuits in the child. Total processes here: 4.

`printf` without `\n` before a `fork()` can print twice because the stdout buffer gets copied — a favourite trick question.

**Zombie:** finished but the parent hasn't called `wait()`. **Orphan:** parent died first; adopted by init.

## Threads

Threads of one process share code, data, heap and open files. Each has its own stack, registers and program counter.

| | User-level threads | Kernel-level threads |
|---|---|---|
| Managed by | library in user space | the OS |
| Switch cost | very low (no kernel entry) | higher |
| One thread blocks on I/O | whole process blocks | others keep running |
| Use multiple cores | no (many-to-one) | yes |

Mapping models: many-to-one, one-to-one (Linux, Windows), many-to-many.

## IPC

Shared memory (fast, needs synchronization) or message passing (simpler, kernel copies data). Pipes are unidirectional; a pipe needs a common ancestor, a named pipe (FIFO) doesn't.

## Quick check

1. How many times is "hi" printed? `fork(); fork(); printf("hi\n");`
2. Which state transition is impossible: ready → running, waiting → ready, waiting → running, running → waiting?
3. Which is shared between threads of the same process: stack, registers, heap?

<details>
<summary>Answers</summary>

1. 4.
2. waiting → running.
3. Heap.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Operating System page](https://gateoverflow.in/subject/operating-system). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
