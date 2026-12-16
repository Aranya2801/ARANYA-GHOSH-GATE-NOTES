---
title: Pointers, Arrays & Strings
tags: important, pyq
time: 3 hrs
papers: CS
summary: Pointer arithmetic, arrays decaying to pointers, 2D arrays and address calculation, sizeof traps, string literals vs char arrays, and pointer-to-pointer.
---

# Pointers, Arrays & Strings

## Pointer arithmetic

`p + k` moves by `k * sizeof(*p)` bytes. Subtracting two pointers into the same array gives the number of **elements** between them, not bytes.

```c
int b[] = {10, 20, 30, 40, 50};
int *p = b;
*(p + 2)   /* 30: third element */
*p + 2     /* 12: first element plus 2 */
p[4]       /* 50: same as *(p + 4) */
```

`a[i]`, `*(a + i)`, `*(i + a)` and `i[a]` all mean the same thing.

## `*` and `++` together

| Expression | Effect |
|---|---|
| `*p++` | value at `p`, then `p` moves on |
| `*++p` | `p` moves on, then value at the new `p` |
| `++*p` | increments the value at `p`, result is the new value |
| `(*p)++` | increments the value at `p`, result is the old value |

```c
int c[] = {1, 2, 3, 4, 5};
int *q = c;
*q++;      /* q now points at c[1]; nothing changed in c */
(*q)++;    /* c[1] becomes 3 */
```

## Arrays decay to pointers

In most expressions an array name becomes a pointer to its first element. The exceptions are `sizeof arr` and `&arr`.

```c
int b[5];
sizeof(b)                  /* 20 with 4-byte int: the whole array */
sizeof(b) / sizeof(b[0])   /* 5 elements */

void f(int a[]) {          /* a is really int *a */
    sizeof(a);             /* size of a pointer (8 on a 64-bit system) */
}
```

`&arr` has type "pointer to array of 5 int", so `&arr + 1` jumps past the whole array:

```c
int arr[5] = {1, 2, 3, 4, 5};
int *r = (int *)(&arr + 1);
*(r - 1)    /* 5: the last element */
```

## 2D arrays

`int m[R][C]` is stored row by row (row-major). Address of `m[i][j]`:

$$
\text{base} + (i \cdot C + j) \times \text{sizeof(int)}
$$

Column-major (Fortran, some GATE questions): $\text{base} + (j \cdot R + i) \times w$.

For `int a[3][4]` with 4-byte `int`:

| Expression | Type | Step in bytes |
|---|---|---|
| `a + 1` | pointer to a row of 4 ints | 16 |
| `a[0] + 1` | pointer to int | 4 |
| `&a + 1` | pointer to the whole 3×4 array | 48 |

```c
int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
*(*(m + 1) + 2)   /* m[1][2] = 6 */
**m + 1           /* m[0][0] + 1 = 2 */
```

General address formula for an array with lower bounds not equal to 0: for `A[l1..u1][l2..u2]` in row-major, element `A[i][j]` is at $\text{base} + ((i - l_1)(u_2 - l_2 + 1) + (j - l_2)) \times w$.

## Strings

A string is a `char` array ending in `'\0'`.

```c
char s[] = "hello";   /* array of 6 chars, modifiable */
char *t = "hello";    /* pointer to a string literal; modifying it is undefined */

sizeof(s)   /* 6, includes '\0' */
strlen(s)   /* 5 */
sizeof(t)   /* size of a pointer */
```

`printf("%s", p)` prints from `p` up to the next `'\0'`:

```c
char str[] = "GATE2027";
char *t = str + 4;
printf("%s %c", t, *(str + 2));   /* 2027 T */
```

## Pointer to pointer

```c
int y = 10;
int *p = &y;
int **pp = &p;
**pp = 20;    /* y is now 20 */
```

## Dangling and wild pointers

- **Dangling:** points to memory that has been freed, or to a local variable whose function has returned.
- **Wild:** never initialised.
- **NULL:** explicitly points nowhere; dereferencing it is undefined (usually a crash).

Returning the address of a local variable is the classic GATE bug:

```c
int *bad(void) { int x = 5; return &x; }   /* x dies when bad() returns */
```

## Quick check

1. `int a[10]; int *p = &a[2], *q = &a[7];` What is `q - p`?
2. `int a[3][4];` with base 1000 and 4-byte int. Address of `a[2][1]`?
3. `char s[] = "abc"; sizeof(s)?`

<details>
<summary>Answers</summary>

1. 5 (elements, not bytes).
2. $1000 + (2 \times 4 + 1) \times 4 = 1036$.
3. 4.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Programming in C page](https://gateoverflow.in/subject/programming-in-c/programming/programming-in-c). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
