---
title: SQL
tags: important, pyq
time: 3 hrs
papers: CS, DA
summary: Logical evaluation order, GROUP BY/HAVING, NULL semantics, subqueries (IN, EXISTS, ALL, ANY), joins, set operations and window functions.
---

# SQL

Most SQL questions give a small table and a query and ask how many rows come back. The two things that decide those questions are **evaluation order** and **NULL handling**.

## Logical evaluation order

```
FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT
```

So:

- `WHERE` can't use aggregates (it runs before grouping). `HAVING` can.
- A column alias from `SELECT` isn't visible in `WHERE`.
- Every non-aggregated column in `SELECT` must be in `GROUP BY` (standard SQL).

## NULLs

- Any comparison with NULL (`=`, `<>`, `<`, …) is **UNKNOWN**, not true or false. `WHERE` keeps only TRUE rows.
- Use `IS NULL` / `IS NOT NULL`.
- Three-valued logic: `TRUE AND UNKNOWN = UNKNOWN`, `FALSE AND UNKNOWN = FALSE`, `TRUE OR UNKNOWN = TRUE`.
- Aggregates ignore NULLs, except `COUNT(*)`. `COUNT(col)` counts non-NULL values. `AVG` = sum of non-NULLs / count of non-NULLs.
- `GROUP BY` puts all NULLs in one group.

> [!WARNING]
> `x NOT IN (subquery)` returns **no rows** if the subquery produces even one NULL, because `x <> NULL` is UNKNOWN. `NOT EXISTS` doesn't have this problem. This shows up in GATE more often than you'd expect.

## Subqueries

- `IN`: membership.
- `EXISTS`: true if the subquery returns at least one row. Usually correlated.
- `> ALL (S)`: greater than every value in S. If S is empty, it's **true**.
- `> ANY (S)` (or `SOME`): greater than at least one. If S is empty, it's **false**.
- `= ANY` is the same as `IN`. `<> ALL` is the same as `NOT IN`.

**Correlated subquery** — runs once per outer row:

```sql
-- employees earning more than their department's average
SELECT e.name
FROM emp e
WHERE e.salary > (SELECT AVG(salary) FROM emp WHERE dept = e.dept);
```

**"For all" with double NOT EXISTS** (the SQL version of division):

```sql
-- students enrolled in every course
SELECT s.id FROM student s
WHERE NOT EXISTS (
  SELECT c.id FROM course c
  WHERE NOT EXISTS (
    SELECT * FROM enrolled e WHERE e.sid = s.id AND e.cid = c.id
  )
);
```

Read it as: "there's no course this student isn't enrolled in".

## Joins

- `INNER JOIN`: matching rows only.
- `LEFT JOIN`: all left rows; unmatched right columns are NULL.
- A `WHERE` condition on the right table after a `LEFT JOIN` (e.g. `WHERE r.x = 5`) filters out the NULL rows and silently turns it into an inner join. Put the condition in the `ON` clause instead if you want to keep unmatched rows.

## Set operations

`UNION`, `INTERSECT`, `EXCEPT` remove duplicates. `UNION ALL` keeps them. SQL tables are **multisets** by default — `SELECT` doesn't remove duplicates unless you say `DISTINCT`. This differs from relational algebra.

## Window functions

Aggregate without collapsing rows:

```sql
SELECT name, dept, salary,
       RANK()       OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS drnk,
       AVG(salary)  OVER (PARTITION BY dept)                      AS dept_avg
FROM emp;
```

For salaries 100, 100, 90: `RANK` gives 1, 1, 3; `DENSE_RANK` gives 1, 1, 2; `ROW_NUMBER` gives 1, 2, 3.

## Worked example

`T(a, b)` contains (1, NULL), (2, 3), (NULL, 3), (4, 5).

- `SELECT COUNT(*) FROM T` → 4
- `SELECT COUNT(a) FROM T` → 3
- `SELECT COUNT(DISTINCT b) FROM T` → 2
- `SELECT * FROM T WHERE b = 3 OR a = 1` → (2,3), (NULL,3), (1,NULL): 3 rows
- `SELECT * FROM T WHERE a NOT IN (SELECT b FROM T)` → 0 rows (the subquery contains NULL)

## Quick check

1. `SELECT AVG(x)` over values 10, NULL, 20?
2. What does `WHERE salary > ALL (SELECT salary FROM emp WHERE dept = 'X')` return if department X has no employees?
3. Can `HAVING` be used without `GROUP BY`?

<details>
<summary>Answers</summary>

1. 15.
2. Every row with a non-NULL salary — `> ALL` of an empty set is true.
3. Yes; the whole table is treated as one group.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [sql](https://gateoverflow.in/tag/sql). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Databases page](https://gateoverflow.in/subject/databases).
