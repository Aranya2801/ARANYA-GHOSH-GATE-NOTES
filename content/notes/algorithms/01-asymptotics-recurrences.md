---
title: Asymptotics & Recurrences
tags: important, formula, pyq
time: 3 hrs
papers: CS, DA
summary: Big-O/Ω/Θ, comparing growth rates, loop analysis, the Master theorem, recursion trees and substitution.
---

# Asymptotics & Recurrences

## Notation

- $f = O(g)$: $f \le c\,g$ eventually (upper bound)
- $f = \Omega(g)$: $f \ge c\,g$ eventually (lower bound)
- $f = \Theta(g)$: both
- $f = o(g)$: $f/g \to 0$ (strictly smaller); $f = \omega(g)$: $f/g \to \infty$

Order to remember:

$$
1 < \log\log n < \log n < \sqrt{n} < n < n\log n < n^2 < n^3 < 2^n < n! < n^n
$$

Tricks for comparing:

- Take logs. $n^{\log n}$ vs $2^{\sqrt n}$: compare $\log^2 n$ with $\sqrt n$ — the second wins.
- $\log(n!) = \Theta(n \log n)$ (Stirling).
- $a^{\log_b n} = n^{\log_b a}$.
- $2^n$ and $3^n$ are **not** the same order. $\log_2 n$ and $\log_3 n$ **are** (they differ by a constant).
- $\sum_{i=1}^{n} 1/i = \Theta(\log n)$, $\sum_{i=1}^n i^k = \Theta(n^{k+1})$, $\sum_{i=0}^{\log n} 2^i = \Theta(n)$.

## Loop analysis

```c
for (i = 1; i <= n; i *= 2)        // log n iterations
    for (j = 1; j <= i; j++)       // i iterations
        count++;
```

Total $= 1 + 2 + 4 + \cdots + n = \Theta(n)$, not $n \log n$. The inner loop depends on $i$, so you have to sum, not multiply.

```c
for (i = 1; i <= n; i++)
    for (j = 1; j <= n; j += i)    // n/i iterations
        count++;
```

Total $= \sum n/i = \Theta(n \log n)$ (harmonic series).

## Master theorem

For $T(n) = a\,T(n/b) + f(n)$ with $a \ge 1$, $b > 1$. Compare $f(n)$ with $n^{\log_b a}$:

1. $f(n) = O(n^{\log_b a - \epsilon})$ → $T(n) = \Theta(n^{\log_b a})$
2. $f(n) = \Theta(n^{\log_b a} \log^k n)$, $k \ge 0$ → $T(n) = \Theta(n^{\log_b a} \log^{k+1} n)$
3. $f(n) = \Omega(n^{\log_b a + \epsilon})$ and $a f(n/b) \le c f(n)$ for some $c < 1$ → $T(n) = \Theta(f(n))$

| Recurrence | Answer | Where it shows up |
|---|---|---|
| $T(n) = T(n/2) + 1$ | $\Theta(\log n)$ | binary search |
| $T(n) = 2T(n/2) + n$ | $\Theta(n \log n)$ | merge sort |
| $T(n) = 2T(n/2) + 1$ | $\Theta(n)$ | tree traversal |
| $T(n) = 7T(n/2) + n^2$ | $\Theta(n^{\log_2 7})$ | Strassen |
| $T(n) = 3T(n/2) + n$ | $\Theta(n^{\log_2 3})$ | Karatsuba |
| $T(n) = 3T(n/4) + n\log n$ | $\Theta(n \log n)$ | case 3 ($\log_4 3 \approx 0.79$) |
| $T(n) = 2T(n/2) + n\log n$ | $\Theta(n\log^2 n)$ | extended case 2 |

> [!WARNING]
> $T(n) = 2T(n/2) + n/\log n$ doesn't fit any case of the basic Master theorem: $n/\log n$ is smaller than $n$ but not polynomially smaller. The answer is $\Theta(n \log\log n)$ — get it from a recursion tree.

## Recurrences the Master theorem doesn't cover

**Subtract-and-conquer:**

- $T(n) = T(n-1) + 1$ → $\Theta(n)$
- $T(n) = T(n-1) + n$ → $\Theta(n^2)$
- $T(n) = 2T(n-1) + 1$ → $\Theta(2^n)$ (Tower of Hanoi: exactly $2^n - 1$ moves)

**Uneven splits** — use a recursion tree:

- $T(n) = T(n/3) + T(2n/3) + n$: each level costs $\le n$, depth is $\log_{3/2} n$, so $\Theta(n \log n)$.
- $T(n) = T(n/4) + T(n/2) + n$: level costs shrink geometrically ($n, \frac{3}{4}n, \dots$), so $\Theta(n)$.

**Change of variable:** $T(n) = 2T(\sqrt n) + \log n$. Let $n = 2^m$, $S(m) = T(2^m)$: $S(m) = 2S(m/2) + m = \Theta(m \log m)$, so $T(n) = \Theta(\log n \log\log n)$.

## Quick check

1. $T(n) = 4T(n/2) + n^2$?
2. $T(n) = T(\sqrt n) + 1$?
3. Which is larger asymptotically: $n^{1.001}$ or $n \log^{100} n$?

<details>
<summary>Answers</summary>

1. Case 2: $\Theta(n^2 \log n)$.
2. Substitute $n = 2^m$: $S(m) = S(m/2) + 1 = \Theta(\log m)$, so $\Theta(\log\log n)$.
3. $n^{1.001}$ — any polynomial beats any polylog, eventually.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [asymptotic-notations](https://gateoverflow.in/tag/asymptotic-notations), [recurrence-relation](https://gateoverflow.in/tag/recurrence-relation), [time-complexity](https://gateoverflow.in/tag/time-complexity). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Algorithms page](https://gateoverflow.in/subject/algorithms).
