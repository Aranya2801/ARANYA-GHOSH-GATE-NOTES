---
title: Data Warehousing & OLAP
tags: conceptual
time: 1.5–2 hrs
papers: DA
summary: OLTP vs OLAP, star and snowflake schemas, fact and dimension tables, concept hierarchies, cube operations (roll-up, drill-down, slice, dice, pivot) and cuboid counting.
---

# Data Warehousing & OLAP

Only in the DA syllabus. It's mostly definitions plus one recurring numerical (counting cuboids), so it's a cheap section to secure.

## OLTP vs OLAP

| | OLTP | OLAP / warehouse |
|---|---|---|
| Purpose | day-to-day transactions | analysis, reporting |
| Data | current, detailed | historical, summarized |
| Schema | normalized (3NF) | denormalized (star/snowflake) |
| Queries | short reads/writes on few rows | complex aggregates over many rows |
| Updates | frequent | periodic batch loads |

A warehouse is **subject-oriented, integrated, time-variant and non-volatile** (Inmon's definition). Data gets there via **ETL**: extract, transform (clean, integrate), load.

## Schemas

- **Fact table:** numeric measures (sales amount, quantity) plus foreign keys to dimensions. Usually huge.
- **Dimension tables:** descriptive context (time, product, store, customer).
- **Star schema:** one fact table, denormalized dimension tables directly around it. Fewer joins, faster queries.
- **Snowflake schema:** dimensions normalized into sub-tables (product → category → department). Less redundancy, more joins.
- **Fact constellation (galaxy):** several fact tables sharing dimensions.

Measures can be **additive** (sum over every dimension — sales), **semi-additive** (some dimensions — account balance can't be summed over time), or **non-additive** (ratios, averages).

## Concept hierarchies

day < month < quarter < year; city < state < country. Roll-up climbs the hierarchy.

## OLAP operations

| Operation | What it does |
|---|---|
| Roll-up | aggregate up a hierarchy (city → country) or drop a dimension |
| Drill-down | the reverse: more detail (year → quarter) |
| Slice | fix one dimension to a single value → a sub-cube with one fewer dimension |
| Dice | select ranges on two or more dimensions → a smaller sub-cube |
| Pivot | rotate the axes for a different view |

MOLAP stores pre-computed cubes in arrays; ROLAP uses relational tables; HOLAP mixes both.

## Counting cuboids

For an $n$-dimensional cube **without** hierarchies, there are $2^n$ cuboids (every subset of the dimensions, from the base cuboid down to the apex — the grand total).

With hierarchies, where dimension $i$ has $L_i$ levels (not counting "all"):

$$
\text{total cuboids} = \prod_{i=1}^{n} (L_i + 1)
$$

Example: time (day, month, year), location (city, country), product (item). $(3+1)(2+1)(1+1) = 24$ cuboids.

`GROUP BY CUBE(a, b, c)` produces all $2^3 = 8$ groupings; `ROLLUP(a, b, c)` produces only the 4 prefixes: $(a,b,c), (a,b), (a), ()$.

## Quick check

1. Cuboids for a 4-dimensional cube with no hierarchies?
2. Which operation turns a 3-D cube (time, item, location) into a 2-D one by fixing time = Q1?
3. Star vs snowflake: which needs more joins?

<details>
<summary>Answers</summary>

1. 16.
2. Slice.
3. Snowflake.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Databases page](https://gateoverflow.in/subject/databases). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
