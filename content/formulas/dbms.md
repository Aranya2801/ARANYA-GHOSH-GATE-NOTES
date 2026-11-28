# Databases & Warehousing

## Keys & normal forms

| Rule | Statement |
|---|---|
| 2NF | no non-prime attribute depends on part of a candidate key |
| 3NF | every non-trivial $X \to A$: $X$ superkey **or** $A$ prime |
| BCNF | every non-trivial $X \to A$: $X$ superkey |
| Lossless (2-way) | $R_1 \cap R_2 \to R_1$ or $R_1 \cap R_2 \to R_2$ |
| Superkeys when $A$ is the only key ($n$ attrs) | $2^{n-1}$ |
| Superkeys with keys $A$, $B$ | $2^{n-1} + 2^{n-1} - 2^{n-2}$ |

## Joins (|R| = m, |S| = n)

| Case | Tuples in $R \bowtie S$ |
|---|---|
| Cross product | $mn$ |
| Join attribute is key of $S$ | $\le m$ |
| Key of both | $\le \min(m, n)$ |

## Transactions

| Fact | Rule |
|---|---|
| Conflict serializable | precedence graph acyclic |
| View-serializable, not conflict | requires a blind write |
| Strict ⊂ Cascadeless ⊂ Recoverable | |
| Wait–die | older waits, younger dies |
| Wound–wait | older wounds, younger waits |

## Indexing

| Quantity | Formula |
|---|---|
| Blocking factor | $\lfloor B/R \rfloor$ |
| Binary search on $b$ blocks | $\lceil \log_2 b \rceil$ |
| Single-level index | $\lceil \log_2(\text{index blocks}) \rceil + 1$ |
| Multi-level index | levels + 1, levels $= \lceil \log_{fo}(\text{entries}) \rceil$ |
| B+ internal order | $p P_b + (p-1)K \le B$ |
| B+ leaf order | $p(K + P_r) + P_b \le B$ |
| B-tree order | $p P_b + (p-1)(K + P_r) \le B$ |

## Warehousing

| Quantity | Formula |
|---|---|
| Cuboids, no hierarchies | $2^n$ |
| Cuboids with $L_i$ levels per dimension | $\prod (L_i + 1)$ |
| `ROLLUP` over $n$ columns | $n + 1$ groupings |
