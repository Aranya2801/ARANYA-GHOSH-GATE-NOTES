---
title: Sorting & Searching
tags: important, pyq
time: 3 hrs
papers: CS, DA
summary: Comparison sorts and their best/worst cases, stability and in-place properties, the n log n lower bound, linear-time sorts, selection and binary search.
---

# Sorting & Searching

## The comparison table

| Algorithm | Best | Average | Worst | Extra space | Stable | In-place |
|---|---|---|---|---|---|---|
| Bubble (with early exit) | $n$ | $n^2$ | $n^2$ | $1$ | yes | yes |
| Selection | $n^2$ | $n^2$ | $n^2$ | $1$ | no | yes |
| Insertion | $n$ | $n^2$ | $n^2$ | $1$ | yes | yes |
| Merge | $n\log n$ | $n\log n$ | $n\log n$ | $n$ | yes | no |
| Quick | $n\log n$ | $n\log n$ | $n^2$ | $\log n$ (stack) | no | yes |
| Heap | $n\log n$ | $n\log n$ | $n\log n$ | $1$ | no | yes |
| Counting | $n+k$ | $n+k$ | $n+k$ | $n+k$ | yes | no |
| Radix ($d$ digits) | $d(n+b)$ | $d(n+b)$ | $d(n+b)$ | $n+b$ | yes | no |

Things that get asked:

- **Selection sort** does the fewest swaps: $O(n)$. Useful when writes are expensive.
- **Insertion sort** runs in $O(n + I)$ where $I$ is the number of inversions. Great for nearly sorted data.
- Number of swaps in bubble sort = number of inversions.
- **Merge sort** comparisons in the worst case for $n = 2^k$: $n\log n - n + 1$. Merging two sorted lists of sizes $m$ and $n$ needs at most $m + n - 1$ comparisons.

## Quicksort

- Worst case $\Theta(n^2)$ when the pivot is always the min or max — e.g. first-element pivot on already-sorted input, or all elements equal with a naive (Lomuto) partition.
- Any split with a constant fraction, even 1:99, still gives $\Theta(n\log n)$ (recursion depth $\log_{100/99} n$).
- Randomized quicksort: expected $\Theta(n\log n)$ on every input. Expected comparisons $\approx 1.39\,n\log_2 n$.
- Lomuto partition does about $n$ swaps per pass; Hoare does fewer.

## Heapsort and heaps

Build-heap is $O(n)$, not $O(n\log n)$ — most nodes are near the bottom. Then $n$ extract-max operations at $O(\log n)$ each. More on heaps in the data structures note.

## The lower bound

Any comparison sort needs $\Omega(n\log n)$ comparisons in the worst case: the decision tree has at least $n!$ leaves, so its height is at least $\log_2(n!) = \Theta(n\log n)$.

This is why counting/radix/bucket sorts can beat it — they don't compare elements.

## Linear-time sorts

- **Counting sort:** for integers in $[0, k]$. $O(n + k)$. Stable if you fill the output from right to left.
- **Radix sort:** sort by each digit from least to most significant using a stable sort. $n$ numbers up to $n^c$ in base $n$ take $c$ passes: $O(cn)$.
- **Bucket sort:** $O(n)$ expected for uniformly distributed input.

## Selection (k-th smallest)

- Quickselect: expected $O(n)$, worst $O(n^2)$.
- Median of medians (groups of 5): worst case $O(n)$. Recurrence $T(n) \le T(n/5) + T(7n/10) + O(n)$; since $1/5 + 7/10 < 1$ it's linear.
- Finding min and max together: $\lceil 3n/2 \rceil - 2$ comparisons (pair them up).
- Second largest: $n + \lceil \log_2 n \rceil - 2$ comparisons (tournament).

## Binary search

```python
def lower_bound(a, x):
    # first index i with a[i] >= x
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid
    return lo
```

- $O(\log n)$ on a sorted **array**. On a linked list you lose random access, so it's $O(n)$.
- Number of comparisons in the worst case: $\lfloor \log_2 n \rfloor + 1$.
- Searching a rotated sorted array, finding a peak, and "binary search on the answer" are all the same idea: find a monotone predicate.

## Quick check

1. Which sort is best for an array where each element is at most $k$ positions from its sorted position?
2. Worst-case comparisons for merge sort on 8 elements?
3. Is heap sort stable?

<details>
<summary>Answers</summary>

1. Insertion sort, $O(nk)$ (or a min-heap of size $k+1$ for $O(n \log k)$).
2. $8 \cdot 3 - 8 + 1 = 17$.
3. No.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [sorting](https://gateoverflow.in/tag/sorting). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Algorithms page](https://gateoverflow.in/subject/algorithms).
