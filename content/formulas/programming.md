# Programming in C

## Operators

| Fact | Rule |
|---|---|
| Integer division | truncates toward zero |
| Sign of `a % b` | same as `a` |
| Identity | `(a / b) * b + a % b == a` |
| `int` meets `unsigned` | the `int` becomes `unsigned` |
| `x << k` | $x \cdot 2^k$ (if no overflow) |
| `x >> k`, $x \ge 0$ | $\lfloor x / 2^k \rfloor$ |
| `&&`, `\|\|` | short-circuit, left to right |
| Comma | value of the right operand |

## Pointers and arrays

| Quantity | Formula |
|---|---|
| `p + k` moves by | `k * sizeof(*p)` bytes |
| `q - p` | number of elements between them |
| Row-major `A[i][j]`, $C$ columns | base $+ (iC + j)\,w$ |
| Column-major `A[i][j]`, $R$ rows | base $+ (jR + i)\,w$ |
| Row-major with lower bounds | base $+ ((i - l_1)(u_2 - l_2 + 1) + (j - l_2))\,w$ |
| Elements in an array | `sizeof(a) / sizeof(a[0])` (not inside a function taking `a[]`) |
| `sizeof("abc")` | 4 (includes `'\0'`) |

## Recursion counts

| Code shape | Count |
|---|---|
| `f(n-1); work; f(n-1);` | $2^n - 1$ units of work |
| naive Fibonacci calls, base `n <= 1` | $2F(n+1) - 1$ |
| nested `for (j = i; j < n; j++)` | $n(n+1)/2$ |

## Storage classes

| Class | Lifetime | Default |
|---|---|---|
| local (`auto`) | the call | garbage |
| `static` local | program | 0, initialised once |
| global | program | 0 |
