# Practice — Computer Organisation & Architecture

## Q1 · NAT · 2 marks · Instructions & Addressing Modes
A machine has 16-bit instructions and 6-bit register fields. It supports 12 two-register instructions (opcode + two register fields). What is the maximum number of one-register instructions (opcode + one register field) it can also support?

**Answer:** 256

**Solution:** A two-register instruction uses $16 - 12 = 4$ opcode bits, so 16 patterns, of which 12 are used and 4 are free. Each free pattern extends by the 6 bits of the second register field: $4 \times 2^6 = 256$.

## Q2 · NAT · 2 marks · Pipelining
A 5-stage pipeline has stage delays 200, 150, 250, 220 and 180 ps, and each latch adds 20 ps. How long, in ps, does it take to run 50 instructions with no stalls?

**Answer:** 14580

**Solution:** Cycle time $= 250 + 20 = 270$ ps. Time $= (5 + 50 - 1) \times 270 = 54 \times 270 = 14580$ ps.

## Q3 · NAT · 2 marks · Pipelining
In a pipeline, 25% of instructions are loads and 40% of loads are followed immediately by an instruction that uses the loaded value, costing 1 stall. 20% of instructions are branches with a 2-cycle penalty each. What is the average CPI?

**Answer:** 1.5

**Solution:** Load stalls: $0.25 \times 0.4 \times 1 = 0.1$. Branch stalls: $0.2 \times 2 = 0.4$. CPI $= 1 + 0.1 + 0.4 = 1.5$.

## Q4 · NAT · 1 mark · Cache Memory
A computer has 32-bit byte addresses and a 256 KB, 8-way set-associative cache with 32-byte blocks. How many bits are in the tag?

**Answer:** 17

**Solution:** 256 KB $= 2^{18}$ bytes. Offset $= 5$ bits. Lines $= 2^{18} / 2^5 = 2^{13}$. Sets $= 2^{13} / 8 = 2^{10}$, so index $= 10$ bits. Tag $= 32 - 10 - 5 = 17$.

## Q5 · NAT · 2 marks · Cache Memory
A cache hit takes 1 ns and main memory takes 40 ns. With hierarchical access, what hit ratio is needed for an average access time of 3 ns?

**Answer:** 0.95

**Solution:** $T_{avg} = t_1 + (1 - h) t_2$: $3 = 1 + 40(1 - h)$, so $1 - h = 0.05$ and $h = 0.95$.

## Q6 · MCQ · 1 mark · Number Representation & Arithmetic
What decimal value does the IEEE 754 single-precision pattern 0xC1100000 represent?

- (A) −9.0
- (B) −8.5
- (C) −4.5
- (D) −18.0

**Answer:** A

**Solution:** Sign 1. Exponent bits `1000 0010` = 130, so $2^{3}$. Fraction `001 0000…` = 0.125. Value $= -1.125 \times 8 = -9.0$.

## Q7 · MCQ · 1 mark · Memory Organisation & I/O
In which DMA mode is the CPU kept off the bus for the whole of a block transfer?

- (A) Cycle stealing
- (B) Burst mode
- (C) Transparent mode
- (D) Interrupt-driven I/O

**Answer:** B

**Solution:** In burst (block) mode the DMA controller keeps the bus until the whole block has been transferred. Cycle stealing takes it one word at a time, and transparent mode uses it only when the CPU doesn't need it.
