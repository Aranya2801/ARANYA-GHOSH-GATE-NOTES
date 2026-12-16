---
title: DBMS short notes (handwritten, digital copy)
subject: Databases
papers: [CS, DA]
author: Anjali Chauhan (GATE CS AIR 13), shared with permission
pages: 26
transcribed: 2026-12-16
---

# DBMS short notes

> Handwritten by **Anjali Chauhan** (GATE CS AIR 13) and shared here with her permission. Her free resources: [YouTube](https://www.youtube.com/@anjc24) · [LinkedIn](https://www.linkedin.com/in/anjali-chauhan24/) · [GATE CSE free resources sheet](https://docs.google.com/spreadsheets/d/1As59CVH3AVzfKhK0t_Aw3rmF6RY9i2E-e0q2r349LwA/edit). Typed up by Aranya Ghosh.

Typed copy of Anjali's 26-page handwritten DBMS notebook (notebook pages 053 onwards). The scanned pages are in [`pages/`](pages/). Diagrams are described in words. Where the notebook has a slip, the line stays and a "Transcriber's note" follows it. There is also a typeset [PDF](dbms-short-notes.pdf) and a [Word copy](dbms-short-notes.docx) of this page.

## File organization and indexing

*(page 053)*

DB → files → records → data. This is the DB hierarchy (stored in this order).

Spanned strategy: allows storage of partial parts of a record.

- Space efficient
- Time inefficient
- Variable-length records

Unspanned strategy: doesn't allow partial parts of a record.

- Space inefficient
- Time efficient
- Fixed-length records

Organization of records in a file:

- Ordered: stored in order of some key.
  - Binary search.
  - Insertion is expensive.
  - In practice, RDBMSs use ordered organization.
- Unordered: no order is maintained.
  - Linear search.
  - Insertion is cheap.

## Index

*(page 054)*

An ordered file with 2 fields: index key and pointer (| Key | Ptr | →).

Classification:

- Single level
  - Primary index (key + ordered)
  - Clustered index (non-key + ordered)
  - Secondary index (non-key/key + unordered)
- Multi-level
  - B-tree
  - B+ tree

Other classification:

- Sparse index: has index records only for some key values, not all.
  - #iRec = #blocks
  - Pointers used are block pointers.
- *(page 055)* Dense index: has an index record for every key value.
  - #iRec = #entries
  - Provides logical ordering (data is logically ordered but physically unordered).
  - Record pointers are used.

### Primary index (PK + ordered)

Created on the PK of the data, and the data is ordered on the PK as well. An index record is created for the first record (the anchor) of each block. (Sketch: index entries 1 and 5 pointing to the anchor records of two data blocks holding 1–4 and 5–8.)

- With $B$ data blocks: binary search on the data, access $=\log_2B$ (without index).
- With index, $B_i$ = number of index blocks: access time $=\log_2B_i+1$, when $B_i\ll B$.

Transcriber's note: the notebook writes the condition as "$B_i\ll B_i$"; it is $B_i\ll B$.

### Clustered index

*(page 056)*

Created on a non-key field of the data, and the data is also ordered on it.

- #iRec = #clusters (here clusters represent blocks).
- $B$ data blocks: $\log_2B$ without indexing.
- $B_i$ index blocks: $\log_2B_i+1$ with indexing.

### Secondary index

Dense index (#iRec = #entries).

- Access: $B$ (without index).
- Access: $\log_2B_i+1$ (with index).
- Gives logical ordering.

### Multilevel index

An index over an index.

- On the 1st level we apply indexing to get the 2nd level, on the 2nd level to get the 3rd, and so on until we reach one block.
- #iRec ($n$th level) = #blocks ($(n-1)$th level).
- Number of block accesses = #levels + 1.
- *(page 057)* From the second level onwards we build a primary index; the 1st level may be any type.

### B-tree

- An implementation of a multilevel index.
- A height-balanced $m$-way search tree.
- Each index block is one node: $np+(n-1)(K+P_r)\le B$ ($p$ = block pointer, $K$ = key, $P_r$ = record pointer, $B$ = block size).
- The same structure for leaf and internal nodes.

B-tree insertion: always insert in a leaf. For order $n$:

- min $\lceil n/2\rceil$ pointers, max $n$ pointers;
- min $\lceil n/2\rceil-1$ keys, max $(n-1)$ keys.

### B+ tree

- Leaf node: $n\times(K+P_r)+P_\text{next}\le B$
- Internal node: $np+(n-1)K\le B$
- The structure of internal and leaf nodes is different.
- *(page 058)* Splitting a leaf (by convention): $L\,|\,M\,|\,R$ splits into $L\,|\,M$ and $R$, with $M$ copied up to the parent and the left leaf linked to the right one.
- For internal nodes: same as the B-tree.

## Transactions and concurrency

A collection of operations is a transaction.

Transaction properties (ACID):

| Property | Meaning | Handled by |
|---|---|---|
| Atomicity | executed entirely or not at all | transaction manager |
| Consistency | correctness | user / programmer |
| Isolation | each transaction is unaware of the others | concurrency control |
| Durability | updates must be permanent | recovery manager |

Serial schedule: transactions run one after another without any interleaving.

- *(page 059)* A serial schedule is always consistent.
- Number of serial schedules: $n!$

Concurrent transactions: multiple transactions share CPU time; interleaving is allowed.

- Number of concurrent schedules: $\frac{(n_1+n_2+\dots+n_k)!}{n_1!\,n_2!\cdots n_k!}$
- Any concurrent schedule must be equivalent to some serial schedule to ensure consistency.

Problems due to concurrent schedules:

1. Lost update problem: the update of one transaction is written over by another transaction (WW).
2. Dirty read conflict: reading uncommitted data of another transaction (WR).
3. Unrepeatable read: if a transaction makes an update between two read operations of another transaction, it may lead to inconsistency (RW).
   - Reads of the same transaction are considered.

## Recoverability

*(page 060)*

1. Non-recoverable: $T_i$ and $T_j$ are two transactions, $T_j$ does a dirty read of $T_i$, and $T_j$ commits before $T_i$. Then it's not recoverable. (Example: $T_i$: R(A), W(A); $T_j$: R(A), W(A), commit; if $T_i$ then fails, $T_j$ can't be rolled back.)
2. Recoverable schedule: $T_i$ commits before $T_j$, so rollback is possible. (Same example with $T_i$'s commit before $T_j$'s.)
3. Cascading rollback: if a single transaction failure leads to the rollback or abort of more than one transaction, it's called cascading rollback. Time is wasted.
   - *(page 061)* If there is a dirty read, then there is always CR (cascading rollback).
4. Cascadeless schedule: no dirty reads are allowed.
   - Only allowed to read other variables before $T_i$ commits.
5. Strict schedule: values written by a transaction $T$ may be read or written by another transaction only after $T$ commits.

Decision chart:

- Dirty read? No → recoverable, cascadeless.
- Dirty read? Yes:
  - $T_j$ commits before $T_i$ → non-recoverable, cascading rollback.
  - $T_j$ commits after $T_i$ → recoverable, cascading rollback.
- Strict ⊂ cascadeless ⊂ recoverable.

## Serializability

If the effect of a schedule is the same as that of a serial schedule, it is serializable.

*(page 062)*

1. Conflict serializability: the schedule is conflict equivalent to a serial schedule (i.e. they have the same conflicts).
   - Two schedules can be compared only if they have the same set of transactions.
   - Draw the precedence graph.
   - Topological ordering gives the serial order.
   - If there is a cycle, it's not CS.
2. View serializability: two schedules $S_1$ and $S_2$ are view equivalent iff all views are the same:
   1. first read
   2. last write
   3. write–read
   
   CS ⊂ VS.

NOTE:

- V.S. is less powerful than C.S.
- Every CS is VS, but the converse is not true.
- A schedule that is not CS but is VS must have at least 1 blind write.

Transcriber's note: "less powerful" is as written. VS is the weaker (more general) condition, which is what the next two lines say.

*(page 063)* Checking a schedule — draw the precedence graph:

- No cycle: CS and VS, so serializable.
- Cycle: not CS.
  - No blind write: not CS, not VS, so not serializable.
  - Blind write: apply the view rules. Yes → not CS but VS, so serializable. No → not CS, not VS, so not serializable.

## Concurrency control

Data items have to be accessed in a mutually exclusive manner.

Lock modes:

1. Shared (L-S): read-only lock.
2. Exclusive (L-X): read-write lock.

Compatibility:

| | S | X |
|---|---|---|
| S | ✓ | ✗ |
| X | ✗ | ✗ |

### Lock-based protocols

*(page 064)*

1. Two-phase locking (2PL)
   - Guarantees serializability.
   - A transaction $T$ can request a lock on any data item in any mode until $T$ does its first unlock.
   - $T$ isn't allowed to request locks in its unlocking phase.
   - A $T_1\to T_2$ conflict pair can run under 2PL only if the lock point of $T_1$ comes before the lock point of $T_2$.
   - If schedule $S$ is not conflict serializable, $S$ can't run under 2PL.
   - If $S$ can run under 2PL, then $S$ is also conflict serializable, and the equivalent serial schedule follows the lock-point order.
   - 2PL ⊂ conflict serializable.

*(page 065)* Lock-upgrading 2PL: if transaction $T$ needs R(A) and W(A), it locks A in shared mode, does R(A), and before W(A) upgrades the lock to exclusive by requesting X(A).

- Advantage: a higher degree of concurrency.
- Treat 2PL as lock-upgrading by default.

Limitations of 2PL:

1. The 2PL restriction may form deadlock.
2. The 2PL restriction may lead to starvation.
3. The 2PL restriction isn't enough to avoid the irrecoverable problem, the cascading rollback problem and the lost update problem.

### Strict 2PL

- Basic 2PL: lock requests not allowed in the unlocking phase.
- Strict recoverable: all exclusive locks of $T$ must be held until commit/rollback.
- Guarantees conflict serializability; the equivalent serial order is the lock-point order.
- *(page 066)* Guarantees strict recoverability.
- Deadlock and starvation are possible.

### Rigorous 2PL

- Basic 2PL: lock requests not allowed in the unlocking phase.
- All locks of $T$ must be held until commit.
- Guarantees serializability; the equivalent serial schedule is the commit order.
- Guarantees strict recoverability.
- Not free from deadlock and starvation.

### Conservative 2PL

- A deadlock-free protocol.
- The transaction checks the availability of all data items first. If all are available, it locks them all before any R/W operation.
- Disadvantages: wasted resources, less concurrency, starvation can occur, not strict recoverable.

*(page 067)* Nested classes, from smallest to largest: serial schedules ⊂ rigorous ⊂ strict 2PL ⊂ basic 2PL ⊂ conflict serializable ⊂ view serializable ⊂ concurrent schedules.

## Timestamp ordering protocols

Timestamp of a transaction: a unique value the DBMS assigns to each transaction, in sequence.

- Concurrent execution must be equivalent to the serial order given by the timestamps.

*(page 068)* Thomas write rule, possible rollbacks ($T_1$ older than $T_2$):

| $T_2$ did | then $T_1$ does | Conflict | Result |
|---|---|---|---|
| W(A) | R(A) | WR | rollback $T_1$ |
| R(A) | W(A) | RW | rollback $T_1$ |
| W(A) | W(A) | WW | ignore $T_1$'s W(A) and continue executing $T_1$ |

## Relational algebra

*(page 069)*

Each RA query describes a step-by-step process for computing the answer (an "evaluation plan" or "procedure"). Relational algebra is a procedural language.

- Selection $\sigma$: "select rows".
- Projection $\pi$: "select columns".
- RA eliminates duplicates implicitly.

Set manipulation operators $\{\cup,\cap,-\}$: to use them on two relations $R$ and $S$, they must be compatible (same number of attributes, same domains of attributes).

Cartesian product ($\times$): $R\times S$ returns a relation containing all possible combinations of $R$ and $S$ tuples.

Join ($\bowtie_\text{condition}$): a Cartesian product followed by selection with a condition (the condition is a must).

*(page 070)* Example: $R\bowtie_{R.a=S.a}S=\sigma_{R.a=S.a}(R\times S)$

Natural join ($\bowtie$, no condition): a join where the condition by default is equality of the common attributes.

- (starred) If there are no common attributes, it returns the Cartesian product.

Division ($\div$): for relations $A(X,Y)$ and $B(Y)$ with domain$(B.Y)$ = domain$(A.Y)$, $A\div B$ is the set of $X$ values such that for every $Y$ value in $B$ there is a tuple in $A$. $(x,y)\div(y)\Rightarrow x$ for all $y$.

Query optimization: perform selection as early as possible.

## Relational calculus

RC only deals with the result of the query, not the procedure.

- *(page 071)* Unsafe query: a query that returns an infinite number of tuples.
- Relational calculus also eliminates duplicates.

## SQL

Order of evaluation:

1. FROM
2. WHERE
3. GROUP BY
4. HAVING
5. Expressions in SELECT
6. DISTINCT in SELECT
7. ORDER BY

- Execution happens one row at a time.
- SELECT … WHERE … operators: AND, OR, NOT, IN, NOT IN, BETWEEN … AND, NOT BETWEEN … AND, IS NULL, IS NOT NULL, LIKE '%', LIKE '_', <, <=, >, >=, <> (not equal to).
- Strings are in single quotes only.

*(page 072)* NOTE on NULL: not zero; unknown; not specified; incomparable with any constant; comparison with any relational operator returns FALSE.

Transcriber's note: in SQL, comparing with NULL gives UNKNOWN, which WHERE treats like false.

LIKE 'pattern': % means 0 or many characters, _ means a single character. Used to implement regular expressions.

ORDER BY sorts the rows: `ORDER BY a1 ASC, a2 DESC;`. If not mentioned, ASC is the default.

Set manipulation operators: UNION, INTERSECT, EXCEPT (set difference). The relations must be compatible, otherwise it's an error.

Aggregate functions:

- Ignore NULL values.
- COUNT(const) gives the number of rows.

*(page 093; the scan jumps from notebook page 072 to 093, so pages 073–092 aren't in this PDF)*

| Function | Works on |
|---|---|
| min(), max() | number, text, date |
| sum(), avg() | number |
| count() | any |

NOTE:

- Aggregate functions can't be used in WHERE or ORDER BY.
- An attribute and an aggregate function can't be used together in the SELECT clause without a GROUP BY clause, i.e. row functions and group functions can't be mixed.

Transcriber's note: WHERE can't use aggregates, but ORDER BY can (for example `ORDER BY COUNT(*)` in a grouped query).

GROUP BY and HAVING: used to compute aggregate functions on groups of rows. HAVING is a group qualifier, used to select groups.

- Every attribute in SELECT must appear in the GROUP BY clause, otherwise it's an error (a violation of 1NF).
- *(page 094)* HAVING contains either an aggregate function or an attribute that appears in the GROUP BY clause.
- Without GROUP BY, HAVING treats the whole relation as one group.
- If a grouping attribute contains NULL, all tuples with NULL form one group.

JOIN:

- `,` (comma) → Cartesian product.
- `… JOIN … ON …` → Cartesian product followed by the condition.
- `… NATURAL JOIN …` → performs a natural join.
- Also full outer join, left outer join, right outer join.

Nested query: a query within a query.

- If the inner query is independent of the outer query, it's much faster than a join, *(page 095)* since both tables need not be in main memory at the same time.

Correlated subquery: the inner query is evaluated once for each row of the outer query.

- The inner query depends on the outer query.
- Whenever the outer query's reference is used in the inner query, the two queries are said to be connected.

EXISTS operator: EXISTS(empty) = FALSE, EXISTS(result) = TRUE.

Set comparison operators:

- $x<\text{ANY}(a,b,c)$ means $(x<a$ or $x<b$ or $x<c)$.
- $x<\text{ALL}(a,b,c)$ means $(x<a$ and $x<b$ and $x<c)$.
- ALL(empty) → TRUE; ANY(empty) → FALSE.

## Schema refinement

*(page 096)*

Problems due to redundancy:

1. Repeated storage
2. Insertion problems
3. Update problems
4. Deletion problems

These are caused by FDs and solved with decomposition.

### Functional dependency

An FD $x\to y$: if any tuples agree on the value of $x$, they must agree on $y$.

- It is an integrity constraint that generalizes the idea of a key.
- An FD is trivial if the RHS is a subset of the LHS (RHS ⊆ LHS).

Properties of functional dependencies:

1. Reflexivity: if $y\subseteq x$, then $x\to y$ is a trivial FD.
2. Augmentation: if $x\to y$, then $xz\to yz$ is also valid.
3. Transitivity: if $x\to y$ and $y\to z$, then $x\to z$ is valid.
4. *(page 097)* Union: if $x\to z$ and $x\to y$, then $x\to yz$ is valid.
5. Decomposition: if $x\to yz$, then $x\to y$ and $x\to z$ are valid.

Closure set of FDs ($F^+$): the set of all FDs that can be derived from the given set $F$ using the properties above.

Attribute closure ($x^+$): the set of all attributes that can be determined from the given set $x$ of attributes. Example: $R(A,B,C)$, $F:\{A\to B, B\to C\}$, $A^+=\{A,B,C\}$.

Uses of attribute closure:

1. Additional functional dependencies: $x\to y$ holds if $x^+$ contains $y$.
2. Finding the keys of a relation.
3. Checking equivalence of FD sets.
4. Finding the minimal set of FDs.

*(page 098)* Keys of a relation:

- If $x^+$ contains all attributes of the relation, $x$ is a super key. If $x$ is minimal, it's a candidate key.
- Attributes that are part of a key are prime attributes.
- Independent attributes must always be part of the key.
- A relation with $N$ attributes has at most $(2^N-1)$ super keys.

Equivalence: two sets of FDs are equivalent only if $F^+=G^+$, i.e. (i) $F$ covers $G$ and (ii) $G$ covers $F$.

Minimal set of FDs. Step 1, minimize the LHS: for $AB\to C$,

- $A$ can be deleted if $A\in B^+$;
- $B$ can be deleted if $B\in A^+$.

A given set of FDs may have more than one minimal set, all logically the same.

The notebook scan ends here.
