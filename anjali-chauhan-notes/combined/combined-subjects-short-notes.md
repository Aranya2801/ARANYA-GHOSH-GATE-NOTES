---
title: Combined subjects short notes (handwritten, digital copy)
subject: Last-minute formula notebook (maths, probability, CN, discrete maths, DS, COA, digital logic, DBMS)
papers: [CS, DA]
author: Anjali Chauhan (GATE CS AIR 13), shared with permission
pages: 20
transcribed: 2026-12-16
---

# Combined subjects short notes

> Handwritten by **Anjali Chauhan** (GATE CS AIR 13) and shared here with her permission. Her free resources: [YouTube](https://www.youtube.com/@anjc24) · [LinkedIn](https://www.linkedin.com/in/anjali-chauhan24/) · [GATE CSE free resources sheet](https://docs.google.com/spreadsheets/d/1As59CVH3AVzfKhK0t_Aw3rmF6RY9i2E-e0q2r349LwA/edit). Typed up by Aranya Ghosh.

Typed copy of Anjali's 20-page "everything on a few pages" notebook for the last days before the exam. The scanned pages are in [`pages/`](pages/). Where the notebook has a slip, the line stays and a "Transcriber's note" follows it. There is also a typeset [PDF](combined-subjects-short-notes.pdf) and a [Word copy](combined-subjects-short-notes.docx) of this page.

## Maths

### Trigonometry

*(page 1)*

| | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| $\sin\theta$ | 0 | $1/2$ | $1/\sqrt2$ | $\sqrt3/2$ | 1 |
| $\cos\theta$ | 1 | $\sqrt3/2$ | $1/\sqrt2$ | $1/2$ | 0 |
| $\tan\theta$ | 0 | $1/\sqrt3$ | 1 | $\sqrt3$ | $\infty$ |

- $\cos(x+y)=\cos x\cos y-\sin x\sin y$
- $\cos(x-y)=\cos x\cos y+\sin x\sin y$
- $\sin(x+y)=\sin x\cos y+\cos x\sin y$
- $\sin(x-y)=\sin x\cos y-\cos x\sin y$
- $\tan(x+y)=\frac{\tan x+\tan y}{1-\tan x\tan y}$, $\tan(x-y)=\frac{\tan x-\tan y}{1+\tan x\tan y}$
- $\cot(x+y)=\frac{\cot x\cot y-1}{\cot x+\cot y}$, $\cot(x-y)=\frac{\cot x\cot y+1}{\cot y-\cot x}$

- $2\sin x\cos y=\sin(x+y)+\sin(x-y)$
- $2\cos x\sin y=\sin(x+y)-\sin(x-y)$
- $2\cos x\cos y=\cos(x+y)+\cos(x-y)$
- $2\sin x\sin y=\cos(x-y)-\cos(x+y)$

- $\sin A+\sin B=2\sin\frac{A+B}{2}\cos\frac{A-B}{2}$
- $\sin A-\sin B=2\cos\frac{A+B}{2}\sin\frac{A-B}{2}$
- $\cos A+\cos B=2\cos\frac{A+B}{2}\cos\frac{A-B}{2}$
- $\cos A-\cos B=-2\sin\frac{A+B}{2}\sin\frac{A-B}{2}$

- $\sin2\theta=2\sin\theta\cos\theta=\frac{2\tan\theta}{1+\tan^2\theta}$
- $\cos2\theta=\cos^2\theta-\sin^2\theta=1-2\sin^2\theta=2\cos^2\theta-1=\frac{1-\tan^2\theta}{1+\tan^2\theta}$
- $\tan2\theta=\frac{2\tan\theta}{1-\tan^2\theta}$
- *(page 2)* $\sin3\theta=3\sin\theta-4\sin^3\theta$, $\cos3\theta=4\cos^3\theta-3\cos\theta$, $\tan3\theta=\frac{3\tan\theta-\tan^3\theta}{1-3\tan^2\theta}$
- $\sin\frac{\theta}{2}=\pm\sqrt{\frac{1-\cos\theta}{2}}$, $\cos\frac{\theta}{2}=\pm\sqrt{\frac{1+\cos\theta}{2}}$, $\tan\frac{\theta}{2}=\pm\sqrt{\frac{1-\cos\theta}{1+\cos\theta}}$

### Differentiation

| | |
|---|---|
| $\frac{d}{dx}x^n=nx^{n-1}$ | $\frac{d}{dx}(\sin^{-1}x)=\frac{1}{\sqrt{1-x^2}}$ |
| $\frac{d}{dx}(\sin x)=\cos x$ | $\frac{d}{dx}(\cos^{-1}x)=\frac{-1}{\sqrt{1-x^2}}$ |
| $\frac{d}{dx}(\cos x)=-\sin x$ | $\frac{d}{dx}(\tan^{-1}x)=\frac{1}{1+x^2}$ |
| $\frac{d}{dx}(\tan x)=\sec^2x$ | $\frac{d}{dx}(\cot^{-1}x)=\frac{-1}{1+x^2}$ |
| $\frac{d}{dx}(\cot x)=-\operatorname{cosec}^2x$ | $\frac{d}{dx}(\sec^{-1}x)=\frac{1}{x\sqrt{1-x^2}}$ |
| $\frac{d}{dx}(\sec x)=\sec x\tan x$ | $\frac{d}{dx}(\operatorname{cosec}^{-1}x)=\frac{-1}{x\sqrt{1-x^2}}$ |
| $\frac{d}{dx}(\operatorname{cosec}x)=-\operatorname{cosec}x\cot x$ | $\frac{d}{dx}(e^x)=e^x$ |
| $\frac{d}{dx}(a^x)=a^x\log_e a$ | $(uv)'=uv'+vu'$ |
| $\frac{d}{dx}(\log_e x)=\frac{1}{x}$ | $\left(\frac{u}{v}\right)'=\frac{vu'-uv'}{v^2}$ (quotient rule) |

Transcriber's note: for $\sec^{-1}x$ and $\operatorname{cosec}^{-1}x$ the root is $\sqrt{x^2-1}$, not $\sqrt{1-x^2}$.

### Integration

*(page 3)*

| | |
|---|---|
| $\int\cos x\,dx=\sin x+C$ | $\int\frac{1}{x}dx=\log x+C$ |
| $\int\sin x\,dx=-\cos x+C$ | $\int\tan x\,dx=-\log\lvert\cos x\rvert=\log\lvert\sec x\rvert$ |
| $\int\sec^2x\,dx=\tan x+C$ | $\int\cot x\,dx=\log\lvert\sin x\rvert+C$ |
| $\int\operatorname{cosec}^2x\,dx=-\cot x+C$ | $\int\sec x\,dx=\log\lvert\sec x+\tan x\rvert+C$ |
| $\int\sec x\tan x\,dx=\sec x+C$ | $\int\operatorname{cosec}x\,dx=\log\lvert\operatorname{cosec}x-\cot x\rvert+C$ |
| $\int\operatorname{cosec}x\cot x\,dx=-\operatorname{cosec}x+C$ | $\int\frac{dx}{\sqrt{x^2+a^2}}=\log\lvert x+\sqrt{x^2+a^2}\rvert+C$ |
| $\int e^x\,dx=e^x+C$ | $\int\frac{dx}{\sqrt{x^2-a^2}}=\log\lvert x+\sqrt{x^2-a^2}\rvert+C$ |
| $\int a^x\,dx=\frac{a^x}{\log_e a}+C$ | $\int\sqrt{a^2-x^2}\,dx=\frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac{x}{a}$ |
| $\int\frac{dx}{x^2+a^2}=\frac{1}{a}\tan^{-1}\frac{x}{a}+C$ | $\int\sqrt{x^2+a^2}\,dx=\frac{x}{2}\sqrt{x^2+a^2}+\frac{a^2}{2}\log\lvert x+\sqrt{x^2+a^2}\rvert$ |
| $\int\frac{dx}{x^2-a^2}=\frac{1}{2a}\log\left\lvert\frac{x-a}{x+a}\right\rvert+C$ | $\int\sqrt{x^2-a^2}\,dx=\frac{x}{2}\sqrt{x^2-a^2}-\frac{a^2}{2}\log\lvert x+\sqrt{x^2-a^2}\rvert$ |
| $\int\frac{dx}{a^2-x^2}=\frac{1}{2a}\log\left\lvert\frac{a+x}{a-x}\right\rvert+C$ | |
| $\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac{x}{a}+C$ | |

Integration by parts (ILATE):

$$\int u\,v\,dx=u\int v\,dx-\int\left[\frac{du}{dx}\int v\,dx\right]dx$$

### Properties of definite integration

*(page 4)*

- $\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx$
- $\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx$
- $\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx$
- $\int_0^a f(x)\,dx=\int_0^a f(a-x)\,dx$
- $\int_0^{2a} f(x)\,dx=\int_0^a f(x)\,dx+\int_0^a f(2a-x)\,dx$
- $\int_0^{2a} f(x)=2\int_0^a f(x)\,dx$ if $f(2a-x)=f(x)$; $0$ if $f(2a-x)=-f(x)$
- $\int_{-a}^a f(x)=2\int_0^a f(x)\,dx$ if $f(-x)=f(x)$; $0$ if $f(-x)=-f(x)$

### Differentiability

$$\text{RHD}=\lim_{h\to0}\frac{f(x+h)-f(x)}{h},\qquad \text{LHD}=\lim_{h\to0}\frac{f(x-h)-f(x)}{-h}$$

### Limits

*(page 5)*

| | |
|---|---|
| $\lim_{x\to a}\frac{x^n-a^n}{x-a}=na^{n-1}$ | $\lim_{x\to0}\frac{e^x-1}{x}=1$ |
| $\lim_{x\to\infty}x^{1/x}=1$ | $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$ |
| $\lim_{n\to\infty}\left(1+\frac{a}{n}\right)^n=e^a$ | $\lim_{x\to0}x^x=1$ |
| $\lim_{n\to\infty}(1+an)^{1/n}=e^a$ | $\lim_{x\to0}\frac{a^x-1}{x}=\log_e a$ |
| $\lim_{n\to0}(1+an)^{1/n}=e^a$ | $\lim_{x\to\infty}\frac{\sin x}{x}=0$ |
| $\lim_{n\to0}(1+x)^{1/x}=e$ | $\lim_{x\to\infty}\frac{\cos x}{x}=0$ |
| $\lim_{x\to0}\frac{\sin x}{x}=1$ | $\lim_{x\to\infty}\frac{\sin(1/x)}{1/x}=1$ |
| $\lim_{x\to0}\frac{\tan x}{x}=1$ | |
| $\lim_{x\to0}\frac{\sin^{-1}x}{x}=1$ | $\lim_{x\to0}\frac{x}{\sin^{-1}x}=1$ |
| $\lim_{x\to0}\frac{\tan^{-1}x}{x}=1$ | $\lim_{x\to0}\frac{x}{\tan^{-1}x}=1$ |

Transcriber's note: $(1+an)^{1/n}\to e^a$ only as $n\to0$; as $n\to\infty$ it tends to 1. In the next line the limit variable should be $x\to0$.

## Probability

*(page 6)*

Mean and variance:

- $E(x)$ = expectation of $x$ (mean) $=\sum xP(x)=\int x\,f(x)\,dx$
- $V(x)=\sigma^2=E[(x-\mu)^2]=\sum(x-\mu)^2P(x)=\int(x-\mu)^2f(x)\,dx$
- $V(x)=E(x^2)-E(x)^2$
- $V(x)\ge0$
- S.D. $=\sigma=+\sqrt{V(x)}$
- $\operatorname{Cov}(x,y)=E(xy)-E(x)E(y)$. If $x$, $y$ are independent, $E(xy)=E(x)E(y)$, so $\operatorname{Cov}(x,y)=0$.

Properties:

- $E(k)=k$, $E(ax)=aE(x)$, $E(ax\pm by)=aE(x)\pm bE(y)$, $E(ax\pm b)=aE(x)\pm b$
- $V(k)=0$, $V(ax)=a^2V(x)$, $V(ax\pm b)=a^2V(x)$
- $V(ax\pm by)=a^2V(x)+b^2V(y)\pm\operatorname{cov}(x,y)$

Transcriber's note: the last term should be $\pm2ab\operatorname{Cov}(x,y)$.

*(page 7)*

- Binomial: $P(x)={}^nC_x\,p^xq^{n-x}$, mean $=np$, var $=npq$. Mean > variance.
- Poisson: $P(x)=\frac{e^{-\lambda}\lambda^x}{x!}$. Mean = variance.
- Normal: $f(x)=\frac{1}{\sqrt{2\pi\sigma^2}}e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2}$. Symmetric about $\mu$.
  - $[-\sigma,\sigma]=0.6827$, $[-2\sigma,2\sigma]=0.9545$, $[-3\sigma,3\sigma]=0.9973$
  - $\mu=np$ (when approximating a binomial).
- Standard normal: $\mu=0$, $\sigma=1$, $f(x)=\frac{1}{\sqrt{2\pi}}e^{-\frac12x^2}$, $Z=\frac{x-\mu}{\sigma}$.
- *(page 8)* Uniform: $f(x)=\frac{1}{b-a}$ for $a<x<b$, 0 otherwise. Mean $=\frac{a+b}{2}$, variance $=\frac{(b-a)^2}{12}$, $E(x^n)=\frac{b^{n+1}-a^{n+1}}{(n+1)(b-a)}$.
- Exponential: $f(x)=\lambda e^{-\lambda x}$. Mean $=\frac{1}{\lambda}$, var $=\frac{1}{\lambda^2}$.

## Computer networks

*(page 9)*

- Efficiency $\eta=\frac{N}{1+2a}$, $a=\frac{t_p}{t_t}$
- Throughput $=\eta\cdot B=\frac{L}{T_t+2T_p}$
- Pure ALOHA: max $\eta=0.184$, $\eta=G\,e^{-2G}$
- Slotted ALOHA: max $\eta=0.368$, $\eta=G\,e^{-G}$, where $G$ = number of frames generated in one transmission time
- CSMA/CD: $\eta=\frac{1}{1+6.44a}$

IP classes: A 0–127, B 128–191, C 192–223, D 224–239, E 240–255.

Valid private IP ranges: 192.168.0.0 – 192.168.255.255, 172.16.0.0 – 172.31.255.255, 10.0.0.0 – 10.255.255.255.

- Interdomain: RIP, OSPF. Intradomain: BGP.

  Transcriber's note: these two are swapped. RIP and OSPF are intradomain; BGP is interdomain.
- RIP: distance vector. OSPF: link state. BGP: path vector.

*(page 10)* IEEE 802.3 frame format: header size = 18, min frame size = 64, min data size = 46, max frame size = 1518, max data size = 1500.

## Discrete maths

- Pigeonhole: $\left\lfloor\frac{n-1}{m}\right\rfloor+1$
- Number of integers relatively prime to $n$: $\frac{n(p-1)(q-1)\cdots}{p\cdot q\cdots}$. If $n$ is prime, it is $(n-1)$.
- Groupoid: closed. Semigroup: closed + associative. Monoid: closed + associative + identity. Group: closed + associative + identity + inverse. Abelian: closed + associative + identity + inverse + commutative.
- Fermat's little theorem: if $p$ is prime and $a$ is not divisible by $p$, then $a^{p-1}\equiv1\pmod p$.
- $\sum\deg(v_i)=2\lvert E\rvert$
- If $G$ is isomorphic to $\overline{G}$: $\lvert E\rvert=\frac{n(n-1)}{4}$, $\lvert V\rvert=4k$ or $4k+1$.
- *(page 11)* Polyhedral graph: $\deg(v)\ge3$.
- Number of perfect matchings in $K_{n,n}$ $=n!$
- Number of perfect matchings in $K_{2n}$ $=\frac{(2n)!}{2^nn!}$
- Circuit rank of a graph $=\lvert E\rvert-\lvert V\rvert+1$
- Number of spanning trees in $K_n=n^{n-2}$, in $K_{m,n}=m^{n-1}n^{m-1}$
- Euler's formula: $\lvert V\rvert+\lvert R\rvert=\lvert E\rvert+2$; for $k$ components $\lvert V\rvert+\lvert R\rvert=\lvert E\rvert+(k+1)$
- Edge–vertex inequality: $\lvert E\rvert\le\frac{k}{k-2}(\lvert V\rvert-2)$, where the degree of each region is at least $k$. For simple connected planar graphs $k=3$, so $\lvert E\rvert\le3\lvert V\rvert-6$.

Recurrence relations:

- If $f(n)=b^n$ and $b$ is not a root of the characteristic equation: $a_n=A\cdot b^n$.
- If $b$ matches one root: $a_n=Anb^n$.
- If $b$ matches two roots: $a_n=An^2b^n$.
- If $f(n)$ is a polynomial in $n$: first degree $a_n=A_0+A_1n$; second degree $a_n=A_0+A_1n+A_2n^2$.

## Data structures

*(page 12)*

- For a $k$-ary tree, $i+l=ik+1$ .
- Rank of a node in a BST = number of nodes in its left subtree + 1.
- Converse preorder → reverse postorder; converse postorder → preorder; converse inorder → inorder.
- Min nodes in an AVL tree: $S(h)=S(h-1)+S(h-2)+1$, $S(0)=1$, $S(1)=2$.
- Rotations required to insert into an AVL tree $=O(1)$; for deletion $O(\log n)$.
- Number of distinct BFS and DFS traversals $=n!$
- Number of possible min/max heaps: $T(n)={}^{n-1}C_k\,T(k)\,T(n-k-1)$, where $k$ is the number of nodes in the left subtree.
- Number of binary trees with unlabelled nodes $=\frac{{}^{2n}C_n}{n+1}$; labelled nodes $=\frac{{}^{2n}C_n}{n+1}\times n!$
- Binary search trees $=\frac{{}^{2n}C_n}{n+1}$
- *(page 13)* Total number of stack permutations $=\frac{{}^{2n}C_n}{n+1}$
- Tower of Hanoi: $T(n)=2T(n-1)+1$, $O(2^n)$. Number of function calls $=2^n-1$.
  - After $n$ function calls, the first move occurs.
  - After $n+1$ function calls, the largest disk is placed.

## Computer organisation

### IEEE 754

- Single: S | E (8) | M (23), bias $=2^{8-1}-1=127$.
- Double: S | E (11) | M (52), bias $=2^{11-1}-1=1023$.

| S | E | M | Value |
|---|---|---|---|
| 0/1 | 00…0 | 00…00 | zero |
| 0/1 | 11…1 | 00…00 | ±∞ |
| 0/1 | 11…1 | $M\neq0$ | NaN |
| 0/1 | 00…0 | $M\neq0$ | denormalized |
| 0/1 | $E\neq$ 00…0 and $E\neq$ 11…1 | anything | implicitly normalized |

Normalized extremes (single precision):

| | S | E | M |
|---|---|---|---|
| Max +ve | 0 | 11111110 | 111…1 |
| Min −ve | 1 | 11111110 | 111…1 |
| Min +ve | 0 | 000…01 | 000…0 |
| Max −ve | 1 | 000…01 | 000…0 |

*(page 14)* Denormalized:

- Max (+ve): S = 0, E = 00…0, M = 11…1, value $=0.11\ldots1\times2^{-126}=(2^{23}-1)\times2^{-149}$.
- Min (+ve, $M\neq0$): S = 0, E = 00…0, M = 000…1, value $=0.00\ldots1\times2^{-126}=1\times2^{-149}=2^{-149}$.

### Cache hardware

Direct mapping:

- Number of MUXes = number of tag bits.
- Size of MUX = number of cache blocks × 1.
- Size of comparator = number of tag bits.
- Time to declare hit or miss = MUX delay + comparator delay.

$K$-way set associative:

- Number of MUXes $=K\times$ number of tag bits.
- Size of MUX = number of sets × 1.
- Size of comparator = number of tag bits; number of comparators $=K$.
- Size of MUX to say hit or miss: $K\times1$.
- Time to declare hit or miss: MUX + comparator + $K\times1$ MUX.

### Data hazards

- RAW: true data dependency.
- WAW: false, output dependency.
- WAR: anti-dependency, false.

## Digital logic

*(page 15)*

- Binary to Gray: $G_3=B_3$, $G_2=B_3\oplus B_2$, $G_1=B_2\oplus B_1$, $G_0=B_1\oplus B_0$.
- Gray to binary: $B_3=G_3$, $B_2=B_3\oplus G_2$, $B_1=B_2\oplus G_1$, $B_0=B_1\oplus G_0$.

| Gate | Commutative | Associative |
|---|---|---|
| AND | ✓ | ✓ |
| OR | ✓ | ✓ |
| NAND | ✓ | ✗ |
| NOR | ✓ | ✗ |
| EX-OR | ✓ | ✓ |
| EX-NOR | ✓ | ✗ |

Transcriber's note: EX-NOR is associative too ($A\odot B\odot C=A\oplus B\oplus C$ for three inputs, and the operation itself associates).

- EX-OR: $\Sigma(1,2,4,7)$ (3 variables). EX-NOR: $\Sigma(0,3)$ (2 variables).
- NAND → EX-OR = 4 gates, NAND → EX-NOR = 5 gates, NOR → EX-OR = 5 gates, NOR → EX-NOR = 4 gates.

Gates needed for $n$-input functions with 2-input gates:

| $f$ | NAND | NOR |
|---|---|---|
| $AB$ | $2n-2$ | $3n-3$ |
| $\overline{A}B$ | $(2n-2)+1$ | $(3n-3)-1$ |
| $A+B$ | $3n-3$ | $2n-2$ |
| $\overline{A}+B$ | $(3n-3)-1$ | $(2n-2)+1$ |

*(page 16)*

- $n$-bit parallel adder delay: $(n-1)t_\text{carry}+\max(t_\text{carry},t_\text{sum})$.
- Look-ahead carry adder: $n$ XOR + $n$ AND, then $\frac{n(n+1)}{2}$ AND and $n$ OR for the carries, then $n$ XOR for the sums.
  - For carry: $3n+\frac{n(n+1)}{2}$ gates; for sum: $4n+\frac{n(n+1)}{2}$.
  - Worst-case delay for carry: $\max(t_\text{XOR},t_\text{AND})+t_\text{AND}+t_\text{OR}$; for sum, add $t_\text{XOR}$.
- $2:1$ MUXes required: BUFFER 1, NOT 1, AND 1, OR 1, NAND 2, NOR 2, EX-OR 2, EX-NOR 2, half adder 3, half subtractor 2.
- Binary multiplier: number of AND gates $=m\times n$, number of adders $=m+n-2$.
- Booth: 10 → $A-M$, 01 → $A+M$.

*(page 17)*

- 1 FA = 2 HA + 1 OR; 1 HA = 1 XOR + 1 AND.
- For addition of $n$ bits: $n$ full adders, or $(n-1)$ FA + 1 HA, or $(2n-1)$ HA + $(n-1)$ OR, or $(2n-1)$ XOR + $(2n-1)$ AND + $(n-1)$ OR.
- Full subtractor ($A-B-C$): difference $=A\oplus B\oplus C$, borrow $=\overline{A}B+\overline{A}C+BC$.

| | Half adder | Full adder | Half subtractor | Full subtractor |
|---|---|---|---|---|
| Output 1 | sum $=A\oplus B$ | $A\oplus B\oplus C$ | difference $=A\oplus B$ | $A\oplus B\oplus C$ |
| Output 2 | carry $=AB$ | $AB+(A\oplus B)C$ | borrow $=\overline{A}B$ | $\overline{A}B+(A\oplus B)C$ |
| NAND gates | 5 | 9 | 5 | 9 |
| NOR gates | 5 | 9 | 5 | 9 |

Transcriber's note: the full subtractor borrow is $\overline{A}B+\overline{(A\oplus B)}C$, i.e. with XNOR in the second term.

Overflow:

1. Using carry bits: $C_{in}\oplus C_{out}=0$ means no overflow, $=1$ means overflow.
2. Using sign bits: overflow $=XY\overline{Z}+\overline{X}\,\overline{Y}Z$, where $Z$ is the sign of the result.

*(page 18)*

- 1's complement: if carry, add it; if no carry, take the 1's complement again and add a −ve sign.
- 2's complement: if carry, discard it; if no carry, take the 2's complement again and add a −ve sign.
- Ripple counters: +ve edge → down counter, −ve edge → up counter.
- Ring counter: mod $N$. Johnson counter: mod $2N$. Asynchronous counter: mod $2^N$.

## Disk addressing

$\langle c,h,s\rangle$ = cylinder, surface, sector number. $n_c$ = sectors per cylinder, $n_t$ = sectors per track.

- $c=\text{sector}/n_c$
- $h=(\text{sector}\bmod n_c)/n_t$
- $s=(\text{sector}\bmod n_c)\bmod n_t$
- Sector number $=c\cdot n_c+h\cdot n_t+s$

## Compiler: liveness

- $\text{Out}_s=\text{In}_e$
- $\text{In}_s=\text{Gen}_s\cup(\text{Out}_s-\text{Kill})$

## DBMS

*(page 19)*

- B+ tree internal and leaf nodes: min $\lceil n/2\rceil$ pointers, $\lceil n/2\rceil-1$ keys.

2PL: guarantees serializability (in lock-point order).

- Not allowed to request locks in the unlocking phase of a transaction.
- Can suffer from: deadlock ✓, starvation ✓, irrecoverable schedules ✓, cascading rollback ✓, lost update problem.

Strict 2PL: all exclusive locks of a transaction are held until commit/rollback.

- Strict recoverable.
- Deadlock and starvation possible.

Rigorous 2PL: all locks are held until commit/rollback.

Conservative 2PL: deadlock free.

- Not strict recoverable.
- Starvation can occur.

Schedules and dirty reads:

- Dirty read? No → recoverable, cascadeless.
- Dirty read? Yes:
  - $T_j$ commits before $T_i$ → non-recoverable (cascading rollback).
  - $T_j$ commits after $T_i$ → recoverable, cascading rollback.
- Strict schedule: read/write allowed only after commit/rollback.
- Strict ⊂ cascadeless ⊂ recoverable.

*(page 20)* Serializability check — draw the precedence graph:

- No cycle: conflict serializable ✓, view serializable ✓.
- Cycle: not conflict serializable.
  - No blind write: not CS, not VS.
  - Blind write: apply the view rules. Yes → VS ✓ (CS ✗). No → VS ✗, CS ✗.

The notebook ends here.
