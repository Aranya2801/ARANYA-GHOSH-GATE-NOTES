---
title: Instructions & Addressing Modes
tags: important, pyq
time: 2 hrs
papers: CS
summary: Instruction formats, expanding opcodes, counting instructions from bit fields, addressing modes and how many memory references each one costs.
---

# Instructions & Addressing Modes

## Instruction formats

An instruction is split into fields: opcode, then operand fields (register numbers, memory addresses, immediates).

| Format | Example | Typical machine |
|---|---|---|
| 3-address | `ADD R1, R2, R3` | RISC (load/store) |
| 2-address | `ADD R1, R2` (R1 ← R1 + R2) | most CISC |
| 1-address | `ADD X` (AC ← AC + M[X]) | accumulator machine |
| 0-address | `ADD` (pop two, push sum) | stack machine |

Fewer addresses means shorter instructions but more instructions per program.

**Bits needed for a field:** a field that names one of $k$ things needs $\lceil \log_2 k \rceil$ bits. 64 registers → 6 bits; a 1 MB byte-addressable memory → 20 bits.

## Counting instructions: expanding opcode

Questions give a fixed instruction length and ask how many instructions of one type fit once the other types are placed. The method is always the same: count **free opcode patterns** and carry the unused ones down.

Example: 16-bit instructions, 4-bit addresses. There are 15 three-address instructions. How many two-address instructions are possible at most?

- A three-address instruction uses 4 bits of opcode + 12 bits of address. The opcode field has $2^4 = 16$ patterns; 15 are used, so **1** pattern is free.
- That one free pattern is extended by the next 4 bits (the first address field becomes opcode): $1 \times 2^4 = 16$ two-address instructions.

General rule: free patterns at the next level $=$ (free patterns at this level) $\times 2^{\text{bits freed}}$. If $x$ of them are then used, $(\text{free} - x) \times 2^{\text{next freed bits}}$ are left for the level below.

## Addressing modes

$EA$ is the effective address of the operand.

| Mode | Operand | Memory accesses to get the operand (after fetch) |
|---|---|---|
| Immediate | value is in the instruction | 0 |
| Register | in register $R$ | 0 |
| Direct (absolute) | $M[A]$ | 1 |
| Indirect | $M[M[A]]$ | 2 |
| Register indirect | $M[R]$ | 1 |
| Indexed | $M[A + R_{index}]$ | 1 |
| Base-register | $M[R_{base} + d]$ | 1 |
| PC-relative | $M[PC + d]$ (or target $PC + d$ for branches) | 1 (0 for a branch) |
| Auto-increment | $M[R]$, then $R \leftarrow R + s$ | 1 |
| Auto-decrement | $R \leftarrow R - s$, then $M[R]$ | 1 |

What each one is for:

- **Indexed:** walking an array with a fixed base and a changing index (`A[i]`).
- **Base-register:** relocation. The program uses offsets; the OS loads the base.
- **PC-relative:** position-independent code and short branches.
- **Auto-increment / decrement:** stack push/pop and sequential array access.
- **Indirect:** pointers, and passing parameters by reference.

> [!WARNING]
> PC-relative offsets are added to the **updated** PC, i.e. the address of the next instruction, unless the question says otherwise. Getting this wrong shifts the answer by one instruction size.

## Instruction cycle

Fetch → decode → fetch operands → execute → write back. With interrupts, the CPU checks for pending interrupts at the end of each instruction cycle, not in the middle.

## RISC vs CISC

| | RISC | CISC |
|---|---|---|
| Instruction length | fixed | variable |
| Memory access | only load/store | most instructions can touch memory |
| Addressing modes | few | many |
| Control unit | usually hardwired | usually microprogrammed |
| Registers | many | fewer |
| Pipelining | easy | harder |

## Control unit

- **Hardwired:** control signals come from logic gates. Fast, hard to change.
- **Microprogrammed:** each instruction is a routine of micro-instructions in a control memory.
  - **Horizontal:** one bit per control signal. Wide words, fast, highly parallel.
  - **Vertical:** signals are encoded and decoded. Narrow words, slower.

Control-memory word size for horizontal micro-instructions = (number of control signals) + (bits for the next-address field) + (bits for branch conditions, if any).

## Quick check

1. 32-bit instructions, 8-bit opcode field and 64 registers. A 3-register instruction leaves how many bits unused?
2. Operand at $M[M[1000]]$. Which mode, and how many memory accesses for the operand?
3. 12-bit instructions, 4-bit addresses. 13 two-address instructions are used. How many one-address instructions fit at most?

<details>
<summary>Answers</summary>

1. $32 - 8 - 3 \times 6 = 6$ bits.
2. Indirect, 2 accesses.
3. Two-address uses 4 opcode bits: $16 - 13 = 3$ free patterns. Each extends by 4 bits: $3 \times 16 = 48$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [machine-instructions](https://gateoverflow.in/tag/machine-instructions), [addressing-modes](https://gateoverflow.in/tag/addressing-modes), [microprogramming](https://gateoverflow.in/tag/microprogramming). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [CO & Architecture page](https://gateoverflow.in/subject/co-and-architecture).
