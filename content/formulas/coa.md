# Computer Organisation & Architecture

## Instructions

| Quantity | Formula |
|---|---|
| Bits to name one of $k$ things | $\lceil \log_2 k \rceil$ |
| Free opcodes for the next level | (unused patterns) $\times 2^{\text{bits freed}}$ |
| Horizontal micro-instruction width | control signals + next-address bits + condition bits |

## Pipelining

| Quantity | Formula |
|---|---|
| Time for $n$ instructions, $k$ stages | $(k + n - 1)\, t_p$ |
| Cycle time | slowest stage + latch delay |
| Speedup | $\dfrac{n\, t_n}{(k + n - 1)\, t_p}$ |
| CPI with stalls | $1 + \sum f_i \cdot p_i \cdot \text{penalty}_i$ |
| Speedup with stalls (same clock) | $\dfrac{k}{1 + \text{stalls per instr.}}$ |

## Cache

| Quantity | Formula |
|---|---|
| Offset bits | $\log_2(\text{block size})$ |
| Lines | cache size / block size |
| Sets ($k$-way) | lines / $k$ |
| Tag bits | address bits − index − offset |
| Tag memory | lines × (tag + valid + dirty + …) |
| Direct-mapped line for block $j$ | $j \bmod \text{lines}$ |
| $T_{avg}$ (hierarchical) | $t_1 + (1 - h_1)\, t_2$ |
| $T_{avg}$ (simultaneous) | $h_1 t_1 + (1 - h_1)\, t_2$ |
| Block miss penalty | $x + (w - 1)\,y$ (first word $x$, each next $y$) |

## Memory and I/O

| Quantity | Formula |
|---|---|
| Chips for $M \times W$ from $m \times w$ | $(M/m) \times (W/w)$ |
| DMA burst, CPU blocked | $y / (x + y)$ |
| DMA cycle stealing, CPU blocked | $y / x$ |
| Average rotational latency | half a rotation $= 30 / \text{RPM}$ s |
| Disk access time | seek + rotational latency + transfer |

## Number representation

| Quantity | Formula |
|---|---|
| 2's complement range, $n$ bits | $-2^{n-1}$ to $2^{n-1} - 1$ |
| Overflow flag | $c_{n-1} \oplus c_n$ |
| IEEE single | 1 + 8 + 23 bits, bias 127 |
| IEEE double | 1 + 11 + 52 bits, bias 1023 |
| Normalised value | $(-1)^s \times 1.f \times 2^{e - \text{bias}}$ |
| Smallest normal (single) | $2^{-126}$ |
