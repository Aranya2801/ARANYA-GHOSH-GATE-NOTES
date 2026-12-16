# Practice — Compiler Design

## Q1 · NAT · 1 mark · Phases & Lexical Analysis
How many tokens does a C lexer produce for the following line?

```c
if (x >= 10) y = x+++2;
```

**Answer:** 13

**Solution:** `if` `(` `x` `>=` `10` `)` `y` `=` `x` `++` `+` `2` `;`. Longest match makes `>=` one token and splits `+++` into `++` and `+`.

## Q2 · MCQ · 1 mark · Phases & Lexical Analysis
Using a variable that was never declared is reported by which phase of a C compiler?

- (A) Lexical analysis
- (B) Syntax analysis
- (C) Semantic analysis
- (D) Code generation

**Answer:** C

**Solution:** The declaration rule isn't part of the context-free grammar. It's checked against the symbol table during semantic analysis.

## Q3 · MCQ · 2 marks · Parsing
Which of these grammars is LL(1)?

- (A) $S \to Sa \mid b$
- (B) $S \to ab \mid ac$
- (C) $S \to aS'$, $S' \to b \mid c$
- (D) $S \to A \mid B$, $A \to a$, $B \to a$

**Answer:** C

**Solution:** (A) is left recursive. In (B) and (D) both alternatives start with `a`, so FIRST sets clash. (C) is (B) after left factoring: FIRST of `b` and `c` are disjoint.

## Q4 · MCQ · 1 mark · Parsing
Which statement is true?

- (A) Every SLR(1) grammar is LR(0)
- (B) LALR(1) and SLR(1) parsers for a grammar have the same number of states
- (C) Merging CLR(1) states into LALR(1) states can create new shift-reduce conflicts
- (D) Every ambiguous grammar is LALR(1)

**Answer:** B

**Solution:** Both have one state per LR(0) item set. (A) is backwards. (C) is false: merging can only create reduce-reduce conflicts. (D) is false: no ambiguous grammar is LR(k).

## Q5 · NAT · 2 marks · Syntax-Directed Translation & Intermediate Code
In this SDT, `+` appears lower in the grammar than `*`, so `+` binds tighter:

```
E → E * T   { E.val = E1.val * T.val }
E → T       { E.val = T.val }
T → T + F   { T.val = T1.val + F.val }
T → F       { T.val = F.val }
F → num     { F.val = num.val }
```

What value does it compute for `2 * 3 + 4`?

**Answer:** 14

**Solution:** The tree is $2 * (3 + 4)$ because `+` is grouped under `T`. $2 \times 7 = 14$.

## Q6 · NAT · 2 marks · Optimisation & Runtime Environments
How many basic blocks does this code have?

```
1: i = 0
2: if i >= n goto 7
3: x = a[i]
4: s = s + x
5: i = i + 1
6: goto 2
7: return s
```

**Answer:** 4

**Solution:** Leaders are 1 (first), 2 (target of 6), 3 (after the jump at 2) and 7 (target of 2, after the jump at 6). Blocks: {1}, {2}, {3–6}, {7}.

## Q7 · NAT · 1 mark · Optimisation & Runtime Environments
A control-flow graph has 12 edges and 10 nodes and is connected. What is its cyclomatic complexity?

**Answer:** 4

**Solution:** $E - N + 2 = 12 - 10 + 2 = 4$.
