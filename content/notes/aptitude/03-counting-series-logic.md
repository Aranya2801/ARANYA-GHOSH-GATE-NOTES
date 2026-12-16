---
title: Counting, Series & Logical Reasoning
tags: important, pyq
time: 2–3 hrs
papers: CS, DA
summary: Arrangements and selections at aptitude level, number series patterns, divisibility and remainders, seating and ordering puzzles, and statements-and-conclusions questions.
---

# Counting, Series & Logical Reasoning

## Counting

| Situation | Count |
|---|---|
| Arrange $n$ distinct things | $n!$ |
| Arrange $r$ of $n$ | $^nP_r = \dfrac{n!}{(n-r)!}$ |
| Choose $r$ of $n$ | $^nC_r = \dfrac{n!}{r!\,(n-r)!}$ |
| Arrange with repeats ($p$ alike, $q$ alike…) | $\dfrac{n!}{p!\,q!\cdots}$ |
| $n$ people round a table | $(n-1)!$ |
| Necklace (can be flipped) | $\dfrac{(n-1)!}{2}$ |

Letters of BANANA: $\dfrac{6!}{3!\,2!} = 60$.

"At least one" is usually easiest by complement: total minus none.

Handshakes among $n$ people: $^nC_2$. Diagonals of an $n$-gon: $^nC_2 - n = \dfrac{n(n-3)}{2}$.

## Number series

Check in this order:

1. Differences (and differences of differences).
2. Ratios.
3. Squares, cubes, primes nearby: 3, 8, 15, 24 is $n^2 - 1$.
4. Two interleaved series (odd and even positions).
5. Mixed operations: ×2 + 1, ×3 − 1, …

Example: 2, 6, 12, 20, 30, ? → differences 4, 6, 8, 10 → next difference 12 → **42**. (Also $n(n+1)$.)

## Remainders and divisibility

- Unit digit of $a^n$ repeats with period at most 4. Unit digit of $7^{n}$ cycles 7, 9, 3, 1. For $7^{95}$: $95 \bmod 4 = 3$, so **3**.
- Divisible by 3 or 9: digit sum is. By 4: last two digits are. By 8: last three. By 11: alternating digit sum is divisible by 11.
- Number of divisors of $p^a q^b r^c$: $(a+1)(b+1)(c+1)$. $72 = 2^3 3^2$ has 12 divisors.

## Seating and ordering puzzles

- Draw the line or circle first, then place the most constrained person.
- In a circle facing the centre, "to the right of" means clockwise when viewed from above.
- Write every fixed clue, then try each remaining case. GATE versions usually have only two or three cases.

## Statements and conclusions

- A conclusion **follows** only if it must be true in every situation the statements allow.
- "Some A are B" does not mean "some A are not B".
- "All A are B" and "All B are C" give "All A are C". "Some A are B" and "All B are C" give "Some A are C". "Some A are B" and "Some B are C" give nothing definite.

Use Venn diagrams: draw the weakest picture the statements allow, and see if the conclusion still holds.

## Quick check

1. Ways to choose a committee of 3 from 5 men and 4 women with at least 1 woman?
2. Next term: 3, 5, 9, 17, 33, ?
3. All pens are pencils. Some pencils are erasers. Does "some pens are erasers" follow?

<details>
<summary>Answers</summary>

1. $^9C_3 - {}^5C_3 = 84 - 10 = 74$.
2. Differences double (2, 4, 8, 16), so the next is $33 + 32 = 65$.
3. No. The erasers could all be pencils that aren't pens.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [analytical-aptitude](https://gateoverflow.in/tag/analytical-aptitude), [logical-reasoning](https://gateoverflow.in/tag/logical-reasoning), [counting](https://gateoverflow.in/tag/counting). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [General Aptitude page](https://gateoverflow.in/general-aptitude).
