---
title: Number systems short notes (handwritten, digital copy)
subject: Digital logic / computer organisation
papers: [CS]
author: Anjali Chauhan (GATE CS AIR 13), shared with permission
pages: 6
transcribed: 2026-12-16
---

# Number systems short notes

> Handwritten by **Anjali Chauhan** (GATE CS AIR 13) and shared here with her permission. Her free resources: [YouTube](https://www.youtube.com/@anjc24) · [LinkedIn](https://www.linkedin.com/in/anjali-chauhan24/) · [GATE CSE free resources sheet](https://docs.google.com/spreadsheets/d/1As59CVH3AVzfKhK0t_Aw3rmF6RY9i2E-e0q2r349LwA/edit). Typed up by Aranya Ghosh.

Typed copy of Anjali's 6-page handwritten notebook on number systems, codes, floating point and Booth's algorithm. The scanned pages are in [`pages/`](pages/). Maths is copied as written; where the notebook has a slip, the line stays and a "Transcriber's note" follows it. There is also a typeset [PDF](number-systems-short-notes.pdf) and a [Word copy](number-systems-short-notes.docx) of this page.

## Number system

*(page 1)*

A number system mainly deals with how we represent a number.

- A number system with base $B$ has $B$ different digits, from 0 to $(B-1)$.
- If bases $b_1$ and $b_2$ are powers of 2, convert to binary first and then to the other base $b_2$.
- If bases $b_1$ and $b_2$ are not powers of 2: $b_1\to10\to b_2$.
- Any base to 10: $(abc)_x=ax^2+bx^1+cx^0$.
- 10 to any base: $(11)_{10}\to(\ )_2$ by repeated division by 2: $11\to5\to2\to1$ with remainders $1,1,0$, giving $1011$.
- Max number in any base $=b^n-1$.
- Min number of bits required: $b^n-1\le x$.

  Transcriber's note: to hold $x$ with $n$ digits you need $b^n-1\ge x$.
- A $k$-digit number in base $b$, converted to base $x$ (how many digits are required): $b^k\le x^n$, so $n\ge k\log_x b$.

## Complementary number system

Used for subtraction: $A-B=A+\overline{B}$.

For base $B$:

- $(b^n-1)-x$: diminished radix complement.
- $(b^n-x)$: radix complement.

*(page 2)*

### $(b-1)$'s complement

Two representations of zero. $x+\overline{x}=x+(b^n-1)-x$.

(starred) If there is a carry, add it. Otherwise, if there's no carry, take the $(b-1)$'s complement again and add a −ve sign.

### $b$'s complement

Only one representation of zero. If there is a carry, discard it. If there's no carry, take the $b$'s complement again and add a −ve sign.

## Signed numbers

Three forms: sign magnitude, 1's complement, 2's complement.

Range:

| Form | Range |
|---|---|
| Sign magnitude | $-(2^{n-1}-1)$ to $(2^{n-1}-1)$ |
| 1's complement | $-(2^{n-1}-1)$ to $(2^{n-1}-1)$ |
| 2's complement (starred) | $-2^{n-1}$ to $(2^{n-1}-1)$ |
| Unsigned number | 0 to $(2^n-1)$ |

Sign extension: for plain binary, add 0000 on the MSB side. In 1's and 2's complement, repeat the MSB bit. Example: $10110$ (2's complement) $=11110110$.

## Overflow

The result can't fit in the given space. If you add two $n$-bit numbers, the result can be as big as $(n+1)$ bits.

- For unsigned numbers, whenever you get a carry out of the MSB, that case is overflow.
- *(page 3)* But in 2's complement, when two +ve numbers add and the answer is −ve, or two −ve numbers add and the answer is +ve, there is overflow.
- In hardware: $C_{in}$ and $C_{out}$ of the MSB go into an XOR gate. Output 1 means overflow, 0 means no overflow.

Range-exceeding condition for signed data: if there is a carry into the MSB and no carry out of the MSB, or vice versa, then there is overflow.

## Binary codes

- BCD code: binary coded decimal (8421) code.
- Gray code: unit distance code. Also called cyclic code, reflexive code, minimum error code.
- Self-complementing code: weights sum to 9.

Binary to Gray: $b_3b_2b_1b_0\to b_3\ (b_3\oplus b_2)\ (b_2\oplus b_1)\ (b_1\oplus b_0)$

Gray to binary: $G_3G_2G_1G_0\to G_3\ (G_3\oplus G_2)\ (G_3\oplus G_2\oplus G_1)\ (G_3\oplus G_2\oplus G_1\oplus G_0)$

## Error detection and correction

- Error detection: you know there's an error in the information, but you don't know where it is.
- Error correction: you know where the error is and you correct it.
- To detect $t$-bit errors the Hamming distance is $(t+1)$. For correction it is $(2t+1)$.

*(page 4)*

Hamming code: handles 1-bit errors, the most occurring error.

$m+b$ = total bits received by the receiver, where $m$ is the message and $b$ the parity bits. Parity is even (number of 1s even) or odd (number of 1s odd).

## Floating point numbers

There are infinite real numbers between 0 and 1, so we can't represent every real number in a fixed form (length). We store a close approximation of the number instead.

Layout: | S | E | M |

- The exponent is stored in biased form. The biased exponent is an unsigned number which can represent the signed exponent of the original number.
- True exponent = biased exponent − bias.
- With 1 sign bit, $k$ exponent bits and $n-k$ mantissa bits: bias $=2^{k-1}-1$.
- Biased exponent: $0\le E\le2^k-1$.
- Explicit form: $(-1)^S\ 0.M\times2^{E-B}$
- Implicit form: $(-1)^S\ 1.M\times2^{E-B}$

### IEEE standard for floating point

*(page 5)*

Base of the system = 2.

| Format | Size | Sign | Exponent | Mantissa |
|---|---|---|---|---|
| Single precision | 32 bit | 1 | 8 | 23 |
| Double precision | 64 bit | 1 | 11 | 52 |

| Sign | Exponent | Mantissa | Value |
|---|---|---|---|
| 0 or 1 | $E=0$ | $M=0$ | $\pm0$ |
| 0 or 1 | $E$ = all ones | $M=0$ | $\pm\infty$ |
| 0 or 1 | $E\neq0$, not all ones | $M$ = anything | implicit normalized number |
| 0 or 1 | $E=0$ | $M\neq0$ | fraction or denormalized number |
| 0 or 1 | $E$ = all ones | $M\neq0$ | NaN |

Denormalized number: a very, very small number which can't be implicitly normalized.

For any number with $e=-127$, the biased exponent is $E=-127+127=0$. To keep $E=0$ out of normal numbers, normalization is restricted to $-126$ at most.

- Value (denormalized) $=(-1)^S\times0.M\times2^{-126}$ (or $2^{-1022}$ for double).
- Value (implicit) $=(-1)^S\times1.M\times2^{E-\text{bias}}$

Transcriber's note: the notebook writes $2^{-1023}$ for the double-precision denormal. The IEEE value is $2^{-1022}$, the same reasoning as $-126$ for single precision.

## Booth's algorithm

*(page 6)*

Flowchart:

1. Start. $A\leftarrow0$, $Q_{-1}\leftarrow0$, $M\leftarrow$ multiplicand, $Q\leftarrow$ multiplier, count $\leftarrow n$.
2. Look at $Q_0Q_{-1}$:
   - 10: $A\leftarrow A-M$
   - 01: $A\leftarrow A+M$
   - 00 or 11: no operation.
3. Arithmetic shift right of $A, Q, Q_{-1}$; count $\leftarrow$ count − 1.
4. If count = 0, end. Otherwise go back to step 2.

The final result is in the $AQ$ register pair.

### Recoding example

Multiplicand = 101001010001, multiplier = 100101010101.

Each multiplier bit (from the LSB) is paired with the bit to its right ($Q_{-1}=0$ for the LSB):

| Multiplier bit | Paired with | Recoding |
|---|---|---|
| 1 | 0 | −1 |
| 0 | 1 | +1 |
| 1 | 0 | −1 |
| 0 | 1 | +1 |
| 1 | 0 | −1 |
| 0 | 1 | +1 |
| 1 | 0 | −1 |
| 0 | 1 | +1 |
| 1 | 0 | −1 |
| 0 | 1 | +1 |
| 0 | 0 | 0 |
| 1 | 0 | −1 |

The notebook ends here.
