---
title: Digital logic short notes (handwritten, digital copy)
subject: Digital logic
papers: [CS]
author: Anjali Chauhan (GATE CS AIR 13), shared with permission
pages: 23
transcribed: 2026-12-16
---

# Digital logic short notes

> Handwritten by **Anjali Chauhan** (GATE CS AIR 13) and shared here with her permission. Her free resources: [YouTube](https://www.youtube.com/@anjc24) · [LinkedIn](https://www.linkedin.com/in/anjali-chauhan24/) · [GATE CSE free resources sheet](https://docs.google.com/spreadsheets/d/1As59CVH3AVzfKhK0t_Aw3rmF6RY9i2E-e0q2r349LwA/edit). Typed up by Aranya Ghosh.

Typed copy of Anjali's 23-page handwritten digital logic notebook. The scanned pages are in [`pages/`](pages/). Circuit sketches are described in words; check the scan if you want the drawing. Where the notebook has a slip, the line stays and a "Transcriber's note" follows it. There is also a typeset [PDF](digital-logic-short-notes.pdf) and a [Word copy](digital-logic-short-notes.docx) of this page.

## Boolean algebra properties

*(page 1)*

- Idempotency: $x\cdot x=x$, $x+x=x$
- Commutativity: $x+y=y+x$, $xy=yx$
- Associativity: $(a+b)+c=a+(b+c)$ (left associative $(a+b)+c$, right associative $a+(b+c)$)
- Complementation: $x+\overline{x}=1$, $x\overline{x}=0$
- Distributivity: $(x+y)(x+yz)=x+yz$

Literal: any variable which occurs either in its true form ($A$) or its complement form ($\overline{A}$). Example: $x+x'yz+xz'$ has 6 literals.

De Morgan's law: $(x+y)'=x'y'$, $(xy)'=x'+y'$.

## Switching functions (onto functions)

1. SOP (sum of products): $\Sigma$, 1. Example: $AB+C$ is SOP form; $ABC$ (contains all variables) is canonical SOP.
   - minterm
   - disjunctive normal form
2. POS (product of sums): $\Pi$, 0. Example: $(A+B)\cdot C$; $(A+B+C)$ is canonical POS.
   - maxterm
   - conjunctive normal form
   - complement of minterm

*(page 2)*

Functional properties:

- Canonical SOP or POS are unique.
- Two functions are equivalent if their canonical POS or SOP are identical.
- Minimum SOP and POS are not unique, but the number of literals is the same.

### Number of functions

- $n$ variables give $2^n$ combinations, so the number of functions is $2^{2^n}$.
- $n$ ternary variables: $2^{3^n}$ functions.
- $n$ $k$-ary variables: Boolean functions $=2^{k^n}$.
- $m$-ary function: $m^{k^n}$, where $m$ is the type of function, $k$ the type of variable and $n$ the number of variables.

### Counting the number of functions

- 3-variable functions with exactly 3 minterms: ${}^{2^3}C_3={}^8C_3$
- with at most 3 minterms: ${}^8C_0+{}^8C_1+{}^8C_2+{}^8C_3$
- with at least 3 minterms: ${}^8C_3+{}^8C_4+{}^8C_5+{}^8C_6+{}^8C_7+{}^8C_8$

### Neutral functions

*(page 3)*

SOP = POS, i.e. number of minterms = number of maxterms. Total number of neutral functions: ${}^{2^n}C_{2^{n-1}}$.

## Universal gates

NAND ($A\uparrow B$) and NOR ($A\downarrow B$).

- AND + NOT = NAND: $\overline{AB}$
- OR + NOT = NOR: $\overline{A+B}$
- They don't follow the identity law.
- They are not associative, but they are commutative.

Gates needed to build each gate:

| Gate | NAND | NOR |
|---|---|---|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| XOR | 4 | 5 |
| XNOR | 5 | 4 |

## XOR and XNOR

XOR: $A'B+AB'=A\oplus B$. Also called the staircase switch. It acts like an "odd number of 1s detector".

- $A\oplus A=0$, $A\oplus\overline{A}=1$, $A\oplus0=A$, $A\oplus1=\overline{A}$
- $A\oplus A\oplus\dots$ ($n$ times) $=0$ if $n$ is even, $A$ if $n$ is odd.
- $\overline{A}\oplus B=A\oplus\overline{B}=A\odot B$
- *(page 4)* It is commutative and associative.

XNOR: $\overline{A}\,\overline{B}+AB=A\odot B$.

- It acts like an even 1s detector (for fan-in $n$).
- It acts like an even 0s detector (for fan-in 2).
- $A\odot A=1$, $A\odot1=A$, $A\odot\overline{A}=0$, $A\odot0=\overline{A}$
- $A\odot A\odot A\dots$ ($n$ times) $=1$ if $n$ is even, $A$ if $n$ is odd.
- It is also commutative and associative.
- $\overline{A}\odot B=A\odot\overline{B}=A\oplus B$

(starred) For an odd number of inputs, XOR and XNOR are the same, but for an even number of inputs they are complements of each other:

- $A\oplus B\oplus C=A\odot B\odot C$
- $\overline{A\oplus B}=A\odot B$

## Functional completeness

$(+,\cdot,-)$, $(+,-)$ and $(\cdot,-)$ are functionally complete.

- If a function is self-dual, it is never functionally complete.
- Partially functionally complete: when the function needs the support of '1' or '0', it is PFC.

## Self-dual functions

*(page 5)*

Minterm pairs 0–7, 1–6, 2–5, 3–4 are mutually exclusive terms. A self-dual function is equal to its dual.

Self-dual functions (SD) are a subset of neutral functions (NF).

Total number of self-dual functions $=2^{2^{n-1}}$.

## Irredundant (irreducible) expressions

$$f(x,y,z)=x'yz'+x'y'z'+xy'z'+x'yz+xyz+xy'z$$
$$=x'z'+xy'+yz \quad\text{(minimized and irredundant)}$$
$$=x'z'+y'z'+yz+xz \quad\text{(irredundant but not minimal)}$$

Minimal expressions are a subset of irredundant expressions.

## K-map

A systematic method for combining terms and deriving a minimal expression.

- Every $n$-variable map has $2^n$ cells.
- Maximum number of product terms for an irreducible expression with $n$ variables is $2^{n-1}$ (the checkerboard map).
- Maximum number of literals $=n\times2^{n-1}$.
- Cyclic code is used for the order of columns and rows: 00, 01, 11, 10 (1-bit change).

*(page 6)*

Covering function $f\to g$: $f$ is a subset of $g$. $g$ covers $f$, and $f$ is said to imply $g$; from $g$ we can derive $f$. Total number of covering functions $=2^{2^n-x}$, where $x$ is the number of minterms in the present function.

- Implicant: any power-of-2 subcube.
- Prime implicant: the biggest subcube that is not part of any other subcube.
- Essential prime implicant: a prime implicant that covers at least one cell not covered by the others.
- Redundant prime implicant: a prime implicant that is not essential and not used in the function.

Cyclic K-map:

- Every prime implicant is the same size.
- Every 1 is covered by at least 2 implicants.
- Nothing is essential; the number of EPIs is zero.
- Number of prime implicants = number of minterms.
- Each PI has $(n-1)$ literals.
- The function has exactly two minimal forms.
- Number of terms in the minimal expression = half the number of PIs.

The page has two example maps: a 4-variable cyclic map with 8 prime implicants, and a 3-variable cyclic map with 6 prime implicants.

*(page 7)*

- POS is the complement of SOP and vice versa, e.g. $\Sigma(5,6,9,10)$ and $\Pi(0,1,2,3,4,7,8,11,12,13,14,15)$.
- SOP and POS are equivalent to each other, but with don't-cares this isn't true.
- There is no subcube made only of don't-cares.

## Combinational circuits

The output doesn't depend on previous values of the input. No feedback and no memory are required.

- AND-OR realization / NAND-NAND: if the function is in SOP form, count the NAND gates; otherwise first find the minimized SOP. A two-level NAND-NAND circuit is the same as AND-OR.
- OR-AND realization / NOR-NOR: if the function is in POS form, use NOR-NOR or OR-AND. A two-level NOR-NOR circuit is the same as OR-AND.

### Multiplexer

*(page 8)*

A $2^n\times1$ MUX has $n$ select lines. It is a parallel-to-serial converter and it is functionally complete. (Sketch: a $4\times1$ MUX with inputs $I_0$–$I_3$, select lines $S_1S_0$ and output $Y$.)

- Using a $(2^n\times1, n)$ MUX we can implement any $n$-variable function, or using a $(2^{n-1}\times1, n-1)$ MUX plus one NOT gate.
- Building a higher-order MUX from lower-order ones, $(N\times1)\to(M\times1)$:
  - levels $=\lceil\log_N M\rceil$
  - number of MUXes $=\sum_{k=1}^{\lceil\log_N M\rceil}\frac{M}{N^k}$
- The page draws an $8\times1$ MUX built from seven $2\times1$ MUXes in three levels, with select lines $S_0$, $S_1$, $S_2$.

### Demultiplexer ($1\times2^n$)

*(page 9)*

A decoder with an enable input can work as a demultiplexer.

- Data distributor; the opposite of a multiplexer.
- Used to build switches. (Sketch: a $2\times1$ MUX feeding a $1\times2$ DEMUX, with select line $M$ through an XOR, using $A\oplus0=A$ and $A\oplus1=\overline{A}$.)
  - If $m=0$: straight connection of the inputs (both the same).
  - If $m=1$: cross connection (both different).

### Decoder ($n\times2^n$)

- A demux becomes a decoder by always setting $I=1$ and using the select lines as inputs.
- If all AND gates are replaced with NAND gates, the decoder becomes active low.
- Implementing a function with a decoder is an AND-OR realization (active high) or NAND-NAND realization (active low).
- Active low: Enable = 0 is active, Enable = 1 is inactive. (Sketch: a $2\times4$ decoder with inputs $X_0$ (LSB), $X_1$ (MSB), outputs $Y_0$ (LSB) to $Y_3$ (MSB) and enable $\overline{E}$.)

### ROM

*(page 10)*

A ROM can realize a combinational function by storing the right value at the right location.

- A $3\times8$ decoder driving the lines: $(8\times1)$ lines, $(8+1)$ connections.
- Same function using a $2\times4$ decoder and a MUX on $C$: $(4\times2)$ lines, $(4+2)$ connections.
- The number of links can't be decreased. Connections can be decreased with the help of a MUX.
- Increasing the size of the MUX decreases the number of connections, but not always.

Building a $3\times8$ decoder from $1\times2$ decoders: a tree of $1\times2$ decoders driven by $I_2$, then $I_1$, then $I_0$, with levels $=\lceil\log_N M\rceil$ and count $=\sum_{k=1}^{\lceil\log_N M\rceil}\frac{M}{N^k}$.

*(page 11)*

- Address expansion of ROM: an 8 word × 8 bit ROM (64 bits; connections = 16, links = 64) built from two 4 word × 8 bit ROMs, with $A_2$ selecting one through the enable inputs.
- Word expansion of ROM: two ROMs side by side with a shared enable give 4 word × 16 bit.

### Encoders ($2^n\times n$)

Non-priority and priority. (Sketch: inputs $I_0$–$I_3$, outputs $B_1B_0$. An encoder followed by a decoder is lossless compression.)

### Hazards

- Temporary: uneven delay (a gate and its inverted input arriving at different times).
- Permanent: short circuit or open circuit, for any input.
  - An AND gate input stuck-at-0 makes the output always 0 (e.g. for inputs 1001 and 0011).
  - An OR gate input stuck-at-1 makes the output always 1 (e.g. for inputs 1100 and 1010).
  - Solution: path sensitization or test vectors.

*(page 12)*

Static 1 / static 0 hazard: because of the smaller propagation delay of one gate, the circuit output goes to 0 for a short time when variable $A$ changes from 0 to 1 (or back). This is the static 1 hazard. The similar problem in a POS expression is the static 0 hazard.

Example: $\overline{A}\,\overline{B}+AC$. On the K-map the two groups touch at the common cell $\overline{A}\,\overline{B}C$ / $A\overline{B}C$. Hazard-free realization: $\{\overline{A}B, AC, \overline{B}C\}$, where $\overline{B}C$ is added as an extra term.

Transcriber's note: the first term in the set should be $\overline{A}\,\overline{B}$, the same as in the expression.

## Adders and subtractors

Half adder: adds two 1-bit numbers.

- $S=A\oplus B$, $C=AB$
- 5 NOR/NAND gates required.
- Three $2\times1$ MUXes required.

Full adder: 3-bit addition ($x_1$, $x_2$, $C_{in}$).

- $S=A\oplus B\oplus C_{in}$
- $C=(A+B)C_{in}+AB$
- 9 NAND/NOR gates required.
- Delay of an $n$-bit ripple adder $=(n-1)\,t_{pd,\text{carry}}+\max[t_\text{sum},t_\text{carry}]$

Half subtractor:

- $D_0=A\oplus B$, $B_0=\overline{A}B$
- 5 NAND/NOR gates required.
- Number of $2:1$ MUXes = 2.

*(page 13)* Full subtractor:

- $D_0=A\oplus B\oplus B_{in}$
- $B_0=B_{in}(\overline{A}+B)+\overline{A}B$
- 9 NAND/NOR gates required.

### Ripple carry adder

A 4-bit ripple carry adder is 3 FA + 1 HA. Carries $C_1$, $C_2$, $C_3$ ripple from $A_0B_0$ up to $A_3B_3$, giving $C_4S_3S_2S_1S_0$.

### Carry lookahead adder

$$S_i=P_i\oplus C_i,\quad C_{i+1}=P_iC_i+G_i,\quad P_i=A_i\oplus B_i,\quad G_i=A_iB_i$$

| $P$ | $G$ | $S$ |
|---|---|---|
| $P_0=A_0\oplus B_0$ | $G_0=A_0B_0$ | $S_0=P_0\oplus C_0$ |
| $P_1=A_1\oplus B_1$ | $G_1=A_1B_1$ | $S_1=P_1\oplus C_1$ |
| $P_2=A_2\oplus B_2$ | $G_2=A_2B_2$ | $S_2=P_2\oplus C_2$ |
| $P_3=A_3\oplus B_3$ | $G_3=A_3B_3$ | $S_3=P_3\oplus C_3$ |

- $C_1=P_0C_0+G_0$
- $C_2=P_1C_1+G_1=P_1P_0C_0+P_1G_0+G_1$
- $C_3=P_2C_2+G_2=P_2P_1P_0C_0+P_2P_1G_0+P_2G_1+G_2$
- $C_4=P_3C_3+G_3=P_3P_2P_1P_0C_0+P_3P_2P_1G_0+P_3P_2G_1+G_3$

Transcriber's note: $C_4$ is missing the term $P_3G_2$. The full expression is $P_3P_2P_1P_0C_0+P_3P_2P_1G_0+P_3P_2G_1+P_3G_2+G_3$.

- The carry depends only on $C_0$.
- *(page 14)* Complex and costly.
- Time complexity: $O(\log n)$.
- For $n$ inputs: number of AND gates $=n(n+1)/2$, number of OR gates $=n$.

Hybrid adder: a combination of the carry lookahead adder and the ripple carry adder.

### Serial adder

One full adder with two input shift registers, an output shift register and the carry fed back through a flip-flop. It is a sequential circuit, and cheap.

### Binary adder / subtractor

$B_3$–$B_0$ each go through an XOR with control $x$, and $x$ also feeds $C_0$. Since $0\oplus B=B$: $x=0$ gives the sum, $x=1$ gives the subtraction.

### Comparator

- $A>B$: $A\overline{B}$
- $A<B$: $\overline{A}B$
- $A=B$: $A\odot B$

*(page 15)* Example: $P=A_3A_2A_1A_0$, $Q=B_3B_2B_1B_0$, with $x_i=A_i\odot B_i$.

- $P=Q$: $x_3x_2x_1x_0$
- $P>Q$: $A_3\overline{B_3}+x_3A_2\overline{B_2}+x_3x_2A_1\overline{B_1}+x_3x_2x_1A_0\overline{B_0}$
- $P<Q$: $\overline{A_3}B_3+x_3\overline{A_2}B_2+x_3x_2\overline{A_1}B_1+x_3x_2x_1\overline{A_0}B_0$

## Sequential circuits

The output depends on present as well as previous values of the inputs, so memory is required. The combinational circuit takes the input and the present (previous) state from memory and produces the output and the next state.

### Latches

NAND latch:

| S | R | NAND |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

| S | R | Q | $\overline{Q}$ | |
|---|---|---|---|---|
| 0 | 0 | X | X | invalid |
| 0 | 1 | 1 | 0 | |
| 1 | 0 | 0 | 1 | |
| 1 | 1 | M | M | memory |

NOR latch:

| S | R | NOR |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 0 |

| S | R | Q | $\overline{Q}$ | |
|---|---|---|---|---|
| 0 | 0 | M | M | memory |
| 0 | 1 | 0 | 1 | |
| 1 | 0 | 1 | 0 | |
| 1 | 1 | X | X | invalid |

### Flip-flops

*(page 16)*

The basic binary or digital memory circuit. It has two stable states, 1 or 0, so it's called a bistable multivibrator.

SR flip-flop: S is set (making 1), R is reset (making 0). $Q_n$ (present state) $\to Q_{n+1}$ (next state) $=f(S,R,Q_n)$.

Characteristic table:

| S | R | $Q_n$ | $Q_{n+1}$ | |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | $Q_n$ (latch) |
| 0 | 0 | 1 | 1 | |
| 0 | 1 | 0 | 0 | reset |
| 0 | 1 | 1 | 0 | |
| 1 | 0 | 0 | 1 | set |
| 1 | 0 | 1 | 1 | |
| 1 | 1 | 0 | X | invalid |
| 1 | 1 | 1 | X | |

$Q_{n+1}=S+Q_n\overline{R}$

Excitation table:

| $Q_n$ | $Q_{n+1}$ | S | R |
|---|---|---|---|
| 0 | 0 | 0 | X |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | X | 0 |

Function table: SR = 00 → $Q_n$, 01 → 0, 10 → 1, 11 → X.

### Clocked flip-flops

*(page 17)*

A clock has a positive level, a negative level, a +ve edge and a −ve edge. The most powerful flip-flops are edge-triggered. (Sketches: SR flip-flop symbols for +ve level, −ve level, +ve edge and −ve edge clocking.) Edge triggering is used in the master-slave flip-flop.

JK flip-flop. Function table: JK = 00 → $Q_n$, 01 → 0, 10 → 1, 11 → $\overline{Q_n}$.

$Q_{n+1}=J\overline{Q_n}+KQ_n$

Transcriber's note: this should be $Q_{n+1}=J\overline{Q_n}+\overline{K}Q_n$.

Characteristic table:

| J | K | $Q_n$ | $Q_{n+1}$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 |

Excitation table:

| $Q_n$ | $Q_{n+1}$ | J | K |
|---|---|---|---|
| 0 | 0 | 0 | X |
| 0 | 1 | 1 | X |
| 1 | 0 | X | 1 |
| 1 | 1 | X | 0 |

*(page 18)* T flip-flop (toggle):

| T | $Q_n$ | $Q_{n+1}$ |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

$Q_{n+1}=T\oplus Q_n$. Function table: T = 0 → $Q_n$, T = 1 → $\overline{Q_n}$. Excitation table: $Q_nQ_{n+1}$ = 00 → 0, 01 → 1, 10 → 1, 11 → 0.

D flip-flop (delay):

| D | $Q_n$ | $Q_{n+1}$ |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

$Q_{n+1}=D$, like a delay buffer. Function table: D = 0 → 0, D = 1 → 1. Excitation table: $Q_nQ_{n+1}$ = 00 → 0, 01 → 1, 10 → 0, 11 → 1.

### Converting one flip-flop to another

1. Get the characteristic table of the target flip-flop.
2. Replace the next state using the excitation table of the given flip-flop.
3. Get the expressions for the inputs of the given flip-flop and realize them.

Example, JK to T (characteristic table of T, excitation table of JK):

| T | $Q_n$ | $Q_{n+1}$ | J | K |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X |
| 0 | 1 | 1 | X | 0 |
| 1 | 0 | 1 | 1 | X |
| 1 | 1 | 0 | X | 1 |

So $J=T$, $K=T$: tie J and K together and drive them with T.

*(page 19)* NOTE:

1. The race-around condition occurs in JK FF and T FF to store 2 bits of information.
2. The race-around condition always arises in asynchronous circuits.

## Counters

Counters are used to provide accurate timing and control signals.

Synchronous counters:

- All flip-flops respond to the same clock.
- Faster.
- Any count sequence is possible.
- No decoding error (shift counter).
- $T_{pd,syn}=T_{FF}+T_{comb}$, so $T_{clk}\ge T_{pd,syn}$.

Asynchronous counters:

- The output of one FF is the clock of the next FF.
- Slow.
- Fixed count sequence (up/down).
- Decoding error.
- $T_{pd,asyn}=N\times T_{FF}+T_{comb}$, so $T_{clk}\ge T_{pd,asyn}$.

*(page 20)* NOTE: $f_\text{out}=\frac{f_\text{in}}{\text{Mod }N}$

### Shift counters

Synchronous counters are simplified to shift counters, which use D flip-flops. The general design is complex, so it's simplified as $I_1=Q_0$, $I_2=Q_1$, $I_3=Q_2$, …

- If $I_0=Q_{N-1}$: ring counter.
- If $I_0=\overline{Q_{N-1}}$: Johnson counter (twisted ring counter).

Data is shifted from one FF to the next, so it's called a shift counter.

Ring counter (mod $N$):

- Synchronous counter.
- A shift register whose last FF output is connected to the first FF input.
- Only one FF output is 1, and it rotates with the clock.
- Performs a right shift.
- Decoding logic is simple and needs no external logic circuit.
- If all FF outputs are initially zero, the ring counter doesn't start.
- If more than one FF output is high initially, the counter enters an unused state and never comes out of it. This is the lock-out problem.

*(page 21)*

| Ring counter | Johnson counter |
|---|---|
| Mod number $=n$ | Mod number $=2n$ |
| Used states $=n$, unused $=2^n-n$ | Used states $=2n$, unused $=2^n-n$ |
| Time period of each FF $=n\,T_{clk}$ | Time period of each FF $=2n\,T_{clk}$ |
| Frequency of each FF $=f_{clk}/n$ | Frequency of each FF $=f_{clk}/2n$ |
| Suffers from lock-out | Suffers from lock-out |
| Decoding logic is simple | Decoding logic needs AND and NOR gates |

Transcriber's note: the notebook writes unused states for the Johnson counter as $2^n-n$. With $2n$ used states it is $2^n-2n$.

Self-starting and free-running:

- A counter is self-starting if it can enter the counting loop from any initial state.
- A counter is free-running if all possible states are in the counting loop.
- Free-running counters are a subset of self-starting ones.

*(page 22)* Asynchronous (ripple) counter: the basic flip-flop is the T-FF, for up and down counting. With $Q$ driving the next clock, +ve edge gives down counting and −ve edge gives up counting.

- If the counter is mod-$x$ with $x$ a power of 2, the lock-out problem is not present.

Determining up or down counting:

| Triggering | Clock connection | Acts as |
|---|---|---|
| −ve edge | $Q$ | up |
| −ve edge | $\overline{Q}$ | down |
| +ve edge | $Q$ | down |
| +ve edge | $\overline{Q}$ | up |

## Shift registers

Each clock pulse shifts the contents of the register by one bit to the right or left.

| Type | Inputs / outputs | Storing | Retrieving | Total clock pulses |
|---|---|---|---|---|
| SIPO (serial in, parallel out) | 1 in, 4 out | $n$ | 0 | $n$ |
| SISO (serial in, serial out) | 1 in, 1 out | $n$ | $n-1$ | $2n-1$ |
| PIPO (parallel in, parallel out) *(page 23)* | 4 in, 4 out | 1 | 0 | 1 |
| PISO (parallel in, serial out) | 4 in, 1 out | 1 | $n-1$ | $n$ |

The notebook ends here.
