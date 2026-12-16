---
title: Data Structures — Stacks, Queues, Trees, Heaps
tags: important, pyq
time: 4 hrs
papers: CS, DA
summary: Arrays and linked lists, stacks and expression evaluation, queues, binary trees and traversals, BSTs, AVL trees, binary heaps and union-find.
---

# Data Structures

## Arrays and linked lists

Row-major address of `A[i][j]` in an $m \times n$ array with base $B$ and element size $w$: $B + (i \cdot n + j)\,w$ (0-indexed). Column-major: $B + (j \cdot m + i)\,w$.

| Operation | Array | Singly linked list |
|---|---|---|
| Access $k$-th | $O(1)$ | $O(k)$ |
| Insert at head | $O(n)$ | $O(1)$ |
| Insert after a given node | $O(n)$ | $O(1)$ |
| Delete a given node | $O(n)$ | $O(n)$ singly (need predecessor), $O(1)$ doubly |

Cycle detection: Floyd's tortoise and hare, $O(n)$ time, $O(1)$ space.

## Stacks

LIFO. Used for function calls, DFS, undo, and expressions.

**Infix → postfix** (shunting-yard): operands go straight to output; push operators, but first pop any operator of higher precedence (or equal precedence if left-associative). `^` is right-associative.

`a + b * c - d` → `a b c * + d -`

**Evaluating postfix:** push operands; on an operator, pop two (the **first** pop is the right operand), apply, push.

Number of valid push/pop orderings (stack permutations) of $n$ items is the Catalan number $C_n$.

## Queues

FIFO. Circular array with front/rear indices; one slot is usually left empty to distinguish full from empty, so an array of size $n$ holds $n - 1$ items.

- Queue using two stacks: enqueue $O(1)$, dequeue amortized $O(1)$.
- Stack using two queues: one of push/pop becomes $O(n)$.
- Deque: insert/delete at both ends. Priority queue: usually a heap.

## Binary trees

- Max nodes at level $i$ (root at 0): $2^i$. Max nodes with height $h$: $2^{h+1} - 1$.
- Min height with $n$ nodes: $\lceil \log_2(n+1) \rceil - 1$.
- In any binary tree, $n_0 = n_2 + 1$ (leaves = nodes with two children + 1).
- Number of structurally different binary trees with $n$ nodes: $C_n$. Labelled: $C_n \cdot n!$.

**Traversals:** preorder (N L R), inorder (L N R), postorder (L R N), level order (BFS).

- Inorder + preorder (or inorder + postorder) uniquely determines a binary tree.
- Preorder + postorder doesn't, unless the tree is full.
- Inorder of a BST is sorted. So for a BST, the preorder alone is enough.

## Binary search trees

Search, insert, delete are $O(h)$: $O(\log n)$ if balanced, $O(n)$ worst case (sorted insertions give a chain).

Delete a node with two children: replace with the inorder successor (min of right subtree) or predecessor.

Number of BSTs on $n$ distinct keys: $C_n$ (1, 2, 5, 14, 42 for $n = 1..5$).

## AVL trees

Height-balanced: $|h(L) - h(R)| \le 1$ at every node. Height is $O(\log n)$, roughly $\le 1.44 \log_2 n$.

Minimum nodes in an AVL tree of height $h$: $N(h) = N(h-1) + N(h-2) + 1$, with $N(0) = 1$, $N(1) = 2$ → 1, 2, 4, 7, 12, 20, 33...

Rotations: LL → single right rotation, RR → single left, LR → left then right, RL → right then left. Insert needs at most one (single or double) rotation; delete may need $O(\log n)$.

## Binary heaps

Complete binary tree in an array (1-indexed): parent $\lfloor i/2 \rfloor$, children $2i$ and $2i+1$.

| Operation | Time |
|---|---|
| find-min | $O(1)$ |
| insert (sift up) | $O(\log n)$ |
| extract-min (sift down) | $O(\log n)$ |
| build-heap | $O(n)$ |
| search for arbitrary key | $O(n)$ |
| decrease-key | $O(\log n)$ |

- In a max-heap, the minimum is among the leaves, i.e. indices $\lfloor n/2 \rfloor + 1 \dots n$.
- The $k$-th smallest element of a min-heap can be at depth up to $k - 1$.
- Build-heap is $O(n)$ because $\sum_h \frac{n}{2^{h+1}} \cdot h = O(n)$.

## Union-find

With union by rank and path compression, $m$ operations cost $O(m\,\alpha(n))$ — effectively constant per operation. Used in Kruskal's algorithm.

## Quick check

1. Postfix `6 2 3 + - 3 8 2 / + *` evaluates to?
2. Insert 50, 30, 70, 20, 40, 60, 80 into an empty BST. Postorder?
3. Minimum nodes in an AVL tree of height 4?

<details>
<summary>Answers</summary>

1. $6 - 5 = 1$; $3 + 4 = 7$; $1 \times 7 = 7$.
2. 20 40 30 60 80 70 50.
3. 12.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [data-structures](https://gateoverflow.in/tag/data-structures). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [Algorithms page](https://gateoverflow.in/subject/algorithms).
