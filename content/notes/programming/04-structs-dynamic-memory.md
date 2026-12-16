---
title: Structures, Unions & Dynamic Memory
tags: conceptual, pyq
time: 2 hrs
papers: CS
summary: struct padding and sizeof, unions, malloc/calloc/free, building and reversing a linked list, and the memory bugs GATE options describe.
---

# Structures, Unions & Dynamic Memory

## `struct` size and padding

Each member is placed at an offset that is a multiple of its own alignment, and the whole struct is padded to a multiple of its largest member's alignment. With 4-byte `int`:

```c
struct S1 { char c; int i; char d; };   /* 1 + 3 pad + 4 + 1 + 3 pad = 12 */
struct S2 { char c; char d; int i; };   /* 1 + 1 + 2 pad + 4 = 8 */
```

Same members, different order, different size. GATE questions usually say "assume no padding"; then the size is just the sum of the members.

## Unions

All members share the same memory. Size = size of the largest member (rounded up for alignment). Writing one member and reading another reinterprets the bytes.

```c
union U { int i; char c[8]; double d; };   /* sizeof = 8 */
union U u;
u.i = 0x41424344;
u.c[0];   /* 'D' (0x44) on a little-endian machine */
```

## Accessing members

`p->x` is shorthand for `(*p).x`. Note that `*p.x` means `*(p.x)`, because `.` binds tighter than `*`.

## Dynamic memory

| Call | Does |
|---|---|
| `malloc(n)` | `n` uninitialised bytes, or `NULL` |
| `calloc(k, s)` | `k * s` bytes, all set to 0 |
| `realloc(p, n)` | resize; may move the block and return a new address |
| `free(p)` | release; `p` itself still holds the old address |

Heap memory lives until `free`; local variables live on the stack until their function returns.

### Memory bugs GATE describes

| Bug | Example |
|---|---|
| Memory leak | losing the only pointer to a malloc'd block without freeing it |
| Dangling pointer | using `p` after `free(p)` |
| Double free | calling `free(p)` twice |
| Returning a local's address | `int *f(void) { int x; return &x; }` |
| Uninitialised pointer | `int *p; *p = 5;` |

## Linked lists

```c
struct node { int v; struct node *next; };
```

**Insert at the head** (the list comes out reversed relative to insertion order):

```c
struct node *h = NULL;
for (int k = 1; k <= 3; k++) {
    struct node *n = malloc(sizeof *n);
    n->v = k;
    n->next = h;
    h = n;
}
/* h: 3 -> 2 -> 1 */
```

**Reverse in place** with three pointers:

```c
struct node *prev = NULL, *cur = h, *nx;
while (cur) {
    nx = cur->next;
    cur->next = prev;
    prev = cur;
    cur = nx;
}
h = prev;   /* 1 -> 2 -> 3 */
```

**Middle element:** move `slow` one step and `fast` two steps; when `fast` reaches the end, `slow` is at the middle. The same two-pointer idea detects a cycle (they meet inside it).

GATE "fill in the blank" questions on lists almost always come down to the order of pointer updates. If you overwrite `cur->next` before saving it, you lose the rest of the list.

## Quick check

1. `struct T { char a; double b; char c; };` with 8-byte alignment for `double`. Size?
2. After `free(p);`, is `p == NULL`?
3. Inserting 5, 6, 7 at the head of an empty list gives what order?

<details>
<summary>Answers</summary>

1. $1 + 7 + 8 + 1 + 7 = 24$.
2. No. `free` doesn't change `p`; set it to `NULL` yourself.
3. 7 → 6 → 5.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Programming in C page](https://gateoverflow.in/subject/programming-in-c/programming/programming-in-c). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
