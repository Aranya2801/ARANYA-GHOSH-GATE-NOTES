# Practice — Databases & Warehousing

## Q1 · MCQ · 2 marks · Functional Dependencies & Normalization
$R(A, B, C, D)$ with FDs $A \to B$, $B \to C$, $C \to D$, $D \to A$. The candidate keys are

- (A) only $A$
- (B) $A$ and $D$
- (C) $A$, $B$, $C$ and $D$
- (D) $AB$ and $CD$

**Answer:** C

**Solution:** The FDs form a cycle, so the closure of any single attribute is $ABCD$. Each single attribute is therefore a (minimal) key.

## Q2 · MCQ · 2 marks · Functional Dependencies & Normalization
$R(A, B, C)$ with $AB \to C$ and $C \to A$. The highest normal form of $R$ is

- (A) 1NF
- (B) 2NF
- (C) 3NF
- (D) BCNF

**Answer:** C

**Solution:** Candidate keys: $AB$ and $BC$, so all attributes are prime. $C \to A$ violates BCNF ($C$ isn't a superkey) but satisfies 3NF since $A$ is prime.

## Q3 · MCQ · 2 marks · Transactions & Serializability
Schedule: `r1(A) r2(B) w2(A) w1(B)`. Which is true?

- (A) Conflict serializable, equivalent to T1 T2
- (B) Conflict serializable, equivalent to T2 T1
- (C) Not conflict serializable
- (D) Serial

**Answer:** C

**Solution:** `r1(A)` before `w2(A)` gives T1 → T2. `r2(B)` before `w1(B)` gives T2 → T1. The precedence graph has a cycle.

## Q4 · NAT · 1 mark · SQL
Table `T(a)` holds 10, 20, NULL, 30. What does `SELECT AVG(a) FROM T` return?

**Answer:** 20

**Solution:** NULLs are ignored: $(10 + 20 + 30)/3 = 20$. (`SUM(a)/COUNT(*)` would give 15.)

## Q5 · NAT · 2 marks · File Organization, Indexing & B+ Trees
Block size 1024 bytes, key 10 bytes, block pointer 6 bytes. What is the maximum order (max children) of a B+ tree internal node?

**Answer:** 64

**Solution:** $6p + 10(p - 1) \le 1024 \Rightarrow 16p \le 1034 \Rightarrow p = 64$.

## Q6 · NAT · 1 mark · ER Model, Keys & Relational Algebra
$R$ has attributes $A, B, C, D, E$ and $AB$ is its only candidate key. How many superkeys does $R$ have?

**Answer:** 8

**Solution:** Every superkey contains $AB$; the other 3 attributes can be in or out: $2^3 = 8$.

## Q7 · NAT · 1 mark · Data Warehousing & OLAP
A data cube has dimensions time (levels: day, month, year), location (city, country) and product (item, category). How many cuboids does the full cube lattice contain?

**Answer:** 36

**Solution:** $\prod (L_i + 1) = (3 + 1)(2 + 1)(2 + 1) = 36$.
