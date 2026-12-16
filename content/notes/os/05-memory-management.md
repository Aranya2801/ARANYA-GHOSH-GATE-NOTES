---
title: Memory Management & Virtual Memory
tags: formula, pyq, important
time: 4 hrs
papers: CS
summary: Paging arithmetic, multi-level page tables, TLB and effective access time, page faults, replacement algorithms (FIFO, OPT, LRU), Belady's anomaly and thrashing.
---

# Memory Management & Virtual Memory

This is the most numerical part of OS. Nearly every question is bit-counting, so write the address split down every time.

## Contiguous allocation

- First fit, best fit, worst fit, next fit. Best fit leaves the smallest holes; worst fit the largest.
- **External fragmentation:** free memory exists but isn't contiguous. Fixed by compaction or paging.
- **Internal fragmentation:** wasted space inside an allocated block. Paging has internal fragmentation of half a page per process on average.

## Paging arithmetic

Logical address = page number | offset.

- Page size $2^d$ bytes → offset is $d$ bits.
- Logical address space $2^m$ → page number is $m - d$ bits → $2^{m-d}$ page table entries.
- Physical memory $2^p$ → $2^{p-d}$ frames → frame number is $p - d$ bits.
- Page table size = entries × entry size.

Example: 32-bit logical addresses, 4 KB pages, 4-byte entries. Offset 12 bits, page number 20 bits, $2^{20}$ entries × 4 B = **4 MB** page table per process. That's why we need multi-level tables.

## Multi-level paging

Split the page number further so that each inner table fits in one page. With 4 KB pages and 4 B entries, a page holds $2^{10}$ entries, so each level indexes 10 bits.

32-bit, 4 KB pages: 10 | 10 | 12 → two levels.

General recipe: levels $= \lceil (\text{page number bits}) / \log_2(\text{entries per page}) \rceil$.

Each level adds one memory access on a TLB miss.

**Inverted page table:** one entry per physical frame, so size scales with physical memory, not with each process's address space. Lookups need hashing.

## TLB and effective access time

With TLB hit ratio $h$, TLB time $t$, memory time $m$, and a single-level page table:

$$
\text{EAT} = h(t + m) + (1 - h)(t + 2m)
$$

With a $k$-level table, a miss costs $t + (k+1)m$. Some questions ignore $t$ or say the TLB is searched in parallel — read the wording.

Example: $h = 0.9$, $t = 10$ ns, $m = 100$ ns: $0.9(110) + 0.1(210) = 120$ ns.

## Page faults

With page fault rate $p$, memory access $m$, fault service time $s$:

$$
\text{EAT} = (1 - p)\,m + p\,s
$$

$s$ is in milliseconds while $m$ is in nanoseconds, so even $p = 0.001$ is a disaster. Example: $m = 200$ ns, $s = 8$ ms, $p = 0.001$: EAT $\approx 0.999(200) + 0.001(8{,}000{,}000) \approx 8.2\ \mu s$ — a 40× slowdown.

If a dirty page must be written back, the fault service time includes that write.

## Page replacement

Reference string `7 0 1 2 0 3 0 4 2 3 0 3 2`, 3 frames:

| Algorithm | Rule | Faults |
|---|---|---|
| FIFO | evict the oldest loaded | 10 |
| OPT | evict the one used furthest in the future | 7 |
| LRU | evict the least recently used | 9 |

Do these by hand once and keep the tables — it's the only way to be fast.

- **OPT** is optimal but needs the future. Used as a benchmark.
- **LRU** and OPT are **stack algorithms**: the pages in memory with $n$ frames are always a subset of those with $n + 1$ frames, so adding frames never increases faults.
- **Belady's anomaly:** FIFO can fault *more* with more frames. Classic string: `1 2 3 4 1 2 5 1 2 3 4 5` gives 9 faults with 3 frames and 10 with 4.
- Clock (second chance) approximates LRU using a reference bit.

## Thrashing and working set

Thrashing: the process spends more time paging than executing, because it doesn't have enough frames for its working set. CPU utilization drops, the OS raises multiprogramming, and it gets worse.

Working set $W(t, \Delta)$: pages referenced in the last $\Delta$ references. If $\sum |W_i| > $ total frames, suspend a process.

## Segmentation

Logical address = (segment, offset). Check offset < limit, else trap. Physical = base + offset. External fragmentation, but segments match program structure. Segmented paging combines both.

## Quick check

1. 36-bit virtual addresses, 8 KB pages, 4 B PTEs. How many entries in a single-level page table, and its size?
2. TLB hit 80%, TLB 20 ns, memory 100 ns, two-level page table. EAT?
3. Does LRU suffer from Belady's anomaly?

<details>
<summary>Answers</summary>

1. Offset 13 bits, page number 23 bits: $2^{23}$ entries × 4 B = 32 MB.
2. $0.8(120) + 0.2(20 + 300) = 96 + 64 = 160$ ns.
3. No — it's a stack algorithm.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Operating System page](https://gateoverflow.in/subject/operating-system). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
