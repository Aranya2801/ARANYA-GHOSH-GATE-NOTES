---
title: CPU Scheduling
tags: formula, pyq, important
time: 2–3 hrs
papers: CS
summary: FCFS, SJF, SRTF, priority, round robin and multilevel queues, with a worked Gantt-chart example and the usual traps.
---

# CPU Scheduling

Every year there's at least one scheduling numerical. Draw the Gantt chart, always. Mental simulation is where mistakes happen.

## Definitions

- **Turnaround time** = completion − arrival
- **Waiting time** = turnaround − burst
- **Response time** = first time on CPU − arrival
- Throughput = processes completed per unit time

## Algorithms

| Algorithm | Preemptive | Notes |
|---|---|---|
| FCFS | no | convoy effect: short jobs wait behind a long one |
| SJF | no | optimal average waiting time among non-preemptive schedulers (all jobs present) |
| SRTF | yes | optimal average waiting time overall; starvation possible |
| Priority | either | starvation → fix with aging |
| Round robin | yes | good response time; behaves like FCFS when the quantum is huge |
| Multilevel feedback queue | yes | approximates SJF without knowing burst lengths |

SJF/SRTF need burst times in advance. In practice they're predicted with exponential averaging:

$$
\tau_{n+1} = \alpha\, t_n + (1 - \alpha)\, \tau_n
$$

## Worked example (SRTF)

| Process | Arrival | Burst |
|---|---|---|
| P1 | 0 | 8 |
| P2 | 1 | 4 |
| P3 | 2 | 9 |
| P4 | 3 | 5 |

At $t = 1$, P2 (4) beats P1's remaining 7, so P1 is preempted.

```
| P1 | P2   | P4    | P1      | P3        |
0    1      5       10        17          26
```

| Process | Completion | TAT | WT |
|---|---|---|---|
| P1 | 17 | 17 | 9 |
| P2 | 5 | 4 | 0 |
| P3 | 26 | 24 | 15 |
| P4 | 10 | 7 | 2 |

Average waiting time $= 26 / 4 = 6.5$.

## Round robin details

When a process's quantum expires at the same instant a new process arrives, the convention (and what GATE answer keys use) is: **the newly arrived process enters the ready queue first**, then the preempted one. If a question specifies otherwise, follow it.

Example: P1, P2, P3 all arrive at 0 with bursts 6, 4, 2, quantum 2.

```
| P1 | P2 | P3 | P1 | P2 | P1 |
0    2    4    6    8    10   12
```

Completions: P3 at 6, P2 at 10, P1 at 12. Waiting times: P1 $12 - 6 = 6$, P2 $10 - 4 = 6$, P3 $6 - 2 = 4$. Average $16/3 \approx 5.33$.

- Quantum too small → too many context switches.
- With $n$ processes and quantum $q$, each process waits at most $(n-1)q$ before getting the CPU again (ignoring switch overhead).

## Context switch overhead

If each switch costs $s$ and you're asked for CPU efficiency: useful time / (useful + switching). For RR with quantum $q$ and all bursts longer than $q$, efficiency $= q/(q + s)$.

## Quick check

1. Three processes arrive at 0 with bursts 10, 1, 2. Average waiting time under SJF? Under FCFS (in the given order)?
2. Which algorithm can't cause starvation: SRTF, priority, round robin?

<details>
<summary>Answers</summary>

1. SJF order 1, 2, 10: waits 0, 1, 3 → $4/3$. FCFS: waits 0, 10, 11 → $7$.
2. Round robin.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Operating System page](https://gateoverflow.in/subject/operating-system). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
