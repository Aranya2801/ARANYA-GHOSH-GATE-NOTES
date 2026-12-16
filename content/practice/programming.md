# Practice — Programming in C

## Q1 · NAT · 1 mark · C Basics & Operators
What does this print?

```c
int i, j = 0;
for (i = 0; i < 10; i += 3)
    j += i;
printf("%d", i + j);
```

**Answer:** 30

**Solution:** The loop body runs for i = 0, 3, 6, 9, so j = 18. The loop stops when i becomes 12. $12 + 18 = 30$.

## Q2 · MCQ · 1 mark · C Basics & Operators
What does `printf("%d", -1 < (unsigned int)1);` print on a machine with 32-bit `int`?

- (A) 1
- (B) 0
- (C) −1
- (D) It doesn't compile

**Answer:** B

**Solution:** −1 is converted to `unsigned int` to match the other operand and becomes 4294967295, which is not less than 1. The comparison is false, so it prints 0.

## Q3 · NAT · 2 marks · Pointers, Arrays & Strings
With 4-byte `int`:

```c
int a[] = {2, 4, 6, 8, 10};
int *p = a + 1, *q = a + 4;
printf("%d", (int)(q - p) + *p * *q);
```

What is printed?

**Answer:** 43

**Solution:** `q - p` counts elements: 3. `*p` is 4 and `*q` is 10, so the product is 40. $3 + 40 = 43$.

## Q4 · NAT · 1 mark · Pointers, Arrays & Strings
`int arr[4][5];` is stored in row-major order starting at address 2000, with 4-byte `int`. What is the address of `arr[3][2]`?

**Answer:** 2068

**Solution:** $2000 + (3 \times 5 + 2) \times 4 = 2000 + 68 = 2068$.

## Q5 · NAT · 2 marks · Functions, Recursion & Scope
How many times is `count` incremented by `h(4)`?

```c
int count = 0;
void h(int n) {
    if (n > 0) { h(n - 1); count++; h(n - 1); }
}
```

**Answer:** 15

**Solution:** $T(n) = 2T(n-1) + 1$ with $T(0) = 0$ gives $T(n) = 2^n - 1$. $T(4) = 15$.

## Q6 · NAT · 2 marks · Functions, Recursion & Scope
What does `printf("%d", f(1));` print?

```c
int f(int n) {
    static int i = 1;
    if (n >= 5) return n;
    n = n + i;
    i++;
    return f(n);
}
```

**Answer:** 7

**Solution:** The static `i` keeps its value between calls. n = 1 → 1 + 1 = 2 (i = 2) → 2 + 2 = 4 (i = 3) → 4 + 3 = 7, and $7 \ge 5$, so 7 is returned.

## Q7 · NAT · 1 mark · Structures, Unions & Dynamic Memory
Assume `char` is 1 byte, `double` is 8 bytes and aligned to 8, and padding follows the usual rules. What is `sizeof(struct T)`?

```c
struct T { char a; double b; char c; };
```

**Answer:** 24

**Solution:** `a` at offset 0, 7 bytes of padding, `b` at offset 8, `c` at offset 16. The size is rounded up to a multiple of 8: 24.
