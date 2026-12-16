# Programming in Python

## Numbers and operators

| Fact | Rule |
|---|---|
| `a // b` | floor (toward −∞): `-7 // 2` = −4 |
| `a % b` | sign of `b`: `-7 % 3` = 2 |
| `a / b` | always a float |
| `**` | right-associative, tighter than unary minus |
| `round(2.5)` | 2 (half to even) |
| `x and y`, `x or y` | return one of the operands |
| Falsy values | `0`, `0.0`, `''`, `[]`, `()`, `{}`, `set()`, `None`, `False` |

## Sequences

| Fact | Rule |
|---|---|
| `s[a:b:c]` | from `a` up to but not including `b`, step `c` |
| `s[::-1]` | reversed copy |
| `l[:]`, `list(l)`, `l.copy()` | shallow copy |
| `[[0]*n]*m` | m references to one row (trap) |
| `x = x + [v]` | new list |
| `x += [v]` | same list, extended |

## Functions and scope

| Fact | Rule |
|---|---|
| Lookup order | Local, Enclosing, Global, Built-in |
| Assignment anywhere in a function | the name is local for the whole function |
| `global x` / `nonlocal x` | assign to module-level / enclosing `x` |
| Default arguments | evaluated once, at definition |
| Closures | read variables at call time (late binding) |
| `*args`, `**kwargs` | extra positionals as a tuple, extra keywords as a dict |

## Costs

| Operation | Cost |
|---|---|
| `append`, `pop()` on a list | $O(1)$ amortised |
| `pop(0)`, `insert(0, x)` on a list | $O(n)$ |
| `deque.popleft()` | $O(1)$ |
| `in` on a set or dict | $O(1)$ average |
| `heappush`, `heappop` | $O(\log n)$ |
| `heapify` | $O(n)$ |
| `sort` | $O(n \log n)$ |
