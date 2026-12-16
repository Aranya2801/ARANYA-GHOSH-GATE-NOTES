---
title: Linear algebra short notes (handwritten, digital copy)
subject: Linear algebra
papers: [CS, DA]
author: Anjali Chauhan (GATE CS AIR 13), shared with permission
pages: 13
transcribed: 2026-12-16
---

# Linear algebra short notes

> Handwritten by **Anjali Chauhan** (GATE CS AIR 13) and shared here with her permission. Her free resources: [YouTube](https://www.youtube.com/@anjc24) · [LinkedIn](https://www.linkedin.com/in/anjali-chauhan24/) · [GATE CSE free resources sheet](https://docs.google.com/spreadsheets/d/1As59CVH3AVzfKhK0t_Aw3rmF6RY9i2E-e0q2r349LwA/edit). Typed up by Aranya Ghosh.

Typed copy of Anjali's 13-page handwritten notebook on matrices. The scanned pages are in [`pages/`](pages/). Maths is copied as written; where the notebook has a slip, the line stays and a "Transcriber's note" follows it. There is also a typeset [PDF](linear-algebra-short-notes.pdf) and a [Word copy](linear-algebra-short-notes.docx) of this page.

## Types of matrices

*(page 1)*

1. Column matrix: only one column.
2. Row matrix: only one row.
3. Rectangular matrix: $m\neq n$.
4. Square matrix: $m=n$.
5. Diagonal matrix: $A=\begin{bmatrix}1&0&0\\0&2&0\\0&0&3\end{bmatrix}$. The circled 1, 2, 3 are the principal (primary) diagonal.
   - A null matrix is also a diagonal matrix.
   - $\begin{bmatrix}1&0\\0&2\end{bmatrix}\times\begin{bmatrix}10&0\\0&11\end{bmatrix}=\begin{bmatrix}10&0\\0&22\end{bmatrix}$
   - $\begin{bmatrix}1&0\\0&2\end{bmatrix}^{-1}=\begin{bmatrix}1/1&0\\0&1/2\end{bmatrix}$
6. Unit matrix: always a square matrix, $a_{ij}=1$ if $i=j$, $0$ if $i\neq j$.
   - It is also a diagonal matrix.
   - $I^{-1}=I$, $\lvert I\rvert=1$, $AI=IA=A$.

*(page 2)*

7. Null matrix: all elements are zero.
8. Upper triangular matrix (UTM): $A=\begin{bmatrix}1&4&5\\0&2&6\\0&0&7\end{bmatrix}$
   - Eigenvalues = diagonal elements = 1, 2, 7.
   - $\lvert A\rvert$ = product of diagonal elements = $1\times2\times7=14$.
9. Lower triangular matrix (LTM): $A=\begin{bmatrix}1&0&0\\4&2&0\\5&6&3\end{bmatrix}$
10. Scalar matrix: primary diagonal elements are the same. $\begin{bmatrix}k&0\\0&k\end{bmatrix}=k\cdot I$
11. Symmetric matrix: square matrix with $A=A^T$, so $a_{ij}=a_{ji}$.
12. Skew-symmetric matrix: $A=-A^T$, so $a_{ij}=-a_{ji}$.
    - All diagonal elements must be zero.

*(page 3, starred)* If $A$ is a real square matrix:

- $A+A^T$ is always symmetric.
- $A-A^T$ is always skew-symmetric.
- $A\cdot A^T$ is always symmetric.

$$A=\frac{1}{2}(A+A^T)+\frac{1}{2}(A-A^T)$$

So $A$ = symmetric matrix + skew-symmetric matrix.

13. Hermitian matrix: $a_{ij}=\overline{a_{ji}}$.
    - Necessary condition: $A=A^\theta$, where $A^\theta$ is the transposed conjugate of $A$.
    - Example: $A=\begin{bmatrix}1&1+4i&2+3i\\1-4i&2&5+i\\2-3i&5-i&4\end{bmatrix}$
14. Skew-Hermitian matrix: $a_{ij}=-\overline{a_{ji}}$.
    - Diagonal elements must be zero or purely imaginary.
    - Example: $A=\begin{bmatrix}0&-2-3i\\2-3i&0\end{bmatrix}$
    - Necessary and sufficient condition: $A^\theta=-A$.

*(page 4)*

15. Orthogonal matrix: $AA^T=A^TA=I$, so $A^{-1}=A^T$.
    - When $\lvert A\rvert=1$ and $A^{-1}=A^T$ both hold, it is called a rotational matrix.
16. Singular and non-singular matrix:

    | Singular | Non-singular |
    |---|---|
    | non-invertible | invertible |
    | $\lvert A\rvert=0$ | $\lvert A\rvert\neq0$ |
    | inverse not possible | inverse possible |

17. Unitary matrix: $AA^\theta=A^\theta A=I$.
    - $A^\theta$ = transpose of conjugate, $(\overline{A})^T=\overline{(A^T)}$.
    - $A^{-1}=A^\theta$.
18. Special matrices:
    - Involutory matrix: $A^2=I$
    - Idempotent matrix: $A^2=A$
    - Nilpotent matrix: $A^k=0$, where $k$ is the index of the nilpotent matrix $A$.

## Properties of transpose

*(page 5; 4 and 5 are starred)*

1. $(A^T)^T=A$
2. $(A+B)^T=A^T+B^T$
3. $(kA)^T=kA^T$
4. $(AB)^T=B^TA^T$
5. $\lvert A^T\rvert=\lvert A\rvert$

## Properties of inverse

*(3, 4, 6, 7 are starred)*

1. $AA^{-1}=A^{-1}A=I$
2. $(A^{-1})^{-1}=A$
3. $(AB)^{-1}=B^{-1}A^{-1}$
4. $(kA^{-1})=k^{-1}A^{-1}$

   Transcriber's note: this should read $(kA)^{-1}=k^{-1}A^{-1}$.
5. $(A^T)^{-1}=(A^{-1})^T$
6. $A\cdot(\operatorname{adj}A)=\lvert A\rvert I=(\operatorname{adj}A)\cdot A$
7. $\lvert A^{-1}\rvert=\frac{1}{\lvert A\rvert}$
8. If $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ is $2\times2$, then $A^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$

If $A$, $B$, $C$ are square matrices of the same type and $A$ is non-singular:

- $AB=AC\Rightarrow B=C$
- $BA=CA\Rightarrow B=C$

Also:

- $\lvert\operatorname{adj}A\rvert=\lvert A\rvert^{n-1}$
- $\operatorname{adj}A^T=(\operatorname{adj}A)^T$
- $\operatorname{adj}(\operatorname{adj}A)=\lvert A\rvert^{n-2}A$

## Operations on matrices

*(page 6)*

1. Matrix addition is commutative: $A+B=B+A$.
2. Matrix addition is associative: $(A+B)+C=A+(B+C)$.
3. Matrix multiplication is not commutative.
4. Matrix multiplication is associative: $(AB)C=A(BC)$.
5. $AB=0$: one of them may or may not be zero.

## Determinants

### Minors and cofactors

For $\begin{vmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{vmatrix}_{3\times3}$:

- Minor of $a_{21}$: $M_{21}=a_{12}a_{33}-a_{13}a_{32}$
- Cofactor: $A_{ij}=(-1)^{i+j}M_{ij}$

### Inverse of a $3\times3$ matrix

$A=\begin{bmatrix}1&0&1\\-1&1&1\\0&1&0\end{bmatrix}$

1. Minors of $A$: $\begin{bmatrix}-1&0&-1\\-1&0&1\\-1&2&1\end{bmatrix}$
2. Cofactors of $A$: $\begin{bmatrix}-1&0&-1\\1&0&-1\\-1&-2&1\end{bmatrix}$
3. $\operatorname{adj}A=[\text{cofactor}]^T=\begin{bmatrix}-1&1&-1\\0&0&-2\\-1&-1&1\end{bmatrix}$

Inverse: $A^{-1}=\frac{\operatorname{adj}A}{\lvert A\rvert}=\frac{1}{2}\begin{bmatrix}-1&1&-1\\0&0&-2\\-1&-1&1\end{bmatrix}$

Transcriber's note: for this $A$, $\lvert A\rvert=-2$, so the factor in front should be $-\frac{1}{2}$.

### Properties

*(page 7)*

1. If two rows & two columns are interchanged, the value of $\Delta$ is multiplied by $-1$.

   Transcriber's note: swapping two rows, or two columns, changes the sign. Doing both swaps leaves it unchanged.
2. $\lvert A\rvert=0$ when:
   - (a) two rows are the same: $\begin{vmatrix}1&2&3\\4&5&6\\1&2&3\end{vmatrix}=0$
   - (b) two rows are proportional: $\begin{vmatrix}1&2&3\\0&1&5\\3&6&9\end{vmatrix}=0$
   - (c) a row is all zeros: $\begin{vmatrix}1&2&3\\0&0&0\\4&7&3\end{vmatrix}=0$
   - (d) the entries run in consecutive order: $\begin{vmatrix}1&2&3\\4&5&6\\7&8&9\end{vmatrix}=0$
   - The determinant of an LTM, UTM, scalar matrix or identity matrix is the product of its diagonal elements.
3. If $A$ is an $n\times n$ matrix, then $\lvert kA\rvert=k^n\lvert A\rvert$.

## Rank of a matrix

*(page 8)*

Rank of a matrix = number of non-zero rows in echelon form.

Properties:

1. If $A$ is $m\times n$, then $\rho(A)\le\min(m,n)$.
2. If $\rho(A)=n$, then every minor of order $n+1$, $n+2$ is zero.
3. If $A$ is $n\times n$ and non-singular ($\lvert A\rvert\neq0$), then $\rho(A)=n$.
4. $\rho(A)=\rho(A^T)$
5. $\lvert A\rvert=0\Rightarrow\rho(A)\neq n$; $\lvert A\rvert\neq0\Rightarrow\rho(A)=n$.

## Eigenvalues ($\lambda$)

- Characteristic polynomial of $A$: $\lvert A-\lambda I\rvert$.
- Characteristic equation of $A$: $\lvert A-\lambda I\rvert=0$, with roots $\lambda=\lambda_1,\lambda_2,\lambda_3$.
- Other names for the roots: eigenvalues, characteristic roots, latent roots, proper values, characteristic values.

### Methods to find eigenvalues

- $2\times2$ matrix: $\lambda^2-\lambda S+\lvert A\rvert=0$, where $S$ is the trace of $A$.
- $3\times3$ matrix: $\lambda^2-S_1\lambda^2+S_2\lambda-\lvert A\rvert=0$, where $S_1$ is the trace of $A$ and $S_2$ is the sum of the minors of the diagonal elements:

$$S_2=\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}+\begin{vmatrix}a_{22}&a_{23}\\a_{32}&a_{33}\end{vmatrix}+\begin{vmatrix}a_{11}&a_{13}\\a_{31}&a_{33}\end{vmatrix}$$

Transcriber's note: the first term should be $\lambda^3$. Also, the notebook writes the last minor with $a_{12}$ in the top row; it is $a_{13}$.

### Properties

*(page 9)*

1. $\lambda_1+\lambda_2+\dots+\lambda_n=\operatorname{Trace}(A)$
2. $\lambda_1\lambda_2\cdots\lambda_n=\lvert A\rvert$
3. Eigenvalues of a UTM, LTM, diagonal, scalar or identity matrix = its diagonal elements.
4. Size of matrix = number of eigenvalues.
5. Eigenvalues can be:
   - real numbers: 0, +, − (not necessary that they appear in pairs);
   - complex numbers $a\pm bi$ (always in pairs).
6. - Hermitian matrix: eigenvalues are real.
   - Symmetric matrix: eigenvalues are real.
   - Skew-symmetric matrix: eigenvalues are imaginary or zero.
   - Unitary matrix: eigenvalues are either +1 or −1.
   - Orthogonal matrix: if $\lambda$ is an eigenvalue, then $\frac{1}{\lambda}$ is also one.

   Transcriber's note: for a unitary matrix the eigenvalues have $\lvert\lambda\rvert=1$. They can be any point on the unit circle, not only ±1.
7. If $\lambda$ is an eigenvalue of $A$, then:
   - $A^{-1}\to\lambda^{-1}$ $\left(\frac{1}{\lambda}\right)$
   - $A^2\to\lambda^2$
   - $A^m\to\lambda^m$
   - $\operatorname{adj}A\to\frac{\lvert A\rvert}{\lambda}$

## Eigenvectors

*(page 10)*

- They only scale, they don't rotate.
- $AX=\lambda X$, where $X$ is the eigenvector.
- Equation to find eigenvectors: $[A-\lambda I]X=0$.

Properties:

1. If eigenvalues are real, eigenvectors are also real.
2. If eigenvalues are complex, eigenvectors are also complex.
3. The eigenvector of $A$ and $A^m$ is the same.
4. Eigenvectors of a symmetric matrix are orthogonal vectors, i.e. the dot product is zero ($x_1\cdot x_2=0$).

### Linearly independent and dependent vectors

- Condition: $k_1x_1+k_2x_2+k_3x_3=0$.
- When $k_1=k_2=k_3=0$ is the only solution, the vectors are linearly independent. Otherwise they are dependent.
- Number of linearly independent vectors = $n-r$, where $n$ is the number of variables and $r$ is the rank of $[A-\lambda I]$.

## Cayley–Hamilton theorem

*(page 11)*

Every square matrix satisfies its characteristic equation ($A\to\lambda$, $\lambda\to A$).

Example: $A^2-3A-10I=0 \iff \lambda^2-3\lambda-10=0$.

## System of linear equations

- $AX=B$: non-homogeneous system. Unique solution, infinitely many solutions, or no solution.
- $AX=0$: homogeneous system. Unique solution or infinitely many solutions.

Steps to identify the system:

1. Write the equations as $AX=B$.
2. Augmented matrix: $[A:B]$.
3. Perform operations and reduce to max.
4. Find the ranks $\rho(A)$ and $\rho(A:B)$.

Transcriber's note: "reduce to max" is as written; the step is reducing to echelon form.

Conditions:

1. $\rho(A)\neq\rho(A:B)$, or $\rho(A)<\rho(A:B)$: no solution.
2. $\rho(A)=\rho(A:B)$:
   - $\rho$ = number of variables: unique solution;
   - $\rho$ < number of variables: infinitely many solutions.

Tricks for $2\times2$:

1. $2x+3y=7$, $x-y=1$: valid and distinct equations, unique solution.
2. $2x+3y=7$, $8x+12y=28$: valid and the same, infinitely many solutions.
3. *(page 12)* $2x+3y=7$, $4x+6y=20$: not valid, no solution.

For $3\times3$ ($AX=B$):

- $\lvert A\rvert\neq0$: unique solution.
- $\lvert A\rvert=0$: infinitely many solutions or no solution.

For $AX=0$ (homogeneous):

| $\lvert A\rvert=0$ | $\lvert A\rvert\neq0$ |
|---|---|
| infinitely many solutions | unique solution |
| non-zero solution | $x=y=z=0$ |
| non-trivial solution | zero (trivial) solution |

NOTE:

- $\rho(A+B)\neq\rho(A)+\rho(B)$
- $\lvert A+B\rvert\neq\lvert A\rvert+\lvert B\rvert$
- $\rho(A+B)\le\rho(A)+\rho(B)$
- $\rho(A-B)\ge\rho(A)-\rho(B)$
- $\rho(A)\le\min(m,n)$
- $\rho(AB)\le\min[\rho(A),\rho(B)]$
- $\rho(A)=\rho(A^T)=\rho(AA^T)=\rho(A^TA)$

- Number of linearly independent solutions = $n-r$, where $n$ is the number of variables and $r$ is the rank of $A$.
- Number of linearly independent vectors = $n-r$, where $n$ is the number of variables and $r$ is the rank of the matrix for the repeating eigenvalue (rank of $(A-\lambda I)$).

*(page 13)*

- Independent: rank of $A$ = size of $A$, or $\lvert A\rvert\neq0$.
- Dependent: rank of $A$ < size of $A$, or $\lvert A\rvert=0$.
- Eigenvalues the same: the vectors can be linearly independent or linearly dependent (1 vector for 2 eigenvalues).
- Eigenvalues distinct: linearly independent vectors.

The notebook ends here.
