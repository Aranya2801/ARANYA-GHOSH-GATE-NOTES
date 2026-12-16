---
title: Number Representation & Arithmetic
tags: important, pyq, formula
time: 2 hrs
papers: CS
summary: Signed representations and their ranges, overflow, IEEE 754 single and double precision, special values, and Booth's multiplication.
---

# Number Representation & Arithmetic

## Signed integers in $n$ bits

| Representation | Range | Zeros |
|---|---|---|
| Sign-magnitude | $-(2^{n-1}-1)$ to $2^{n-1}-1$ | two (+0, −0) |
| 1's complement | $-(2^{n-1}-1)$ to $2^{n-1}-1$ | two |
| 2's complement | $-2^{n-1}$ to $2^{n-1}-1$ | one |

Negating in 2's complement: invert all bits and add 1. Shortcut: copy bits from the right up to and including the first 1, then invert the rest.

**Sign extension:** copy the sign bit to the left. `1010` (−6 in 4 bits) becomes `1111 1010` in 8 bits.

### Overflow in 2's complement addition

Overflow happens only when both operands have the same sign and the result has the other sign. Equivalently, the carry into the sign bit differs from the carry out of it:

$$
V = c_{n-1} \oplus c_n
$$

Adding numbers of opposite sign never overflows.

## IEEE 754

| | Sign | Exponent | Mantissa (fraction) | Bias |
|---|---|---|---|---|
| Single (32-bit) | 1 | 8 | 23 | 127 |
| Double (64-bit) | 1 | 11 | 52 | 1023 |

Normalised value:

$$
(-1)^s \times 1.f \times 2^{e - \text{bias}}
$$

Special patterns (single precision):

| Exponent field | Fraction | Meaning |
|---|---|---|
| 0 | 0 | ±0 |
| 0 | ≠ 0 | denormal: $(-1)^s \times 0.f \times 2^{-126}$ |
| 1–254 | any | normalised |
| 255 | 0 | ±∞ |
| 255 | ≠ 0 | NaN |

Useful single-precision limits:

- Smallest positive normalised: $2^{-126}$
- Largest finite: $(2 - 2^{-23}) \times 2^{127}$
- Smallest positive denormal: $2^{-149}$

### Converting a decimal to single precision

$-6.25$:

1. Binary: $6.25 = 110.01_2 = 1.1001 \times 2^2$.
2. Sign 1, exponent $2 + 127 = 129 = 1000\,0001_2$, fraction $1001\,0000\ldots$
3. Bits: `1 10000001 10010000000000000000000` = 0xC0C80000.

## Booth's algorithm

Multiplies 2's complement numbers. Scan the multiplier from right to left with an extra bit $Q_{-1} = 0$:

| $Q_0 Q_{-1}$ | Action |
|---|---|
| 0 0 | shift |
| 1 1 | shift |
| 1 0 | subtract multiplicand, then shift |
| 0 1 | add multiplicand, then shift |

Shifts are arithmetic right shifts of the combined (A, Q, $Q_{-1}$) register.

**Recoding view:** Booth recodes each multiplier bit $q_i$ as $q_{i-1} - q_i$, giving digits from {−1, 0, +1}. The number of additions plus subtractions equals the number of 01 and 10 transitions when the multiplier is read with an appended 0 on the right. Alternating bit patterns (0101…) are the worst case; long runs of 1s are the best.

Example: multiplier `0111 0110` with a 0 appended: `0111 0110 0`. Reading pairs from the right: 00, 10, 11, 01, 10, 11, 11, 01. That is 2 subtractions (10) and 2 additions (01): 4 operations.

## Quick check

1. Range of 8-bit 2's complement?
2. 0x41200000 as an IEEE single-precision float?
3. Adding 0111 and 0001 in 4-bit 2's complement: overflow?

<details>
<summary>Answers</summary>

1. −128 to 127.
2. Sign 0, exponent $0x82 = 130$, so $2^3$; fraction $.01_2 = 0.25$: $1.25 \times 8 = 10.0$.
3. Yes: 7 + 1 = 8 doesn't fit, result `1000` = −8.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [CO & Architecture page](https://gateoverflow.in/subject/co-and-architecture). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
