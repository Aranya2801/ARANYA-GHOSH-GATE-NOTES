---
title: Phases & Lexical Analysis
tags: important, pyq
time: 1–2 hrs
papers: CS
summary: The phases of a compiler and what each produces, which errors each phase catches, counting tokens, and how a lexer uses regular expressions and longest match.
---

# Phases & Lexical Analysis

## Phases

| Phase | Input → output | Catches |
|---|---|---|
| Lexical analysis | characters → tokens | invalid characters, malformed numbers, unterminated strings |
| Syntax analysis | tokens → parse tree | missing `;`, unbalanced brackets |
| Semantic analysis | parse tree → annotated tree | type mismatch, undeclared variable, wrong number of arguments |
| Intermediate code generation | tree → three-address code | — |
| Code optimisation | IR → better IR | — |
| Code generation | IR → target code | — |

The **symbol table** is built during the analysis phases (lexical and syntax analysis add names, semantic analysis adds types) and used by all later ones.

**Front end** = lexical, syntax, semantic analysis and intermediate code (machine independent). **Back end** = optimisation and code generation for the target machine.

A **pass** is one read through the source or its representation. One-pass compilers need forward declarations, since they can't look ahead.

## Which phase reports the error?

| Error | Phase |
|---|---|
| `int 9x;` (identifier starts with a digit) | usually syntax (see below) |
| `int x = 5` followed by another statement (missing `;`) | syntax |
| `x = "abc" * 3;` in C | semantic (type) |
| using `y` without declaring it | semantic |
| `a = b / 0;` | run time (not a compile-time phase) |

GATE's answer for "identifier starting with a digit" is usually that the lexer produces two valid tokens (`9` and `x`), and the parser then rejects them: a **syntax** error. Read the options carefully.

## Tokens

A token is a class (keyword, identifier, operator, constant, punctuation, string literal). The lexer drops whitespace and comments.

Counting tokens in

```c
printf("x = %d", x + 1);
```

`printf` `(` `"x = %d"` `,` `x` `+` `1` `)` `;` → **9 tokens**. A whole string literal is one token, however long.

```c
int a[10], *p;
```

`int` `a` `[` `10` `]` `,` `*` `p` `;` → **9 tokens**.

## How the lexer works

- Each token class is described by a **regular expression**, e.g. identifier `[A-Za-z_][A-Za-z0-9_]*`.
- The regular expressions are turned into one DFA.
- **Longest match:** the lexer takes the longest prefix that forms a token. `x+++y` becomes `x` `++` `+` `y`, not `x` `+` `++` `y`.
- **Priority:** if two patterns match the same longest prefix, the one listed first wins. That's how `if` becomes a keyword and not an identifier.

Lexical analysis needs only a finite automaton, because tokens are regular. Matching nested brackets needs a stack, so it belongs to the parser.

## Quick check

1. How many tokens are in `a = b+++c;`?
2. Which phase detects an undeclared variable?
3. Why can't the lexer check balanced parentheses?

<details>
<summary>Answers</summary>

1. `a` `=` `b` `++` `+` `c` `;` → 7.
2. Semantic analysis.
3. Balanced parentheses aren't a regular language, and a lexer is a finite automaton.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Compiler Design page](https://gateoverflow.in/subject/compiler-design). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
