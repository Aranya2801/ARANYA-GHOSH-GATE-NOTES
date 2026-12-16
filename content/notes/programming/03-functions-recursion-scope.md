---
title: Functions, Recursion & Scope
tags: important, pyq
time: 2–3 hrs
papers: CS
summary: Call by value vs simulating call by reference, static and automatic variables, block scope and shadowing, tracing recursion, counting calls, and the parameter-passing styles GATE asks about.
---

# Functions, Recursion & Scope

## Parameter passing

C passes **everything by value**. To let a function change the caller's variable, pass its address.

```c
void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }
swap(&x, &y);   /* works */

void bad_swap(int a, int b) { int t = a; a = b; b = t; }   /* changes copies only */
```

Arrays look like they're passed by reference, but what's passed is a pointer, by value.

Other styles that GATE asks about in pseudo-code questions:

| Style | What the callee gets | Writes visible to caller? |
|---|---|---|
| Call by value | a copy | no |
| Call by reference | an alias of the caller's variable | yes, immediately |
| Call by value-result (copy-in/copy-out) | a copy, copied back on return | yes, at return |
| Call by name | the argument expression, re-evaluated at each use | yes |

The difference between reference and value-result shows up when the same variable is passed twice, or when the function also touches a global that was passed in.

## Storage classes

| Class | Lifetime | Default value | Scope |
|---|---|---|---|
| `auto` (local) | the call | garbage | block |
| `static` local | whole program | 0 | block |
| global | whole program | 0 | file (and others with `extern`) |
| `static` global | whole program | 0 | this file only |
| `register` | the call | garbage | block; can't take its address |

A `static` local is initialised **once** and keeps its value between calls:

```c
int fs(void) { static int c = 0; return ++c; }
int fa(void) { int c = 0; return ++c; }

fs(); fs();
printf("%d %d", fs(), fa());   /* 3 1 */
```

## Scope and shadowing

An inner declaration hides an outer one with the same name until its block ends.

```c
int x = 10;
void sc(void) {
    int x = 20;
    { int x = 30; printf("%d ", x); }   /* 30 */
    printf("%d ", x);                    /* 20 */
}
/* after sc(), the global x is still 10 */
```

**Static vs dynamic scoping** (pseudo-code questions): with static (lexical) scoping, a free variable refers to the declaration visible where the function is **written**. With dynamic scoping, it refers to the most recent binding on the **call stack**. C uses static scoping.

## Tracing recursion

Write the call tree, then read off prints in the order the code reaches them.

```c
void pr(int n) {
    if (n == 0) return;
    printf("%d ", n);
    pr(n - 1);
    printf("%d ", n);
}
pr(3);   /* 3 2 1 1 2 3 */
```

Code before the recursive call runs on the way down; code after it runs on the way back up.

### Digit tricks

```c
int sum(int n) { return n == 0 ? 0 : n % 10 + sum(n / 10); }   /* sum of digits: sum(9875) = 29 */

int foo(int n, int r) {
    if (n > 0) return (n % r) + foo(n / r, r) * 10;
    return 0;
}
/* foo(n, 2) writes n in binary as a decimal number: foo(13, 2) = 1101 */
```

### Counting calls

For naive Fibonacci with base case `n <= 1`, the number of calls is $C(n) = C(n-1) + C(n-2) + 1$ with $C(0) = C(1) = 1$, which gives $C(n) = 2F(n+1) - 1$. For $n = 5$: $2 \times 8 - 1 = 15$.

Set up a recurrence for "how many calls" or "how many times is X printed" in the same way: the count for $n$ is the sum of the counts of the recursive calls plus whatever this call does itself.

## Recursion and the stack

Each call gets its own frame with its parameters and locals. Maximum recursion **depth** decides stack space, not the total number of calls. Naive Fibonacci makes exponentially many calls but its depth is only $n$.

## Quick check

1. `int f(int n) { static int i = 1; if (n >= 5) return n; n = n + i; i++; return f(n); }` What is `f(1)`?
2. What does `pr(2)` from above print?
3. Under dynamic scoping, a function reads a free variable `x`. Which `x` does it use?

<details>
<summary>Answers</summary>

1. Calls: n=1 → 2 (i=2) → 4 (i=3) → 7, and $7 \ge 5$, so 7.
2. `2 1 1 2`.
3. The most recent binding of `x` on the call stack at run time.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Programming in C page](https://gateoverflow.in/subject/programming-in-c/programming/programming-in-c). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
