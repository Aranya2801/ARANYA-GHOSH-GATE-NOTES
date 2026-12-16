---
title: Sequential Circuits
tags: important, pyq, formula
time: 3 hrs
papers: CS
summary: Latches and flip-flops with characteristic equations and excitation tables, converting between flip-flops, ripple and synchronous counters, ring and Johnson counters, and counting states.
---

# Sequential Circuits

Outputs depend on the inputs **and** the stored state.

## Latches vs flip-flops

- A **latch** is level-triggered: it follows its input while enabled.
- A **flip-flop** is edge-triggered: it samples only on the clock edge.

SR latch from NOR gates: S = R = 1 is the forbidden input (both outputs go to 0, then the next state is unpredictable when both return to 0). For the NAND version, S̄ = R̄ = 0 is forbidden.

## Characteristic equations

| Flip-flop | $Q_{next}$ |
|---|---|
| SR | $S + \bar R Q$ (with $SR = 0$) |
| D | $D$ |
| JK | $J \bar Q + \bar K Q$ |
| T | $T \oplus Q$ |

JK with J = K = 1 toggles. T is a JK with J and K tied together.

## Excitation tables

What input is needed to go from $Q$ to $Q_{next}$:

| $Q \to Q_{next}$ | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

**Converting flip-flops:** write the excitation of the flip-flop you have against the inputs of the one you want, then simplify. Two you'll see often: a JK from a D uses $D = J \bar Q + \bar K Q$, and a T from a D uses $D = T \oplus Q$.

## Counters

### Ripple (asynchronous)

Each flip-flop is clocked by the previous one's output. $n$ flip-flops count $2^n$ states (mod $2^n$). Delay before the output settles is $n \times t_{pd}$, so the maximum clock frequency is

$$
f_{max} = \frac{1}{n\, t_{pd}}
$$

### Synchronous

All flip-flops share the clock. The settling time is one flip-flop delay plus the gate logic, independent of $n$:

$$
f_{max} = \frac{1}{t_{pd} + t_{gate}}
$$

### Mod-$N$ counters

A mod-$N$ counter needs $\lceil \log_2 N \rceil$ flip-flops. For a ripple counter that resets early, detect state $N$ and clear all flip-flops (state $N$ appears briefly as a glitch).

### Ring and Johnson counters

| Counter | Flip-flops | States |
|---|---|---|
| Ring (one 1 circulating) | $n$ | $n$ |
| Johnson (twisted ring, $\bar Q$ fed back) | $n$ | $2n$ |
| Binary | $n$ | $2^n$ |

A 4-bit Johnson counter starting at 0000 goes 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000: 8 states. The other $2^n - 2n$ states are unused, and a Johnson counter that lands in one by accident stays in a separate cycle unless the design corrects it.

## Tracing a counter

GATE often gives a circuit with D or JK flip-flops and asks for the sequence or the number of distinct states.

1. Write each flip-flop's input as a function of the current outputs.
2. Start from the given initial state and apply the equations to get the next state.
3. Repeat until a state repeats. The cycle length is the answer.

Example: 3 D flip-flops with $D_2 = Q_1$, $D_1 = Q_0$, $D_0 = \overline{Q_2}$ (a 3-bit Johnson counter). From 000: 001, 011, 111, 110, 100, 000. Six states.

## Registers

- **Shift register:** $n$ flip-flops chained; one bit moves per clock. Loading $n$ bits serially takes $n$ clocks.
- SISO, SIPO, PISO, PIPO describe serial or parallel in and out.

## Quick check

1. JK flip-flop with J = 1, K = 0 and Q = 0. Next Q?
2. How many states does a 5-flip-flop Johnson counter cycle through?
3. Ripple counter with 4 flip-flops, each with 10 ns delay. Max clock frequency?

<details>
<summary>Answers</summary>

1. 1 (set).
2. $2 \times 5 = 10$.
3. $1 / 40\ \text{ns} = 25$ MHz.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Digital Logic page](https://gateoverflow.in/subject/digital-logic). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
