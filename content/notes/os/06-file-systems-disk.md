---
title: File Systems & Disk Scheduling
tags: conceptual, formula
time: 2 hrs
papers: CS
summary: Allocation methods, Unix inode size calculations, free-space management, disk access time and the disk scheduling algorithms.
---

# File Systems & Disk Scheduling

## Allocation methods

| Method | Sequential access | Random access | Fragmentation | Notes |
|---|---|---|---|---|
| Contiguous | fast | fast | external | file growth is painful |
| Linked | OK | slow ($O(n)$) | none | a pointer per block; one bad pointer loses the rest |
| FAT | OK | better (table can be cached) | none | linked list kept in a table |
| Indexed | OK | fast | none | index block overhead even for tiny files |

## Unix inode

An inode typically has 12 direct pointers, one single-indirect, one double-indirect and one triple-indirect pointer.

With block size $B$ and pointer size $p$, one block holds $k = B/p$ pointers. Max file size:

$$
(12 + k + k^2 + k^3) \times B
$$

Example: $B = 4$ KB, $p = 4$ B → $k = 1024$. Max size $\approx (12 + 2^{10} + 2^{20} + 2^{30}) \times 4\text{ KB} \approx 4$ TB (the triple-indirect term dominates).

Questions often change the number of direct pointers or drop the triple indirect — the formula adapts directly.

Disk accesses to read byte $x$ of a file (inode not cached): 1 for the inode, plus one per level of indirection, plus 1 for the data block.

## Free-space management

- **Bit vector:** one bit per block. For a 1 TB disk with 4 KB blocks: $2^{28}$ blocks → 32 MB of bitmap.
- Linked free list, grouping, counting (start, length) runs.

## Disk access time

$$
T = \text{seek} + \text{rotational latency} + \text{transfer}
$$

- Average rotational latency = half a rotation. At 7200 RPM, one rotation is $60/7200$ s $\approx 8.33$ ms, so latency $\approx 4.17$ ms.
- Transfer time for one sector = rotation time / sectors per track.
- Capacity = surfaces × tracks per surface × sectors per track × bytes per sector.

## Disk scheduling

Example: head at 53, requests 98, 183, 37, 122, 14, 124, 65, 67, cylinders 0–199, head moving towards higher numbers.

| Algorithm | Order | Total head movement |
|---|---|---|
| FCFS | as given | 640 |
| SSTF | 65, 67, 37, 14, 98, 122, 124, 183 | 236 |
| SCAN (to the end, then reverse) | 65 … 183, 199, 37, 14 | 331 |
| C-SCAN (to the end, jump to 0) | 65 … 183, 199, 0, 14, 37 | 382 if you count the return jump, 183 if not |
| LOOK | 65 … 183, 37, 14 | 299 |
| C-LOOK | 65 … 183, 14, 37 | 322 counting the jump (130 + 169 + 23) |

- SSTF can starve far-away requests.
- SCAN/C-SCAN give more uniform waiting; C-SCAN is fairer to requests at the edges.
- Whether the C-SCAN return sweep counts as head movement varies between questions — check the wording.

## Quick check

1. Block 1 KB, pointers 4 B, 10 direct pointers, one single and one double indirect. Max file size?
2. 6000 RPM disk. Average rotational latency?

<details>
<summary>Answers</summary>

1. $k = 256$: $(10 + 256 + 65536) \times 1$ KB $= 65802$ KB $\approx 64.26$ MB.
2. One rotation = 10 ms, so 5 ms.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Operating System page](https://gateoverflow.in/subject/operating-system). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
