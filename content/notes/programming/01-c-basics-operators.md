---
title: C Basics & Operators
tags: important, pyq
time: 2 hrs
papers: CS
summary: Integer division and remainder with negatives, precedence and associativity, short-circuit evaluation, the comma operator, signed/unsigned mixing, bit shifts and switch fall-through.
---

# C Basics & Operators

## Integer division and `%`

Since C99, integer division **truncates toward zero**, and `a % b` has the sign of `a`.

| Expression | Value |
|---|---|
| `10 / 3` | 3 |
| `10 % 3` | 1 |
| `-10 / 3` | −3 |
| `-10 % 3` | −1 |
| `10 / -3` | −3 |
| `10 % -3` | 1 |

Identity that always holds: `(a / b) * b + a % b == a`.

## Precedence (high to low, the ones GATE uses)

| Level | Operators | Associativity |
|---|---|---|
| Postfix | `()` `[]` `->` `.` `x++` `x--` | left to right |
| Unary | `++x` `--x` `!` `~` `-` `*` `&` `sizeof` casts | right to left |
| Multiplicative | `*` `/` `%` | left to right |
| Additive | `+` `-` | left to right |
| Shift | `<<` `>>` | left to right |
| Relational | `<` `<=` `>` `>=` | left to right |
| Equality | `==` `!=` | left to right |
| Bitwise | `&` then `^` then `\|` | left to right |
| Logical | `&&` then `\|\|` | left to right |
| Conditional | `?:` | right to left |
| Assignment | `=` `+=` … | right to left |
| Comma | `,` | left to right |

Traps:

- `5 > 3 > 1` is `(5 > 3) > 1` = `1 > 1` = **0**.
- `a & b == c` is `a & (b == c)`: `==` binds tighter than `&`.
- `*p++` is `*(p++)`: read `*p`, then move `p`. `(*p)++` increments the value.

## Short-circuit evaluation

`&&` stops at the first false operand, `||` at the first true one. Side effects in the skipped part never happen.

```c
int m = 1, n = 0;
if (m || ++n) { }
/* n is still 0: ++n never ran */
```

GATE likes `fork()` or `++` inside `&&`/`||`; trace which operands actually run.

## Comma operator

Evaluates left, discards it, then evaluates right; the value is the right operand.

```c
int k = 0;
k = (k++, k + 10);   /* k++ makes k 1, then k + 10 = 11 */
```

## Undefined behaviour

Modifying a variable twice between sequence points, or reading it while modifying it, is undefined: `i = i++;` or `i++ + ++i`. If a GATE option says "compiler dependent" or "undefined", this is when it's right.

## Signed and unsigned

When an `int` meets an `unsigned int`, the `int` is converted to `unsigned`.

```c
printf("%d", -1 < (unsigned)1);   /* prints 0: -1 becomes 4294967295 */
unsigned u = 0;  u - 1;            /* 4294967295 with 32-bit unsigned */
```

`char` may be signed or unsigned depending on the compiler. With signed 8-bit `char`, `char c = 255;` stores −1.

## Shifts

- `x << k` multiplies by $2^k$ (if it doesn't overflow).
- `x >> k` divides by $2^k$ for non-negative `x`. For negative signed values the result is implementation-defined (usually arithmetic shift).

`7 >> 1` = 3, `7 << 2` = 28.

## `switch` fall-through

Without `break`, execution continues into the next `case`.

```c
switch (2) {
  case 1: printf("1");
  case 2: printf("2");
  case 3: printf("3"); break;
  default: printf("d");
}
/* prints 23 */
```

## Loops: counting iterations

```c
for (i = 0; i < n; i++)
    for (j = i; j < n; j++)
        count++;
```

runs $n + (n-1) + \dots + 1 = \dfrac{n(n+1)}{2}$ times. For $n = 5$, 15.

## Quick check

1. `printf("%d", -7 % 3);`
2. `int x = 0; int y = (x++ && x++);` What are `x` and `y`?
3. `printf("%d", 3 + 4 * 2 > 10 == 1);`

<details>
<summary>Answers</summary>

1. −1.
2. `x++` yields 0, so `&&` stops: `x` = 1, `y` = 0.
3. `3 + 8 = 11`, `11 > 10` = 1, `1 == 1` = 1. Prints 1.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [programming-in-c](https://gateoverflow.in/tag/programming-in-c), [output](https://gateoverflow.in/tag/output). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Programming in C page](https://gateoverflow.in/subject/programming-in-c/programming/programming-in-c).
