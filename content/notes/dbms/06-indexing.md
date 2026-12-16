---
title: File Organization, Indexing & B+ Trees
tags: formula, pyq
time: 2–3 hrs
papers: CS, DA
summary: Blocking factor, primary/clustering/secondary indexes and their block-access costs, B-tree vs B+ tree order calculations, and insertion with splits.
---

# File Organization, Indexing & B+ Trees

## Basics

- **Blocking factor** $bfr = \lfloor B / R \rfloor$ (block size / record size), for unspanned records.
- Blocks for $r$ records: $\lceil r / bfr \rceil$.
- Binary search on a sorted file of $b$ blocks: $\lceil \log_2 b \rceil$ block accesses.
- Linear search on an unsorted file: $b/2$ on average for a key, $b$ for a non-key or a miss.

## Index types

| Index | Built on | Dense/sparse |
|---|---|---|
| Primary | ordering key field of a sorted file | sparse (one entry per block) |
| Clustering | ordering **non-key** field | sparse (one entry per distinct value) |
| Secondary | any non-ordering field | dense (one entry per record) |

- A file can have at most one primary or clustering index, but many secondary indexes.
- Cost with a single-level index: $\lceil \log_2(\text{index blocks}) \rceil + 1$ block accesses.
- **Multi-level index:** fan-out $fo = $ index entries per block. Levels $= \lceil \log_{fo}(\text{first-level entries}) \rceil$, cost = levels + 1.

### Worked example

30,000 records, record size 100 B, block 1024 B, key 9 B, block pointer 6 B.

- $bfr = 10$, so 3000 data blocks. Binary search on data: $\lceil \log_2 3000 \rceil = 12$.
- Primary index: entries of 15 B → $\lfloor 1024/15 \rfloor = 68$ per block. 3000 entries → 45 index blocks. Cost $= \lceil \log_2 45 \rceil + 1 = 7$.
- Multi-level: 3000 → 45 → 1 → 2 levels, cost 3.

## B-trees and B+ trees

Order $p$ = max number of children of an internal node.

| | B-tree | B+ tree |
|---|---|---|
| Data pointers | in every node | only in leaves |
| Leaves linked | no | yes (efficient range queries) |
| Keys repeated | no | internal keys are copies of leaf keys |
| Fan-out for the same block size | lower | higher |

**Order calculation for a B+ tree internal node** with block size $B$, key size $K$, block pointer $P_b$:

$$
p \cdot P_b + (p - 1) K \le B
$$

**Leaf node** with record pointer $P_r$: $p_{leaf}(K + P_r) + P_b \le B$ (the extra $P_b$ is the next-leaf pointer).

**B-tree node:** $p \cdot P_b + (p-1)(K + P_r) \le B$.

Example: $B = 512$, $K = 9$, $P_b = 6$, $P_r = 7$. B+ internal: $6p + 9(p-1) \le 512 \Rightarrow p = 34$. Leaf: $16 p_{leaf} + 6 \le 512 \Rightarrow p_{leaf} = 31$.

### Occupancy rules (order $p$)

- Root: at least 2 children (unless it's a leaf).
- Other internal nodes: at least $\lceil p/2 \rceil$ children.
- Height $h$ B-tree with $n$ keys and minimum degree $t$: $h \le \log_t \frac{n+1}{2}$.

### Min/max keys at a given height

For a B+ tree, max leaf entries with $h$ levels of internal nodes = $p^h \cdot p_{leaf}$. Minimum = $2 \lceil p/2 \rceil^{h-1} \lceil p_{leaf}/2 \rceil$ (root has only 2 children).

### Insertion

Insert into the right leaf; if it overflows, split it in half and push the middle key up (B+ tree: **copy** the first key of the right half up; internal split: **move** the middle key up). Splits can propagate to the root, which is the only way height grows.

Order 3 B+ tree (max 2 keys per node), insert 1, 2, 3, 4, 5:

- 1, 2 → leaf [1 2]
- 3 → split [1] [2 3], root [2]
- 4 → [2 3 4] overflows → [2] [3 4], root [2 3]
- 5 → [3 4 5] splits → [3] [4 5], root [2 3 4] overflows → splits; root [3] with children [2] and [4]

Final height 2 (root + internal + leaves = 3 levels).

## Hashing for files

Static hashing with overflow chains; extendible hashing (directory doubles, global vs local depth); linear hashing (split one bucket at a time).

## Quick check

1. Block 1024 B, key 10 B, block pointer 6 B. B+ tree internal node order?
2. Is a secondary index dense or sparse?
3. Why are B+ trees better than B-trees for range queries?

<details>
<summary>Answers</summary>

1. $6p + 10(p - 1) \le 1024 \Rightarrow 16p \le 1034 \Rightarrow p = 64$.
2. Dense.
3. Leaves are linked, so after finding the start you scan sideways.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Databases page](https://gateoverflow.in/subject/databases). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
