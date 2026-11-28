# Practice — Mathematics

GATE-style questions I wrote while revising. Not past-paper questions — the PYQs themselves are on the official GATE site.

## Q1 · NAT · 2 marks · Eigenvalues, Diagonalization & SVD
$A$ is a $3 \times 3$ real matrix with eigenvalues $1, 2, 3$. Find $\det(A^2 - A + I)$.

**Answer:** 21

**Solution:** Eigenvalues of $p(A) = A^2 - A + I$ are $p(\lambda) = \lambda^2 - \lambda + 1$: $p(1) = 1$, $p(2) = 3$, $p(3) = 7$. The determinant is their product, $21$.

## Q2 · MCQ · 1 mark · Linear Algebra — Spaces, Rank, Systems
The system $x + 2y = 3$, $2x + 4y = k$ has infinitely many solutions when $k$ equals

- (A) 3
- (B) 4
- (C) 6
- (D) no value of $k$

**Answer:** C

**Solution:** The second equation's left side is twice the first, so the system is consistent only when $k = 2 \cdot 3 = 6$, and then rank $= 1 < 2$ unknowns: infinitely many solutions. Any other $k$ makes it inconsistent.

## Q3 · MSQ · 2 marks · Eigenvalues, Diagonalization & SVD
Let $A$ be a real symmetric $n \times n$ matrix. Which statements are always true?

- (A) All eigenvalues of $A$ are real
- (B) $A$ is diagonalizable
- (C) $\operatorname{rank}(A)$ equals the number of non-zero eigenvalues (with multiplicity)
- (D) $A$ is invertible

**Answer:** A, B, C

**Solution:** (A) and (B) are the spectral theorem. (C) holds because $A = Q\Lambda Q^T$ with $Q$ invertible, so rank $A$ = rank $\Lambda$. (D) fails for the zero matrix.

## Q4 · NAT · 2 marks · Random Variables & Distributions
$X$ is uniform on $[0, 2]$. Find $E[X^2] - (E[X])^2$ (round to 3 decimals).

**Answer:** 0.333

**Solution:** For Uniform$(a, b)$, the variance is $(b-a)^2/12 = 4/12 = 1/3$.

## Q5 · NAT · 2 marks · Probability Fundamentals
A box has 3 red and 2 blue balls. Two are drawn without replacement. Given that at least one is red, what is the probability both are red? (Round to 2 decimals.)

**Answer:** 0.33

**Solution:** $P(\text{both red}) = \binom{3}{2}/\binom{5}{2} = 3/10$. $P(\text{at least one red}) = 1 - P(\text{both blue}) = 1 - 1/10 = 9/10$. Conditional: $(3/10)/(9/10) = 1/3$.

## Q6 · MCQ · 1 mark · Statistics & Estimation
$x_1, \dots, x_n$ are i.i.d. from Uniform$(0, \theta)$. The maximum likelihood estimate of $\theta$ is

- (A) $\bar x$
- (B) $2\bar x$
- (C) $\max_i x_i$
- (D) $\min_i x_i$

**Answer:** C

**Solution:** $L(\theta) = \theta^{-n}$ for $\theta \ge \max x_i$ and 0 otherwise. It's decreasing in $\theta$, so it's maximized at the smallest allowed value, $\max x_i$. ($2\bar x$ is the method-of-moments estimate, not the MLE.)

## Q7 · NAT · 1 mark · Calculus & Optimization
$\displaystyle \lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$ = ? (Round to 1 decimal.)

**Answer:** 0.5

**Solution:** $e^x = 1 + x + x^2/2 + O(x^3)$, so the numerator is $x^2/2 + O(x^3)$.

## Q8 · NAT · 2 marks · Discrete Mathematics
How many equivalence relations are there on a set of 4 elements?

**Answer:** 15

**Solution:** Equivalence relations correspond to partitions; the number of partitions of a 4-set is the Bell number $B_4 = 1 + 7 + 6 + 1 = 15$ (by number of blocks: $S(4,1) + S(4,2) + S(4,3) + S(4,4)$).

## Q9 · MCQ · 1 mark · Graph Theory
A simple connected planar graph has 8 vertices and every face (including the outer one) is a triangle. How many edges does it have?

- (A) 12
- (B) 15
- (C) 18
- (D) 21

**Answer:** C

**Solution:** A maximal planar graph has exactly $3v - 6 = 18$ edges. Check with Euler: $3f = 2e$, $v - e + f = 2$ gives $8 - e + 2e/3 = 2$, so $e = 18$.
