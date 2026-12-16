---
title: Functions, Scope & Recursion in Python
tags: important, pyq
time: 2 hrs
papers: DA
summary: Passing object references, mutable default arguments, LEGB scope with global and nonlocal, closures and late binding in lambdas, generators, map/filter, and recursion.
---

# Functions, Scope & Recursion in Python

## How arguments are passed

Python passes **references to objects**. A function can change a mutable argument in place, but rebinding the parameter name doesn't affect the caller.

```python
def mod(l):
    l.append(9)   # changes the caller's list
    l = [0]       # rebinds the local name only
    return l

L = [1]
print(mod(L), L)   # [0] [1, 9]
```

## Mutable default arguments

Default values are evaluated **once**, when the function is defined.

```python
def f(x, l=[]):
    l.append(x)
    return l

print(f(1), f(2))   # [1, 2] [1, 2]  — same list both times
```

The usual fix:

```python
def g(x, l=None):
    if l is None:
        l = []
    l.append(x)
    return l
```

## Scope: LEGB

A name is looked up in **L**ocal, then **E**nclosing function, then **G**lobal, then **B**uilt-in scope.

If a function assigns to a name anywhere in its body, that name is local for the **whole** function:

```python
y = 5
def z():
    y += 1     # UnboundLocalError: y is local here but not yet assigned
```

- `global y` makes assignments go to the module-level `y`.
- `nonlocal y` makes assignments go to the nearest enclosing function's `y`.

```python
x = 10
def h():
    x = 20
    def k():
        nonlocal x
        x += 1
        return x
    return k()

print(h(), x)   # 21 10
```

## Closures

An inner function remembers variables from the enclosing function even after it returns.

```python
def counter():
    c = 0
    def inc():
        nonlocal c
        c += 1
        return c
    return inc

i = counter()
i(); i()
print(i())   # 3
```

**Late binding:** a closure looks up the variable when it's **called**, not when it's created.

```python
fs = [lambda: i for i in range(3)]
[f() for f in fs]          # [2, 2, 2]

fs = [lambda i=i: i for i in range(3)]
[f() for f in fs]          # [0, 1, 2]  — default captures the current value
```

## Argument kinds

```python
def kw(a, b=2, *args, **kwargs):
    return a, b, args, kwargs

kw(1, 3, 4, 5, x=6)   # (1, 3, (4, 5), {'x': 6})
```

Positional arguments fill `a` and `b` first; the rest go into the tuple `args`; keyword arguments with no matching parameter go into the dict `kwargs`.

## Generators, map and filter

```python
def gen(n):
    for i in range(n):
        yield i * i

list(gen(4))   # [0, 1, 4, 9]
sum(gen(4))    # 14
```

A generator produces values lazily and can be consumed only once.

```python
list(map(lambda x: x * 2, [1, 2, 3]))        # [2, 4, 6]
list(filter(lambda x: x % 2, [1, 2, 3, 4]))  # [1, 3]
```

## Recursion

Same ideas as in C: write the call tree, run code before the recursive call on the way down and code after it on the way back up. Python's default recursion limit is about 1000 frames, so deep recursion raises `RecursionError`.

```python
def r(n):
    return 1 if n <= 1 else n * r(n - 1)

r(5)   # 120
```

## Quick check

1. What does `def f(a, l=[]): l.append(a); return len(l)` give for `f(1) + f(1)`?
2. Why does `y += 1` inside a function fail when `y` is only a global?
3. `[f(2) for f in [lambda x: x * i for i in range(3)]]`?

<details>
<summary>Answers</summary>

1. The default list is shared: `f(1)` returns 1, the second returns 2. Total 3.
2. The assignment makes `y` local for the whole function, and it's read before being assigned.
3. Late binding: every lambda sees `i = 2`, so `[4, 4, 4]`.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Programming in Python page](https://gateoverflow.in/subject/programming-in-c/programming/programming-in-python). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
