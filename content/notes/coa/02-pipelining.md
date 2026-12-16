---
title: Pipelining
tags: important, pyq, formula
time: 3 hrs
papers: CS
summary: Pipeline timing, speedup, structural/data/control hazards, forwarding, stalls from branches and loads, and CPI with stalls.
---

# Pipelining

## Timing

A $k$-stage pipeline processing $n$ instructions with cycle time $t_p$:

$$
T_{pipe} = (k + n - 1)\, t_p
$$

The first instruction takes $k$ cycles; each later one finishes one cycle after the previous.

**Cycle time** is set by the slowest stage plus the latch (buffer) delay:

$$
t_p = \max_i(\text{stage}_i) + t_{latch}
$$

Non-pipelined time for the same work: $T_{np} = n \cdot t_n$, where $t_n$ is the sum of all stage delays (no latches).

$$
\text{Speedup} = \frac{n\, t_n}{(k + n - 1)\, t_p}
$$

For large $n$ with equal stages and no latch delay, speedup tends to $k$.

Throughput is $n / T_{pipe}$; for large $n$ it is one instruction per $t_p$.

> [!TIP]
> Read whether the question wants time for **$n$ instructions** (use $k + n - 1$) or the **steady-state** rate (one per cycle). They give different numbers for small $n$.

## Hazards

### Structural

Two instructions need the same hardware in the same cycle, e.g. one memory port for both instruction fetch and data access. Fixed by duplicating the resource (separate I-cache and D-cache) or by stalling.

### Data

| Type | Meaning | Problem in a simple in-order pipeline? |
|---|---|---|
| RAW (true) | read after write | yes |
| WAR (anti) | write after read | only with out-of-order execution |
| WAW (output) | write after write | only with out-of-order execution |

**Forwarding (bypassing)** sends a result from the EX/MEM or MEM/WB latch straight to the ALU input, so most RAW hazards cost 0 stalls.

The one forwarding can't fully fix in the classic 5-stage pipeline (IF ID EX MEM WB) is **load-use**: a load produces its value at the end of MEM, and the next instruction needs it at the start of EX. That costs **1 stall** even with forwarding.

Without forwarding, and with the register file written in the first half of a cycle and read in the second half, a dependent instruction right after the producer waits **2 cycles**.

### Control

A branch isn't resolved until some stage $s$. Instructions fetched after it in the meantime are wrong if the branch is taken.

- Branch penalty = number of stages before resolution, e.g. resolved in EX (stage 3) → 2 wasted cycles if you always stall.
- Fixes: resolve earlier (in ID), predict not-taken, branch prediction, delayed branch (fill the slot with a useful instruction).

## CPI with stalls

$$
\text{CPI}_{avg} = 1 + \text{stall cycles per instruction}
$$

$$
\text{stalls per instr.} = \sum (\text{fraction of instr. of that type}) \times (\text{probability it stalls}) \times (\text{penalty})
$$

Speedup over the non-pipelined machine with the same cycle time:

$$
\text{Speedup} = \frac{k}{1 + \text{stalls per instr.}}
$$

Example: 5 stages, 20% branches, 2-cycle penalty on each branch: $\text{CPI} = 1 + 0.2 \times 2 = 1.4$.

## Unequal stages, worked

Stages 150, 120, 160, 140 ps, latch 10 ps, 1000 instructions.

- $t_p = 160 + 10 = 170$ ps
- Pipelined: $(4 + 1000 - 1) \times 170 = 170{,}510$ ps
- Non-pipelined: $1000 \times (150 + 120 + 160 + 140) = 570{,}000$ ps
- Speedup $\approx 3.34$

## Quick check

1. 6-stage pipeline, cycle 2 ns, 100 instructions, no stalls. Total time?
2. Load-use hazard in a 5-stage pipeline with full forwarding: how many stalls?
3. 30% of instructions are branches, 40% of those are taken, taken-branch penalty 3 cycles. CPI?

<details>
<summary>Answers</summary>

1. $(6 + 99) \times 2 = 210$ ns.
2. 1.
3. $1 + 0.3 \times 0.4 \times 3 = 1.36$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [pipelining](https://gateoverflow.in/tag/pipelining). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [CO & Architecture page](https://gateoverflow.in/subject/co-and-architecture).
