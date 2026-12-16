---
title: Combinational Circuits
tags: important, pyq
time: 2 hrs
papers: CS
summary: Adders and carry look-ahead delays, multiplexers as function generators, decoders, encoders, comparators, and counting gate delays on the critical path.
---

# Combinational Circuits

Outputs depend only on the current inputs; there is no memory.

## Adders

**Half adder:** $S = A \oplus B$, $C = AB$.

**Full adder:**

$$
S = A \oplus B \oplus C_{in}, \qquad C_{out} = AB + C_{in}(A \oplus B)
$$

A full adder can be built from two half adders and an OR gate.

### Ripple-carry adder

$n$ full adders in a chain. Each carry waits for the previous one, so the delay grows linearly:

$$
T_{ripple} \approx n \times t_{carry}
$$

If a question gives gate delays, trace the carry path: in the usual full adder the carry passes through an AND and an OR per stage (2 gate delays per bit), after an initial XOR for $A \oplus B$ that happens in parallel for all bits.

### Carry look-ahead adder (CLA)

Define generate $G_i = A_i B_i$ and propagate $P_i = A_i \oplus B_i$. Then

$$
C_{i+1} = G_i + P_i C_i
$$

Expanding gives every carry as a two-level AND-OR expression of the $G$s, $P$s and $C_0$, so all carries are ready at the same time:

- 1 gate delay to form $G_i$, $P_i$
- 2 gate delays for the AND-OR carry logic
- 1 more XOR for the sum: $S_i = P_i \oplus C_i$

That is 4 gate delays regardless of $n$, at the cost of AND gates with up to $n + 1$ inputs.

## Multiplexers

A $2^n$-to-1 MUX has $n$ select lines. With select inputs $S_1 S_0$, a 4-to-1 MUX outputs

$$
Y = \bar S_1 \bar S_0 I_0 + \bar S_1 S_0 I_1 + S_1 \bar S_0 I_2 + S_1 S_0 I_3
$$

**Any function of $n$ variables** fits in a $2^{n-1}$-to-1 MUX: use $n - 1$ variables as selects and feed each data input with 0, 1, the last variable or its complement.

Building larger MUXes: a $2^k$-to-1 MUX from 2-to-1 MUXes needs $2^k - 1$ of them (a binary tree). A 16-to-1 from 4-to-1 MUXes needs $4 + 1 = 5$.

## Decoders and encoders

- **$n$-to-$2^n$ decoder:** exactly one output is 1, the one matching the input. Each output is a minterm, so a decoder plus an OR gate implements any SOP.
- Building a larger decoder: a 4-to-16 from 2-to-4 decoders with enable needs 4 + 1 = 5.
- **Encoder:** the reverse, $2^n$ inputs to $n$ outputs, assuming one input is active.
- **Priority encoder:** when several inputs are active, it encodes the highest-priority one.

## Comparators and code converters

- **1-bit comparator:** $A > B$ is $A \bar B$, $A < B$ is $\bar A B$, $A = B$ is $\overline{A \oplus B}$.
- **Binary to Gray:** $g_{n-1} = b_{n-1}$, $g_i = b_{i+1} \oplus b_i$.
- **Gray to binary:** $b_{n-1} = g_{n-1}$, $b_i = b_{i+1} \oplus g_i$.

Binary 1011 → Gray 1110.

## Hazards

A **static-1 hazard** is a brief 0 glitch on an output that should stay 1, when one input changes between two adjacent 1-cells that aren't in a common K-map group. Fix it by adding the consensus term that covers both cells.

## Quick check

1. How many 2-to-1 MUXes make a 32-to-1 MUX?
2. Gray code for binary 0110?
3. Each gate has delay 2 ns. Gate delays for a 4-bit CLA sum, using the counting above?

<details>
<summary>Answers</summary>

1. $32 - 1 = 31$.
2. 0101.
3. 4 gate delays, so 8 ns.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Digital Logic page](https://gateoverflow.in/subject/digital-logic). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
