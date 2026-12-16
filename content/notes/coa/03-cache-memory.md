---
title: Cache Memory
tags: important, pyq, formula
time: 3–4 hrs
papers: CS
summary: Tag/index/offset split for direct-mapped, set-associative and fully associative caches, tag-memory size, average access time, write policies and replacement.
---

# Cache Memory

## Address split

Main memory address of $A$ bits, block size $B$ bytes, cache size $C$ bytes, $k$-way set associative.

- Offset bits: $\log_2 B$
- Number of lines: $L = C / B$
- Number of sets: $S = L / k$
- Index (set) bits: $\log_2 S$
- Tag bits: $A - \text{index} - \text{offset}$

| Mapping | $k$ | Sets | Index bits |
|---|---|---|---|
| Direct | 1 | $L$ | $\log_2 L$ |
| $k$-way set associative | $k$ | $L/k$ | $\log_2 (L/k)$ |
| Fully associative | $L$ | 1 | 0 |

Doubling the associativity halves the sets, removes one index bit and adds one tag bit.

Example: 32-bit addresses, 64 KB cache, 64-byte blocks, 4-way.

- Offset $= 6$, lines $= 2^{16}/2^6 = 1024$, sets $= 256$, index $= 8$, tag $= 32 - 8 - 6 = 18$.

## Tag memory

Each line stores its tag plus status bits: valid (1), dirty (1, only for write-back), and replacement bits if asked.

$$
\text{tag memory} = L \times (\text{tag} + \text{valid} + \text{dirty} + \ldots)\ \text{bits}
$$

## Which line does a block go to?

- Direct: line $= j \bmod L$.
- Set associative: set $= j \bmod S$, any line in that set.

To check for conflicts, compute $j \bmod S$ for each block in the access sequence and simulate each set separately.

## Average memory access time

Hierarchical (access L2 only after an L1 miss):

$$
T_{avg} = h_1 t_1 + (1 - h_1)(t_1 + t_2)
= t_1 + (1 - h_1)\, t_2
$$

Some questions use the "simultaneous" model, where a miss costs only the lower level's time:

$$
T_{avg} = h_1 t_1 + (1 - h_1)\, t_2
$$

Read which one the question means. Two levels of cache plus main memory:

$$
T_{avg} = t_1 + m_1\,(t_2 + m_2\, t_m)
$$

where $m_1, m_2$ are local miss rates.

**Miss penalty** with block transfer: if memory gives the first word in $x$ and each later word in $y$, a block of $w$ words costs $x + (w - 1)y$ (without interleaving).

## Write policies

| | Write-through | Write-back |
|---|---|---|
| On write hit | update cache and memory | update cache only, set dirty bit |
| On eviction | nothing extra | write the block back if dirty |
| Memory traffic | high | low |

On a write miss: **write-allocate** (bring the block in, then write; usually with write-back) or **no-write-allocate** (write straight to memory; usually with write-through).

## Misses: the three Cs

- **Compulsory:** first ever access to a block. Not reduced by size or associativity.
- **Capacity:** the working set is bigger than the cache.
- **Conflict:** too many blocks map to the same set. Zero for fully associative.

## Replacement

LRU, FIFO, random. Direct mapping needs no policy (only one choice). For LRU with $k$ ways, counting questions usually simulate the set step by step; write the set contents after every access.

## Quick check

1. 16-bit address, 1 KB direct-mapped cache, 16-byte blocks. Tag, index, offset?
2. Same cache but 2-way. Tag bits?
3. $h_1 = 0.9$, $t_1 = 2$ ns, memory 50 ns, hierarchical access. $T_{avg}$?

<details>
<summary>Answers</summary>

1. Offset 4, lines 64 → index 6, tag 6.
2. Sets 32 → index 5, tag 7.
3. $2 + 0.1 \times 50 = 7$ ns.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [cache-memory](https://gateoverflow.in/tag/cache-memory). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [CO & Architecture page](https://gateoverflow.in/subject/co-and-architecture).
