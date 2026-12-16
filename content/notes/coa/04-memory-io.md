---
title: Memory Organisation & I/O
tags: important, pyq
time: 2 hrs
papers: CS
summary: Building memory from chips, interleaving, programmed I/O vs interrupts vs DMA, DMA modes and the percentage of time the CPU is blocked.
---

# Memory Organisation & I/O

## Building memory from chips

To build an $M \times W$ memory from $m \times w$ chips:

- Chips needed: $\dfrac{M}{m} \times \dfrac{W}{w}$
- Chips in parallel (to make the word width): $W / w$
- Rows of chips (to make the depth): $M / m$, selected by a decoder on the top $\log_2(M/m)$ address bits.

Example: 64K × 16 from 16K × 8 chips → $4 \times 2 = 8$ chips, a 2-to-4 decoder, 14 address lines to every chip.

## Byte addressing and alignment

- **Byte addressable:** every byte has an address. A 32-bit word occupies 4 consecutive addresses.
- **Big-endian:** most significant byte at the lowest address. **Little-endian:** least significant byte at the lowest address (x86).

0x12345678 stored at address 100:

| Address | 100 | 101 | 102 | 103 |
|---|---|---|---|---|
| Big-endian | 12 | 34 | 56 | 78 |
| Little-endian | 78 | 56 | 34 | 12 |

## Interleaved memory

With $m$ modules and **low-order** interleaving, consecutive words sit in different modules, so a block of $m$ words can be fetched in parallel or in overlapped fashion. Without interleaving the block takes $m$ full access times.

## I/O methods

| Method | Who moves the data | CPU busy? |
|---|---|---|
| Programmed I/O | CPU, polling the status bit | the whole time |
| Interrupt-driven | CPU, but only when the device is ready | only in the ISR |
| DMA | DMA controller, straight to memory | only at start and end of the block |

### Interrupts

- **Vectored:** the device supplies the ISR address (or an index into a vector table).
- **Daisy chain:** priority by position on the acknowledge line; the device nearest the CPU wins.
- On an interrupt the CPU finishes the current instruction, saves the PC and status, then jumps to the ISR.

### DMA modes

- **Burst (block) mode:** the DMA controller holds the bus until the whole block is done. The CPU is blocked for the entire transfer.
- **Cycle stealing:** the controller takes the bus for one word at a time, between CPU cycles.
- **Transparent (interleaved):** transfers only when the CPU isn't using the bus. No slowdown, but slowest DMA.

### Percentage of time the CPU is blocked

Let $x$ be the time the device takes to **prepare** one unit of data (a word for cycle stealing, a block for burst mode), and $y$ the time to **transfer** that unit over the bus. Work out $x$ and $y$ for the same unit before dividing. The usual GATE convention:

| Mode | CPU blocked fraction |
|---|---|
| Burst mode | $\dfrac{y}{x + y}$ |
| Cycle stealing | $\dfrac{y}{x}$ |

In burst mode the device prepares and then transfers, one after the other, so a full cycle takes $x + y$. In cycle stealing the next unit is prepared while the current one is being sent, so the bus is taken for $y$ out of every $x$.

Example: the device produces one 4-byte word every 4 µs, and a word takes 0.5 µs on the bus. Cycle stealing: $0.5 / 4 = 12.5\%$ of the time the CPU is blocked.

## Secondary storage (disk) timing

$$
\text{access time} = \text{seek} + \text{rotational latency} + \text{transfer}
$$

- Average rotational latency $= \frac12 \times$ one rotation $= \dfrac{30}{\text{RPM}}$ s.
- Transfer time for one sector $= \dfrac{\text{rotation time}}{\text{sectors per track}}$.
- Capacity $= \text{surfaces} \times \text{tracks per surface} \times \text{sectors per track} \times \text{bytes per sector}$.

## Quick check

1. 32K × 32 memory from 8K × 8 chips: how many chips, and what decoder?
2. 0xA1B2C3D4 at address 0 in a little-endian machine. Byte at address 1?
3. Disk at 6000 RPM. Average rotational latency?

<details>
<summary>Answers</summary>

1. $4 \times 4 = 16$ chips, 2-to-4 decoder.
2. 0xC3.
3. One rotation is 10 ms, so 5 ms.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [dma](https://gateoverflow.in/tag/dma), [interrupts](https://gateoverflow.in/tag/interrupts), [io-handling](https://gateoverflow.in/tag/io-handling). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [CO & Architecture page](https://gateoverflow.in/subject/co-and-architecture).
