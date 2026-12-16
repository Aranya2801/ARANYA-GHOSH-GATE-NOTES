---
title: Discrete maths short notes (handwritten, digital copy)
subject: Discrete mathematics
papers: [CS]
author: Anjali Chauhan (GATE CS AIR 13), shared with permission
pages: 32
transcribed: 2026-12-16
---

# Discrete maths short notes

> Handwritten by **Anjali Chauhan** (GATE CS AIR 13) and shared here with her permission. Her free resources: [YouTube](https://www.youtube.com/@anjc24) · [LinkedIn](https://www.linkedin.com/in/anjali-chauhan24/) · [GATE CSE free resources sheet](https://docs.google.com/spreadsheets/d/1As59CVH3AVzfKhK0t_Aw3rmF6RY9i2E-e0q2r349LwA/edit). Typed up by Aranya Ghosh.

Typed copy of Anjali's 32-page handwritten discrete maths notebook. The scanned pages are in [`pages/`](pages/). Diagrams are described in words. Where the notebook has a slip, the line stays and a "Transcriber's note" follows it. There is also a typeset [PDF](discrete-maths-short-notes.pdf) and a [Word copy](discrete-maths-short-notes.docx) of this page.

## Predicate properties

*(page 1)*

1. $\forall x\,P(x)\to\exists x\,P(x)$
2. $\forall x\forall y\,P(x,y)\leftrightarrow\forall y\forall x\,P(x,y)$
3. $\exists x\exists y\,P(x,y)\leftrightarrow\exists y\exists x\,P(x,y)$
4. $\exists x\forall y\,P(x,y)\to\forall y\exists x\,P(x,y)$

- $\forall x(P(x)\land Q(x))\leftrightarrow[\forall x\,P(x)\land\forall x\,Q(x)]$
- $\exists x(P(x)\lor Q(x))\leftrightarrow[\exists x\,P(x)\lor\exists x\,Q(x)]$
- $\forall x(P(x)\lor Q(x))\leftarrow(\forall x\,P(x))\lor(\forall x\,Q(x))$
- $\exists x(P(x)\land Q(x))\to(\exists x\,P(x))\land(\exists x\,Q(x))$
- $\forall x(P(x)\Rightarrow Q(x))\Rightarrow(\forall x\,P(x)\to\forall x\,Q(x))$
- $\exists x(P(x)\Rightarrow Q(x))\Leftarrow(\exists x\,P(x)\Rightarrow\exists x\,Q(x))$

With $Q$ not containing $x$:

- $\forall x(P(x)\land Q)\equiv(\forall x\,P(x))\land Q$
- $\exists x(P(x)\land Q)\equiv(\exists x\,P(x))\land Q$
- $\forall x(P(x)\lor Q)\equiv(\forall x\,P(x))\lor Q$
- $\exists x(P(x)\lor Q)\equiv(\exists x\,P(x))\lor Q$
- $\forall x(P(x)\Rightarrow Q)\Rightarrow(\forall x\,P(x)\Rightarrow Q)$
- $\exists x(P(x)\Rightarrow Q)\Leftarrow((\exists x\,P(x))\Rightarrow Q)$
- $\forall x[P(x)\to Q]\equiv(\exists x\,P(x)\to Q)$
- $\exists x[P(x)\to Q]\equiv(\forall x\,P(x)\to Q)$

(starred) Generally:

1. $\exists x$ comes with $\land$ (and).
2. $\forall x$ comes with $\Rightarrow$.

- "No" means $\forall$.
- "Not" means $\exists$.

## Prime factorization

*(page 2)*

Exponent of 3 in the prime factorization of 18: $\lfloor18/3\rfloor+\lfloor18/3^2\rfloor=6+2=8$.

Transcriber's note: this formula gives the exponent of 3 in $18!$, not in 18 (which is $2\times3^2$).

Exponent of 3 in the prime factorization of $300!$: $\lfloor300/3\rfloor+\lfloor300/3^2\rfloor+\lfloor300/3^3\rfloor+\lfloor300/3^4\rfloor+\lfloor300/3^5\rfloor=100+33+11+3+1=148$.

## Binomial expansion

$$(x+y)^n={}^nC_0x^0y^n+{}^nC_1x\,y^{n-1}+\dots+{}^nC_nx^ny^0=\sum_{r=0}^n{}^nC_rx^{n-r}y^r=\sum_{r=0}^n{}^nC_rx^ry^{n-r}$$

Results:

1. ${}^nC_0={}^nC_n=1$
2. ${}^nC_r={}^nC_{n-r}$
3. Recurrence relation: ${}^nC_r={}^{n-1}C_r+{}^{n-1}C_{r-1}$
4. ${}^nC_0+{}^nC_1+{}^nC_2+\dots+{}^nC_n=2^n$
5. ${}^nC_0+{}^nC_2+{}^nC_4+\dots+{}^nC_n=2^{n-1}$
6. ${}^nC_1+{}^nC_3+{}^nC_5+\dots+{}^nC_n=2^{n-1}$
7. $({}^nC_0)^2+({}^nC_1)^2+\dots+({}^nC_n)^2={}^{2n}C_n$
8. Coefficient of $x_1^{q_1}x_2^{q_2}\cdots x_t^{q_t}$ in the multinomial expansion of $(x_1+x_2+\dots+x_n)^n$ $=\frac{n!}{q_1!\,q_2!\cdots q_t!}$

Example: coefficient of $x^2y^3z$ in $(2x-3y+z)^6=\frac{6!}{2!\,3!\,1!}$.

Transcriber's note: with the coefficients 2 and −3 inside the brackets, the full coefficient is $\frac{6!}{2!\,3!\,1!}\times2^2\times(-3)^3$. The multinomial alone is the coefficient for $(x+y+z)^6$.

Number of paths from $(x_1,y_1)$ to $(x_2,y_2)$ in the Cartesian plane, moving one unit right or one unit up at each step $={}^{(x_2-x_1)+(y_2-y_1)}C_{(x_2-x_1)}$.

## Counting

*(page 3)*

- Combinations with repetition: the number of combinations of $n$ distinct objects taken $r$ at a time with unlimited repetition $={}^{n-1+r}C_r$.
- Number of ways to distribute $r$ similar balls into $n$ numbered boxes $={}^{n-1+r}C_r$.

Pigeonhole principle: if $n$ pigeons occupy $m$ pigeonholes with $n>m$, at least $\left\lfloor\frac{n-1}{m}\right\rfloor+1$ pigeons are in the same hole.

Euler function: for a positive integer $n$, $\phi(n)$ = the number of positive integers $\le n$ that are relatively prime to $n$.

- Relatively prime (co-prime): two +ve integers $a$ and $b$ are co-prime if $\gcd(a,b)=1$.
- If $n$ is prime, $\phi(n)=n-1$. Otherwise $\phi(n)=\frac{n(p_1-1)(p_2-1)(p_3-1)\cdots(p_k-1)}{p_1p_2p_3\cdots p_k}$, where $p_1,\dots,p_k$ are the distinct prime factors of $n$.
- Example: $110=2\times5\times11$, so $\phi(110)=\frac{110\times(10\times4\times1)}{11\times5\times2}=40$.

*(page 4)* Derangements (a kind of permutation): a permutation of $n$ distinct objects in which no object appears in its original (correct) place.

$$D_n=n!\left\{\frac{1}{2!}-\frac{1}{3!}+\frac{1}{4!}-\frac{1}{5!}+\dots+\frac{(-1)^n}{n!}\right\}$$

## Recurrence relations

Complementary function (CF): the solution of the homogeneous part, from the characteristic equation.

| Characteristic roots | Complementary function |
|---|---|
| real and distinct | $C_1t_1^n+C_2t_2^n+\dots+C_kt_k^n$ |
| real, 2 roots equal | $(C_1+C_2n)t_1^n+C_3t_3^n+\dots+C_kt_k^n$ |
| real, 3 roots equal | $(C_1+C_2n+C_3n^2)t_1^n+C_4t_4^n+\dots+C_kt_k^n$ |
| all roots the same | $(C_1+C_2n+C_3n^2+\dots+C_kn^{k-1})t^n$ |
| a pair of complex roots $\alpha\pm i\beta$ | $r^n\{C_1\cos(n\theta)+C_2\sin(n\theta)\}$, where $r=\sqrt{\alpha^2+\beta^2}$ and $\theta=\tan^{-1}(\beta/\alpha)$ |

*(page 5)* Particular solution (PS):

$$PS=\frac{1}{\phi(E)}\{f(n)\}$$

- When the RHS of the characteristic equation is $f(n)=b^n$ with $b$ constant: $PS=\frac{b^n}{\phi(E)}\Rightarrow\frac{b^n}{\phi(b)}$ (if $\phi(b)\neq0$).
- When $\phi(b)=0$: $\frac{b^n}{(E-b)^k}={}^nC_k\,b^{n-k}$.

The complete solution of a recurrence relation: $a_n$ = complementary function (CF) + particular solution (PS).

Divide and conquer relations: a recurrence of the form $T(n)=c\,T(n/d)+f(n)$ can be reduced to linear form by substituting $n=d^k$.

## Generating functions

For a sequence of real numbers $\{a_0,a_1,a_2,\dots,a_n\}$, the generating function is $f(x)=a_0+a_1x+a_2x^2+\dots+a_nx^n+\dots$

Shifting property:

- $a_0,a_1,a_2,a_3,\dots\to A(x)$
- $0,a_0,a_1,a_2,a_3,\dots\to x\,A(x)$
- $0,0,a_0,a_1,a_2,a_3,\dots\to x^2A(x)$

*(page 6)*

| Sequence | Numeric function $\{a_n\}_{n=0}^\infty$ | Generating function $A(x)=\sum_{n=0}^\infty a_nx^n$ |
|---|---|---|
| 1, 1, 1, … | 1 | $\frac{1}{1-x}=1+x+x^2+\dots$ |
| 1, −1, 1, −1, … | $(-1)^n$ | $\frac{1}{1+x}=1-x+x^2-x^3+\dots$ |
| 1, $k$, $k^2$, $k^3$, … | $k^n$ | $\frac{1}{1-kx}=1+kx+k^2x^2+\dots$ |
| 1, $-k$, $k^2$, $-k^3$, … | $(-1)^nk^n$ | $\frac{1}{1+kx}$ |
| 1, 0, 1, 0, 1, 0, … | $a_n=1$ if $n=2x$; $0$ if $n=2x-1$ | $\frac{1}{1-x^2}$ |
| 1, 0, 0, 1, 0, 0, 1, … | $a_n=1$ if $n=3x$; $0$ if $n\neq3x$ | $\frac{1}{1-x^3}$ |
| 1, 0, 0, 0, …, 1, 0, 0, … | $a_n=1$ if $n=kx$; $0$ if $n\neq kx$ | $\frac{1}{1-x^k}$ |
| | ${}^{n-1+r}C_r$ | $\frac{1}{(1-x)^n}$ |
| | ${}^nC_r$ | $(1+x)^n$ |
| 1, 1, $\frac{1}{2!}$, $\frac{1}{3!}$, … | $\frac{1}{n!}$ | $e^x$ |
| 0, 1, 2, 3, … | $n$ | $\frac{x}{(1-x)^2}$ |
| 0, 1, 4, 9, 6, … | $n^2$ | $\frac{x(1+x)}{(1-x)^3}$ |

Transcriber's note: the last sequence is 0, 1, 4, 9, 16, …

*(page 7)* Properties:

1. If $a_n\to A(x)$, then $k\,a_n\to k\,A(x)$.
2. If $A(x)\to a_n$, then $A(kx)\to a_n(k^n)$.
3. If $a_n\to A(x)$ and $b_n\to B(x)$, then $k_1a_n+k_2b_n\to k_1A(x)+k_2B(x)$.

## Fermat's little theorem

If $p$ is a prime and $a$ is any integer not divisible by $p$, then $a^{p-1}\equiv1\pmod p$.

Example: $13^{99}\pmod{17}$. Here $a=13$ (not divisible by 17) and $p=17$ (prime).

- $13^{16}\equiv1\pmod{17}$
- $13^{16\times6}=13^{96}\equiv1\pmod{17}$
- $13^{96}\times13^3\equiv13^3\bmod17=2197\bmod17=4$

## Set theory

*(page 8)*

- Trivial subsets: for any set $A$, $A$ and $\varnothing$ are the trivial subsets of $A$.
- Proper subset: any subset that isn't trivial.

NOTE: if $\lvert A\rvert=n$, then $\lvert P(A)\rvert=2^n$, where $P(A)$ is the power set of $A$.

$R$-relative set $R(x)$: with $A=\{1,2,3,4\}$, $B=\{a,b,c\}$ and $R=\{(1,a),(2,b),(2,c),(3,a),(3,c)\}$: $R(1)=\{a\}$, $R(2)=\{b,c\}$, $R(3)=\{a,c\}$.

NOTE:

- $\bigcup_{x\in A}R(x)=\text{Range}(R)$
- $\bigcup_{x\in B}R^{-1}(x)=\text{Domain}(R)$

Disjoint sets: $A\cap B=\varnothing$.

Representations of a relation:

1. Listing: $A=\{(1,2),(2,3),(3,6),\dots\}$
2. Statement
3. Set builder: $\{(x,y)\mid x-y\text{ is an integer}\}$
4. Matrix
5. Digraph
6. Arrow diagram
7. Graph
8. Table

## Types of relations

*(page 9)* On a set $A$ with $n$ elements (example $A=\{a,b,c\}$):

1. Reflexive relation: $xRx$ for all $x\in A$.
   - Smallest reflexive relation on $A$: the diagonal relation. Largest: $A\times A$.
   - Number of reflexive relations $=2^{n(n-1)}$.
   - Number of relations that are not reflexive $=2^{n^2}-2^{n(n-1)}$.
2. Irreflexive relation: $x\not R x$ for all $x\in A$, i.e. $(x,x)\notin R$.
   - Smallest: $\{\}$, the empty relation. Largest: $A\times A-\Delta A$ ($\Delta A$ = diagonal relation).
   - Number of irreflexive relations $=2^{n(n-1)}$.
   - Number of relations on $A$ that are irreflexive or reflexive $=2^{n(n-1)}+2^{n(n-1)}=2^{n(n-1)+1}$.
   - Number of relations that are neither reflexive nor irreflexive $=2^{n^2}-2^{n(n-1)+1}$.
3. Symmetric relation: if $xRy$ then $yRx$ for all $x,y\in A$.
   - Smallest: $\{\}$. Largest: $A\times A$.
   - Number of symmetric relations on $A$: $2^n\cdot2^{\frac{n(n-1)}{2}}$.
   - Number of relations that are reflexive and symmetric: $2^{\frac{n(n-1)}{2}}$.
4. Antisymmetric relation: if $xRy$ and $yRx$ then $x=y$ for all $x,y\in A$.
   - Number of elements in a largest antisymmetric relation on $A$ $=n+\frac{n(n-1)}{2}=\frac{n(n+1)}{2}$.
   - *(page 10)* Number of antisymmetric relations $=2^n\cdot3^{\frac{n(n-1)}{2}}$ (for each pair like (1, 2): only (1, 2), only (2, 1), or neither).
   - Symmetric and antisymmetric: $2^n$ (diagonal elements only).
   - Symmetric or antisymmetric: $2^{\frac{n(n+1)}{2}}+2^n\cdot3^{\frac{n(n-1)}{2}}-2^n$.
   - Symmetric but not antisymmetric: $2^{\frac{n(n+1)}{2}}-2^n$.
   - Irreflexive and antisymmetric: $3^{\frac{n(n-1)}{2}}$ (non-diagonal pairs).

   NOTE: any subset of an antisymmetric relation is also antisymmetric.
5. Asymmetric relation: if $xRy$ then $y\not R x$ for all $x,y\in A$.

   NOTE:
   - Every asymmetric relation is antisymmetric.
   - Diagonal pairs aren't allowed in an asymmetric relation, whereas an antisymmetric relation can have them.
   - Every asymmetric relation is also irreflexive.

   - Number of asymmetric relations: $3^{\frac{n(n-1)}{2}}$.
   - Symmetric and asymmetric: 1 (the empty relation).
   - Asymmetric and reflexive: 0.
   - Irreflexive but not asymmetric: $2^{n(n-1)}-3^{\frac{n(n-1)}{2}}$.
6. *(page 11)* Transitive relation: if $xRy$ and $yRz$ then $xRz$ for all $x,y,z\in A$.

- Equivalence relation: $R$ on $A$ is an equivalence relation if it is reflexive, symmetric and transitive.
- Partial order: $R$ is a partial order if it is reflexive, antisymmetric and transitive.

Closures:

- Transitive closure $R^*$: the smallest transitive relation on $A$ that contains $R$.
- Reflexive closure $R^\#$: the smallest reflexive relation on $A$ that contains $R$. $R^\#=R\cup\Delta A$.
- Symmetric closure $R^+$: the smallest symmetric relation that contains $R$. $R^+=R\cup R^{-1}$.

NOTE:

- Reflexive symmetric closure = symmetric reflexive closure of $R$.
- Reflexive transitive closure = transitive reflexive closure.
- Symmetric transitive closure ≠ transitive symmetric closure of $R$ (need not be equal).

## Equivalence classes and partitions

*(page 12)*

Let $R$ be an equivalence relation on $A$. For any $x\in A$, the equivalence class of $x$ is $[x]=\{y\mid y\in A\text{ and }(x,y)\in R\}$.

NOTE:

1. We can have $[x]=[y]$ even though $x\neq y$; $x,y\in A$.
2. The set of all distinct equivalence classes of the elements of $A$ defines a partition of $A$ with respect to $R$.

Quotient set: the set of all equivalence classes of $A$, written $A/R=\{[a]\mid a\in A\}$.

Partitions: let $A$ be a set and $A_1,A_2,\dots,A_n$ non-empty subsets. They form a partition $P$ of $A$ if:

- the union of the subsets is $A$: $\bigcup_{i=1}^nA_i=A_1\cup A_2\cup\dots\cup A_n=A$;
- $P$ contains no empty set: $A_i\neq\varnothing$ for all $i$;
- distinct subsets don't intersect: $A_i\cap A_j=\varnothing$ for all $i\neq j$.

NOTE: there's a direct link between equivalence classes and partitions. For any equivalence relation on $A$, the set of all its equivalence classes is a partition of $A$.

*(page 13)* Finding the equivalence relation from a partition: with $A=\{1,2,3,4\}$ and $\pi=\{\{1,2\},\{3\},\{4\}\}=\{A_1,A_2,A_3\}$, $R=A_1\times A_1\cup A_2\times A_2\cup A_3\times A_3$.

- $R$ is reflexive if $R^{-1}$ is reflexive.
- $R$ is symmetric if $R^{-1}$ is symmetric.
- $R$ is transitive if $R^{-1}$ is transitive.

(starred) If $R$ and $S$ are equivalence relations on $A$:

1. $R\cap S$ is an equivalence relation,
2. but $R\cup S$ is not (necessarily) an equivalence relation.

## Functions

1. One-one (injective): each element of the domain has a distinct image in the co-domain.
2. Many-one: at least two elements of the domain have the same image.
3. Onto (surjective): each element of the co-domain has at least one pre-image.
4. Into: at least one element of the co-domain is not the image of any element of the domain.

- Bijective: both one-one and onto.

*(page 14)* NOTE:

- A function $f$ is invertible ($f^{-1}$ exists) iff $f$ is bijective.
- A function $f:A\to B$ can be bijective iff $\lvert A\rvert=\lvert B\rvert$.

With $\lvert A\rvert=m$, $\lvert B\rvert=n$:

| Count | Value |
|---|---|
| functions | $n^m$ |
| relations | $2^{mn}$ |
| one-one functions | ${}^nP_m$ if $n\ge m$; 0 if $n<m$ |
| onto functions | $\sum_{r=1}^n(-1)^{n-r}\,{}^nC_r\,r^m$ if $m\ge n$; 0 if $m<n$ |
| bijective functions | $n!$ if $m=n$ |

### Permutation functions

A bijection $A\to A$. Number of permutation functions $=n!$

1. Every permutation that isn't a cycle can be broken into a product of disjoint cycles:

$$\begin{pmatrix}1&2&3&4&5&6&7\\3&1&5&6&2&4&7\end{pmatrix}=(1,3,5,2)\cdot(4,6)$$

2. Every cycle can be broken into a product of transpositions (cycles of length 2):
   - $(a,b,c,d,e)=(a,e)\cdot(a,b)\cdot(a,c)\cdot(a,d)$
   - $(1,3,5,2)\cdot(4,6)=(1,2)\cdot(1,5)\cdot(1,3)\cdot(4,6)$ = 4 transpositions (even permutation).

Transcriber's note: with the right-to-left convention used in the second line, $(a,b,c,d,e)=(a,e)\cdot(a,d)\cdot(a,c)\cdot(a,b)$.

*(page 15)* Every permutation is either even or odd:

- $E\cdot E=E$
- $O\cdot O=O$
- $O\cdot E=O$
- $E\cdot O=O$
- $E^{-1}=E$, $O^{-1}=O$

Transcriber's note: odd × odd is even ($O\cdot O=E$).

### Composition of functions

1. $f\circ g\neq g\circ f$
2. $f\circ f^{-1}=f^{-1}\circ f=I_A$ ($f:A\to A$)
3. $f\circ(g\circ h)=(f\circ g)\circ h$
4. $f^m\cdot f^n=f^{n}\cdot f^{m}$
5. If $f$ and $g$ are one-one, $f\circ g$ is one-one. If $f$ and $g$ are onto, $f\circ g$ is onto. If $f$ and $g$ are bijective, $f\circ g$ is bijective.

## Group theory

Algebraic structure: a non-empty set $S$ is an algebraic structure with respect to a binary operation $*$ if $(a*b)\in S$ for all $a,b\in S$.

- Groupoid: closed.
- Semigroup: closed + associative.
- Monoid: closed + associative + identity.
- Group: closed + associative + identity + inverse.
- Abelian group: closed + associative + identity + inverse + commutative.

### Properties of groups

*(page 16)*

1. The identity element of a group is unique: $e*a=a=a*e$.
2. $a^{-1}$ is unique for a given $a$.
3. $(a^{-1})^{-1}=a$, $(b^{-1})^{-1}=b$, $a^{-1}=b\Leftrightarrow b^{-1}=a$.
4. $(a*b)^{-1}=b^{-1}*a^{-1}$, $(b*a)^{-1}=a^{-1}*b^{-1}$, $(a*b*c)^{-1}=c^{-1}*b^{-1}*a^{-1}$. But in an abelian group both of these hold: $(a*b)^{-1}=b^{-1}*a^{-1}$ and $(a*b)^{-1}=a^{-1}*b^{-1}$.
5. Left and right cancellation: $ax=ay\Rightarrow x=y$, $xa=ya\Rightarrow x=y$. This works only in groups, not monoids, since $a^{-1}$ needn't exist in a monoid: $ax=ay\Rightarrow a^{-1}ax=a^{-1}ay\Rightarrow x=y$.
6. $ax=b$ and $ya=b$ have unique solutions in a group: $x=a^{-1}b$, $y=ba^{-1}$.

The operation table of a finite group is the Cayley table. No row or column has a repetition.

### Powers of an element ($a^n$)

$O(a)$, the order of $a$, is the smallest positive integer $n$ such that $a^n=e$.

Properties:

1. The order of $a$, $O(a)$, divides $O(G)$.
2. $O(a^{-1})=O(a)$
3. $O(a*b)=O(b*a)$
4. *(page 17)* $O(x^{-1}ax)=O(a)$, $O(xax^{-1})=O(a)$
5. $a^n=a^{n\bmod O(a)}$
6. $O(a)=n\Rightarrow a^{mn}=e$

### Cyclic groups

A group $(G,*)$ is cyclic iff there is a generator $g\in G$ such that for all $a\in G$, $a=g^n$ for some $n\in\mathbb{Z}$.

Properties:

1. $g$ is a generator of a cyclic group ⇔ $g^{-1}$ is a generator.
2. $g$ is a generator of the cyclic group $(G,*)$ iff $O(g)=O(G)$.
3. A cyclic group is always abelian.
4. A group of prime order is cyclic. A group of prime order $p$ has $p-1$ generators (everything except the identity): there are $p-1$ elements of order $p$, so $p-1$ elements whose order matches the order of the group.
5. Every subgroup of a cyclic group is cyclic.
6. The number of generators of a cyclic group of order $O(G)=n$ is $\phi(n)$ (Euler's totient function) $=\frac{n\times(p_1-1)(p_2-1)\cdots(p_n-1)}{p_1\times p_2\times\dots\times p_n}$.
7. If $g$ is a generator of the cyclic group $(G,*)$, then $g^x$ is also a generator iff $\gcd(x,n)=1$.

### Subgroups

$(H,*)$ is a subgroup of $(G,*)$ iff $H\subseteq G$ and $(H,*)$ is itself a group. Every group has the trivial subgroups $(G,*)$ and $(\{e\},*)$.

*(page 18)* Lagrange's theorem: if $H_1$ and $H_2$ are subgroups of $G$, then

1. $H_1\cap H_2$ is a subgroup of $G$;
2. $H_1\cup H_2$ need not be a subgroup of $G$;
3. $H_1\cup H_2$ is a subgroup of $G$ iff $H_1\subseteq H_2$ or $H_2\subseteq H_1$.

Transcriber's note: these three are subgroup facts. Lagrange's theorem itself says the order of a subgroup divides the order of the group (property 1 under powers of an element).

NOTE: if $(H,*)$ and $(K,*)\le(G,*)$, then $O(HK)=\frac{O(H)\times O(K)}{O(H\cap K)}$, where $HK=\{h*k\mid h\in H, k\in K\}$.

## POSET

A relation is a partial order if it is reflexive, antisymmetric and transitive.

- In a poset, the LUB and GLB of any two elements, if they exist, are unique.
- Join semilattice: a poset $A$ with relation $R$ in which a least upper bound exists for every pair of elements.
- Meet semilattice: a GLB exists for every pair of elements.
- Lattice: a poset in which both LUB and GLB exist for every pair of elements.
- Sublattice: a subset $M$ of $L$ is a sublattice if (i) $M$ is a lattice and (ii) for any $a,b\in M$, the LUB and GLB are the same in $M$ and $L$.
- *(page 19)* Bounded lattice: an upper bound $I$ and a lower bound $O$ exist. $I$ and $O$ are unique.
- Complement of an element (in a bounded lattice $L$): for $a\in L$, if some $b\in L$ has $(a\lor b)=I$ and $(a\land b)=O$, then $b$ is a complement of $a$.
- Complemented lattice: each element has a complement.
- Boolean algebra: $L$ is distributive and complemented.

NOTE:

1. In a lattice, the complement of an element may or may not exist. If it exists, it needn't be unique.
2. In a distributive lattice, the complement of an element, if it exists, is unique.
   - Distributive lattice: at most one complement.
   - Complemented lattice: at least one complement.
   - Boolean algebra: unique complement (exactly 1).

NOTE: $[D_n,\mid]$ is a Boolean algebra if $n$ is a square-free integer.

- $D_{18}$ includes 9 (a perfect square), so it's not a Boolean algebra.
- $D_{30}=\{1,2,3,5,6,10,15,30\}$ has no perfect square, so it is a Boolean algebra.

- In a totally ordered set, complements exist only for the upper bound and lower bound.
- Every totally ordered set is a distributive lattice.

*(page 20)*

- Maximal elements: in a poset, an element is maximal if it isn't related to any other element. For any two maximal elements, the LUB doesn't exist, so the poset is not a lattice.
- Minimal elements: an element is minimal if no other element of the poset is related to it. For any two minimal elements, the GLB doesn't exist.

## Graph theory

*(page 21)*

- Simple graph: no loops and no parallel edges.
- Regular graph: all vertices have the same degree.
- Complete graph: every vertex has degree $n-1$.
- Cycle graph: $n$ vertices and $n$ edges.
- Wheel graph: degree of the hub $=(n-1)$, number of edges $=2(n-1)$.
- Cyclic graph: at least one cycle.
- Tree: $n$ vertices, $n-1$ edges. At least two vertices have degree 1.
- Bipartite graph: $V=\{V_1,V_2\}$.
- Complete bipartite $K_{m,n}$: every vertex in $V_1$ is adjacent to every vertex in $V_2$.
  - $K_{m,n}$ has $(m+n)$ vertices and $(m\cdot n)$ edges.
  - $K_{m,n}$ is regular iff $m=n$.
  - $K_{1,1}$ is the only complete graph.
  - Max number of edges possible with $n$ vertices $=\lfloor n^2/4\rfloor$.
- (starred) $G$ is bipartite iff $G$ has no cycles of odd length.
- Star graph: $K_{1,n-1}$.

Distances:

- Distance $d(u,v)$: the number of edges in the shortest path between $u$ and $v$.
- Eccentricity of a vertex $e(v)$: $\max d(u,v)$ for all $u\in G$.
- Radius of a connected graph $r(G)$: the minimum eccentricity over all vertices.
- Diameter $d(G)$: the maximum eccentricity over all vertices.
- Central point: if $e(v)=r(G)$, $v$ is a central point.
- Center of a graph: the set of all central points.
- Circumference (perimeter) of $G$: the number of edges in the longest cycle of $G$.
- *(page 22)* Girth of $G$: the number of edges in the smallest cycle.

Degrees:

- $\sum_{i=1}^n\deg(v_i)=2\times\lvert E\rvert$
- $\sum_{i=1}^n\deg^+(v_i)=\lvert E\rvert$, $\sum_{i=1}^n\deg^-(v_i)=\lvert E\rvert$
- In any undirected graph, the number of vertices with odd degree is always even.
- If every vertex has degree $k$: $k\lvert V\rvert=2\lvert E\rvert$.
- If every vertex has degree at least $k$: $k\lvert V\rvert\le2\lvert E\rvert$ (this $k$ is written $\delta(G)$).
- If every vertex has degree at most $k$: $k\lvert V\rvert\ge2\lvert E\rvert$ (this $k$ is written $\Delta(G)$).

NOTE: in a simple graph with $n$ vertices ($n\ge2$), at least two vertices have the same degree.

Havel–Hakimi rule: sequence I $=\{s,t_1,t_2,\dots,t_s,d_1,d_2,\dots,d_n\}$ and sequence II $=\{t_1-1,t_2-1,\dots,t_s-1,d_1,d_2,\dots,d_n\}$. I is graphic iff II is graphic.

### Isomorphic graphs

If $G_1$ and $G_2$ are isomorphic:

1. $\lvert V(G_1)\rvert=\lvert V(G_2)\rvert$
2. $\lvert E(G_1)\rvert=\lvert E(G_2)\rvert$
3. The degree sequences of $G_1$ and $G_2$ are the same.
4. If vertices $\{v_1,\dots,v_k\}$ form a cycle of length $k$ in $G_1$, their images $\{f(v_1),f(v_2),\dots,f(v_k)\}$ form a cycle of length $k$ in $G_2$.

*(page 23)* All these conditions are necessary but not sufficient to prove two graphs are isomorphic.

NOTE:

1. $G_1\cong G_2$ iff $\overline{G_1}\cong\overline{G_2}$.
2. $G_1\cong G_2$ iff the adjacency matrices of $G_1$ and $G_2$ are the same.
3. $G_1\cong G_2$ iff the corresponding subgraphs of $G_1$ and $G_2$ are isomorphic.

- If a simple graph $G$ is isomorphic to its complement $\overline G$, it's a self-complementary graph. Then $\lvert E(G)\rvert=\frac{n(n-1)}{4}$ and $\lvert V(G)\rvert=4k$ or $(4k+1)$.
- $C_5$ is the only cycle graph isomorphic to its complement.
- A tree with 4 vertices (the path) is isomorphic to its complement.

### Planar graphs

A graph $G$ is planar if it can be drawn on a plane or sphere so that no two edges cross each other at a non-vertex point.

- Sum of degrees of regions: $\sum_{i=1}^m(n_i)=2\lvert E\rvert$.
- If every region has degree $k$: $k\lvert R\rvert=2\lvert E\rvert$. At least $k$: $k\lvert R\rvert\le2\lvert E\rvert$. At most $k$: $k\lvert R\rvert\ge2\lvert E\rvert$.
- *(page 24)* A simple planar graph with at least 2 edges has every region of degree ≥ 3 ($k\ge3$): $3\lvert R\rvert\le2\lvert E\rvert$.

Euler's formula, for a connected planar graph: $\lvert V\rvert+\lvert R\rvert=\lvert E\rvert+2$. If $G$ is planar with $k$ components: $\lvert V\rvert+\lvert R\rvert=\lvert E\rvert+(k+1)$.

Edge–vertex inequality, for a connected planar graph with every region of degree at least $k$: $\lvert E\rvert\le\frac{k}{k-2}(\lvert V\rvert-2)$. For a simple connected planar graph, $k=3$: $\lvert E\rvert\le3\lvert V\rvert-6$.

NOTE:

1. $K_{3,3}$ is not a planar graph.
2. $K_5$ has a cycle of odd length, i.e. $K_5$ is not planar.

Transcriber's note: $K_5$ is non-planar because it breaks $\lvert E\rvert\le3\lvert V\rvert-6$ (10 > 9). Having an odd cycle doesn't make a graph non-planar.

Kuratowski's theorem: a graph $G$ is non-planar iff $G$ has a subgraph homeomorphic to $K_5$ or $K_{3,3}$.

Homeomorphic graphs: two graphs are homeomorphic if each can be obtained from the same graph $G$ by dividing some edges of $G$ with
 *(page 25)* more vertices.

- If two graphs are isomorphic, they're homeomorphic too. The converse need not be true.
- Any graph with 8 or fewer edges is planar.
- Any graph with 4 or fewer vertices is planar.
- The complete graph $K_n$ is planar iff $n\le4$.
- The complete bipartite graph $K_{m,n}$ is planar iff $m\le2$ or $n\le2$.
- The simple non-planar graph with the fewest vertices is $K_5$.
- The simple non-planar graph with the fewest edges is $K_{3,3}$.

### Polyhedral graph

A simple connected planar graph is polyhedral if $\deg(v)\ge3$ for all $v$. Then $3\lvert V\rvert\le2\lvert E\rvert$ and $3\lvert R\rvert\le2\lvert E\rvert$.

### Colourings

- Chromatic number of $G$ = 1 iff $G$ is a null graph.
- If $G$ isn't a null graph, $\chi\ge2$.
- Four colour theorem: every planar graph is 4-colourable, i.e. $\chi(G)\le4$. It also holds for region colouring.

### Matching

A subgraph $M$ of $G$ is a matching if each vertex of $G$ is incident with at most one edge in $M$: $\deg(v)\le1$ for all $v\in G$.

*(page 26)* Perfect matching: every vertex of $G$ is matched in $M$, i.e. $\deg(v)=1$ for all $v\in G$.

NOTE:

- Every perfect matching is also a maximum matching.
- A maximum matching need not be perfect.
- If $G$ has a perfect matching, it has an even number of vertices. The converse need not be true.
- A graph with an odd number of vertices can't have a perfect matching.
- Number of perfect matchings in $K_{2n}=\frac{(2n)!}{2^nn!}$.
- A complete bipartite graph has a perfect matching iff $m=n$.
- Number of perfect matchings in $K_{m,n}$ ($m=n$) $=n!$
- For $n\ge4$ and $n$ even, a cycle graph $C_n$ has only 2 perfect matchings.
- A tree can have at most one perfect matching.

### Line (edge) covering

$\deg(v)\ge1$ for all $v\in G$.

- A line covering of $G$ doesn't exist iff $G$ has an isolated vertex.
- A line covering of a graph with $n$ vertices has at least $\lceil n/2\rceil$ edges.

Properties:

- Every line covering contains a minimal line covering, but not every line covering contains a minimum line covering.
- *(page 27)* No minimal line covering contains a cycle.
- If a line covering $C$ contains no paths of length 3 or more, then $C$ is a minimal line covering: all components of $C$ are star graphs, and no edge can be deleted.

Independent line set: for $G=(V,E)$, a subset $L$ of $E$ is an independent line set if no two edges in $L$ are adjacent.

Line independence number: the number of edges in a maximum independent line set of $G$.

### Vertex coverings

For $G=(V,E)$, a subset $K$ of $V$ is a vertex covering if every edge of $G$ is covered (incident with a vertex in $K$).

- Independent vertex set: a subset $S$ of $V$ in which no two vertices are adjacent.
- Vertex independence number: the number of vertices in a maximum independent vertex set.

### Complete matchings

Let $G=(V,E)$ be bipartite with partition $V=\{V_1,V_2\}$. A matching from $V_1$ to $V_2$ is complete if every vertex in $V_1$ is matched.

*(page 28)* NOTE: in a bipartite graph with partition $\{V_1,V_2\}$, a complete matching from $V_1$ to $V_2$ exists if $\delta(V_1)\ge\Delta(V_2)$, i.e. the min degree of the vertices in $V_1$ ≥ the max degree of the vertices in $V_2$.

Summary:

- Independence number $\alpha_0$: maximum number of non-adjacent vertices.
- Vertex covering number $\beta_0$: minimum number of vertices that cover all the edges.
- Matching number $\alpha_1$: maximum number of non-adjacent edges.
- Edge covering number $\beta_1$: minimum number of edges that cover all the vertices, + the number of isolated vertices if any exist.

### Spanning trees

A subgraph $H$ of $G$ is a spanning tree of $G$ if (i) $H$ is a tree and (ii) $H$ contains all vertices of $G$.

*(page 29)* Circuit rank of a graph $G$: a spanning tree $T$ of $G$ has $(n-1)$ edges. The number of edges we must delete from $G$ to get a spanning tree is the circuit rank: $\lvert E\rvert-\lvert V\rvert+1$.

- Number of spanning trees in the complete graph $K_n=n^{n-2}$.

Kirchhoff's theorem:

- Let $A$ be the adjacency matrix of the connected graph $G$.
- Let $M$ be the matrix obtained from $A$ by replacing each 1 with −1 and each 0 on the principal diagonal with the degree of the corresponding vertex.
- The cofactor of any element of $M$ = the number of spanning trees in $G$.

### Cut vertices and cut edges

Cut vertex (articulation point): in a connected graph $G$, a vertex $v$ is a cut vertex iff $G-\{v\}$ is disconnected.

- A connected graph with $n$ vertices can have at most $n-2$ cut vertices.

Cut edge (bridge): in a connected graph $G$, an edge $e$ is a cut edge if $G-e$ is disconnected.

*(page 30)* NOTE:

- An edge $e$ of a connected graph $G$ is a cut edge iff $e$ isn't part of any cycle in $G$.
- If $G$ is connected with $n$ vertices, the max number of cut edges is $n-1$.
- In a connected graph with a cut edge, a cut vertex also exists, because at least one vertex of a cut edge is a cut vertex.
- In a connected graph with a cut vertex, a cut edge may or may not exist.

Cut set: for a connected graph $G=(V,E)$, a subset $E'$ of $E$ is a cut set if deleting all edges of $E'$ disconnects $G$, and deleting no proper subset of $E'$ does.

- Edge connectivity $\lambda(G)$: the minimum number of edges whose removal disconnects $G$. If $G$ has a cut edge, $\lambda(G)=1$.
- Vertex connectivity $\kappa(G)$: the minimum number of vertices whose removal disconnects $G$ or reduces it to a trivial graph. If $G$ has a cut vertex, $\kappa(G)=1$.

NOTE: for any connected graph $G$, $\kappa(G)\le\lambda(G)\le\delta(G)$ (vertex connectivity ≤ edge connectivity ≤ min degree).

*(page 31)* NOTE:

1. A simple graph with $n$ vertices is necessarily disconnected if $\lvert E\rvert<(n-1)$.
2. A simple graph with $n$ vertices is necessarily connected if $\lvert E\rvert>\frac{(n-1)(n-2)}{2}$.

### Traversable graphs

A connected graph $G$ is traversable if there's a path containing each edge of $G$ exactly once and each vertex at least once. That path is an Euler path.

Euler circuit: an Euler path whose starting vertex is the same as its ending vertex.

Theorem: a connected graph $G$ is traversable iff the number of odd-degree vertices in $G$ is exactly 2 or 0.

- Case I: exactly 2 odd-degree vertices. An Euler path exists but an Euler circuit doesn't. The Euler path starts at one odd-degree vertex and ends at the other.
- Case II: 0 odd-degree vertices (connected $G$). Both an Euler circuit and an Euler path exist.

NOTE: every cycle is a circuit, but not every circuit is a cycle.

### Hamiltonian graphs

*(page 32)*

- Hamiltonian graph: there's a cycle containing each vertex of $G$ exactly once.
- Semi-Hamiltonian: a connected graph with a path containing each vertex exactly once (a Hamiltonian path).
- An Euler circuit contains each edge of the graph exactly once, whereas a Hamiltonian circuit can skip some edges.
- If $G$ has a cut vertex, a Hamiltonian cycle isn't possible (a Hamiltonian path may exist).

The notebook ends here.
