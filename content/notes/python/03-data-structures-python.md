---
title: Data Structures in Python
tags: important, conceptual
time: 2 hrs
papers: DA
summary: Lists as stacks, deque as a queue, heapq as a min-heap, dicts and sets as hash tables, bisect for binary search, a linked list and a BST in Python, and the time cost of common operations.
---

# Data Structures in Python

The DA syllabus lists stacks, queues, linked lists, trees and hash tables, and the questions are often written in Python. The theory is in the Algorithms notes; this page is about how each one looks in Python and what it costs.

## Cost of common operations

| Operation | Cost |
|---|---|
| `list.append(x)`, `list.pop()` | $O(1)$ amortised |
| `list.insert(0, x)`, `list.pop(0)` | $O(n)$ |
| `x in list` | $O(n)$ |
| `list[i]` | $O(1)$ |
| `deque.append`, `deque.popleft` | $O(1)$ |
| `x in set`, `d[key]` | $O(1)$ average |
| `heapq.heappush`, `heapq.heappop` | $O(\log n)$ |
| `heapq.heapify` | $O(n)$ |
| `sorted(l)`, `l.sort()` | $O(n \log n)$ |

## Stack

A list used at its end:

```python
s = []
s.append(1); s.append(2)
s.pop()      # 2  (last in, first out)
```

Balanced brackets check: push on `(`, pop on `)`. The string is balanced if you never pop from an empty stack and the stack is empty at the end.

## Queue

Use `collections.deque`; `list.pop(0)` is $O(n)$.

```python
from collections import deque
q = deque([1, 2])
q.append(3)
q.popleft()  # 1  (first in, first out)
```

BFS uses a deque in exactly this way.

## Heap (priority queue)

`heapq` keeps a list as a **min**-heap: `h[0]` is always the smallest.

```python
import heapq
h = [5, 1, 4]
heapq.heapify(h)
heapq.heappush(h, 0)
heapq.heappop(h)   # 0
h[0]               # 1
```

For a max-heap, push negated values.

## Hash tables: dict and set

```python
d = {'a': 1}
d.get('b', 0)                 # 0 instead of KeyError
d.setdefault('c', []).append(1)

from collections import Counter, defaultdict
Counter('banana').most_common(1)   # [('a', 3)]

dd = defaultdict(int)
for ch in 'aab':
    dd[ch] += 1                    # {'a': 2, 'b': 1}
```

- Keys must be **hashable** (immutable): tuples and strings are fine, lists aren't (`TypeError: unhashable type`).
- Set algebra: `&` intersection, `|` union, `-` difference.
- Don't add or delete keys while iterating over a dict directly; iterate over `list(d)` instead.

## Binary search

```python
import bisect
a = [1, 3, 5, 7]
bisect.bisect_left(a, 5)    # 2  first position where 5 could go
bisect.bisect_right(a, 5)   # 3  position after the existing 5s
```

Hand-written version:

```python
def bsearch(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
```

## Linked list

```python
class Node:
    def __init__(self, val, nxt=None):
        self.val, self.next = val, nxt

def reverse(head):
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next
    return prev
```

The tuple assignment evaluates the whole right side first, then assigns left to right, so the three pointer updates happen safely in one line.

## Binary search tree

```python
class BST:
    def __init__(self, key):
        self.key, self.left, self.right = key, None, None

def insert(root, key):
    if root is None:
        return BST(key)
    if key < root.key:
        root.left = insert(root.left, key)
    else:
        root.right = insert(root.right, key)
    return root

def inorder(root):
    return inorder(root.left) + [root.key] + inorder(root.right) if root else []
```

Inorder traversal of a BST gives the keys in sorted order.

## Quick check

1. Why use `deque` instead of a list for a queue?
2. `h = [3, 1, 2]; heapq.heapify(h); print(h[0])`?
3. Can a list be a dict key? A tuple of ints?

<details>
<summary>Answers</summary>

1. `list.pop(0)` shifts every element, $O(n)$; `deque.popleft()` is $O(1)$.
2. 1.
3. No (lists are mutable, so unhashable). Yes.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Programming in Python page](https://gateoverflow.in/subject/programming-in-c/programming/programming-in-python). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
