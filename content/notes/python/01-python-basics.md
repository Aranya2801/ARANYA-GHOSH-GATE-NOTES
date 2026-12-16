---
title: Python Basics & Data Types
tags: important, pyq
time: 2 hrs
papers: DA
summary: Integer and float division with negatives, operator precedence, slicing, mutable vs immutable types, aliasing and copies, the list-of-lists trap, comprehensions and truthiness.
---

# Python Basics & Data Types

GATE DA asks Python "what does this print" questions. Most of them test one of the behaviours below.

## Division and remainder

`//` is **floor** division (rounds toward −∞), unlike C, which truncates toward 0. `%` has the sign of the divisor.

| Expression | Value |
|---|---|
| `7 // 2` | 3 |
| `-7 // 2` | −4 |
| `7 % 3` | 1 |
| `-7 % 3` | 2 |
| `7 / 2` | 3.5 (always a float) |

`a == (a // b) * b + a % b` still holds.

`round()` uses round-half-to-even: `round(2.5)` is 2, `round(3.5)` is 4.

## Operators

- `**` is right-associative and binds tighter than unary minus: `2 ** 3 ** 2` = $2^9$ = 512, and `-2 ** 2` = −4.
- Comparisons chain: `1 < x < 5` means `1 < x and x < 5`.
- `and` / `or` return one of their operands, not just `True`/`False`: `10 and 0` is 0, `0 or 'x'` is `'x'`.
- `0.1 + 0.2 == 0.3` is `False` (floating point).
- `1 == 1.0` is `True`. Strings and lists compare lexicographically: `'abc' < 'abd'`, `[1, 2] < [1, 3]`.

## Truthiness

False values: `0`, `0.0`, `''`, `[]`, `()`, `{}`, `set()`, `None`, `False`. Everything else is true, including `'0'` and `[0]`.

## Slicing

`s[start:stop:step]`. `stop` is excluded; negative indices count from the end; a slice never raises an index error.

```python
s = "GATE2027"
s[1:5]    # 'ATE2'
s[::-1]   # '7202ETAG'
s[-3:]    # '027'
s[::2]    # 'GT22'

l = list(range(10))
l[2:8:3]     # [2, 5]
l[-1:-4:-1]  # [9, 8, 7]
l[8:2]       # []  (step is +1, so nothing between 8 and 2)
```

## Mutable vs immutable

| Immutable | Mutable |
|---|---|
| `int`, `float`, `str`, `tuple`, `frozenset`, `bool` | `list`, `dict`, `set` |

Assigning a name never copies; it makes another reference to the same object.

```python
a = [1, 2, 3]
b = a          # same list
b.append(4)
print(a)       # [1, 2, 3, 4]

c = a[:]       # shallow copy (also list(a), a.copy())
c.append(5)    # a is unchanged
```

### `x = x + [4]` vs `x += [4]`

```python
x = [1, 2, 3]; y = x
x = x + [4]    # builds a new list; y is still [1, 2, 3]

x = [1, 2, 3]; y = x
x += [4]       # extends the same list in place; y is [1, 2, 3, 4]
```

### The list-of-lists trap

```python
m = [[0] * 3] * 3      # three references to ONE inner list
m[0][0] = 1
print(m)               # [[1, 0, 0], [1, 0, 0], [1, 0, 0]]

n = [[0] * 3 for _ in range(3)]   # three separate lists
n[0][0] = 1
print(n)               # [[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

Tuples can't be changed: `t[0] = 5` raises `TypeError`.

## Comprehensions

```python
[x * x for x in range(6) if x % 2 == 0]   # [0, 4, 16]
{x % 3 for x in range(10)}                # {0, 1, 2}
{k: k * k for k in range(3)}              # {0: 0, 1: 1, 2: 4}
```

## Handy built-ins

```python
list(zip([1, 2, 3], 'ab'))       # [(1, 'a'), (2, 'b')]  stops at the shorter one
list(enumerate('xy', start=1))   # [(1, 'x'), (2, 'y')]
sorted(['bb', 'a', 'ccc'], key=len)   # ['a', 'bb', 'ccc']
int('101', 2)                    # 5
len({1, 1, 2})                   # 2
```

## Quick check

1. `print(-9 // 4, -9 % 4)`
2. `a = [1, 2]; b = a; a = a + [3]; print(b)`
3. `print("python"[-2::-2])`

<details>
<summary>Answers</summary>

1. `-3 3`.
2. `[1, 2]`. `a + [3]` builds a new list and rebinds `a` only.
3. Index −2 is 'o' (position 4); stepping back by 2 gives positions 4, 2, 0: 'o', 't', 'p' → `otp`.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Programming in Python page](https://gateoverflow.in/subject/programming-in-c/programming/programming-in-python). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
