# Practice — Programming in Python

## Q1 · NAT · 1 mark · Python Basics & Data Types
What does `print(-17 // 5 + -17 % 5)` print?

**Answer:** -1

**Solution:** Floor division: $-17 // 5 = -4$ (rounds toward −∞). Then $-17 \% 5 = -17 - (-4)(5) = 3$. $-4 + 3 = -1$.

## Q2 · MCQ · 1 mark · Python Basics & Data Types
What is printed?

```python
m = [[0] * 2] * 2
m[1][0] = 7
print(m)
```

- (A) `[[0, 0], [7, 0]]`
- (B) `[[7, 0], [7, 0]]`
- (C) `[[7, 7], [0, 0]]`
- (D) It raises an error

**Answer:** B

**Solution:** `[[0] * 2] * 2` holds two references to the same inner list, so changing it through either row shows up in both.

## Q3 · NAT · 1 mark · Python Basics & Data Types
What is `len(s[2:9:3])` for `s = "abcdefghijk"`?

**Answer:** 3

**Solution:** Indices 2, 5, 8 (9 is excluded): `'cfi'`, length 3.

## Q4 · NAT · 2 marks · Functions, Scope & Recursion in Python
What does this print?

```python
def f(x, acc=[]):
    acc.append(x)
    return sum(acc)

print(f(1) + f(2) + f(3))
```

**Answer:** 10

**Solution:** The default list is shared between calls. `f(1)` returns 1, `f(2)` returns $1 + 2 = 3$, `f(3)` returns $1 + 2 + 3 = 6$. Total $1 + 3 + 6 = 10$.

## Q5 · MCQ · 1 mark · Functions, Scope & Recursion in Python
What does `print([f() for f in [lambda: i * 10 for i in range(3)]])` print?

- (A) `[0, 10, 20]`
- (B) `[20, 20, 20]`
- (C) `[0, 0, 0]`
- (D) It raises a NameError

**Answer:** B

**Solution:** Each lambda looks up `i` when it's called, after the loop has finished with `i = 2`.

## Q6 · NAT · 2 marks · Functions, Scope & Recursion in Python
What does `print(g(5))` print?

```python
def g(n):
    if n <= 1:
        return n
    return g(n - 1) + g(n - 2) + 1
```

**Answer:** 12

**Solution:** Build up from the base cases: $g(0) = 0$, $g(1) = 1$, $g(2) = 1 + 0 + 1 = 2$, $g(3) = 2 + 1 + 1 = 4$, $g(4) = 4 + 2 + 1 = 7$, $g(5) = 7 + 4 + 1 = 12$.

## Q7 · NAT · 1 mark · Data Structures in Python
After running

```python
import heapq
h = []
for x in [8, 3, 5, 1, 9]:
    heapq.heappush(h, x)
heapq.heappop(h)
heapq.heappop(h)
```

what is `h[0]`?

**Answer:** 5

**Solution:** The heap is a min-heap. The two pops remove 1 and 3, so the smallest remaining value is 5.
