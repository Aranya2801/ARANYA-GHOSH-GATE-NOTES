---
title: Calculus short notes (handwritten, digital copy)
subject: Calculus and optimization
papers: [CS, DA]
author: Anjali Chauhan (GATE CS AIR 13), shared with permission
pages: 15
transcribed: 2026-12-16
---

# Calculus short notes

> Handwritten by **Anjali Chauhan** (GATE CS AIR 13) and shared here with her permission. Her free resources: [YouTube](https://www.youtube.com/@anjc24) · [LinkedIn](https://www.linkedin.com/in/anjali-chauhan24/) · [GATE CSE free resources sheet](https://docs.google.com/spreadsheets/d/1As59CVH3AVzfKhK0t_Aw3rmF6RY9i2E-e0q2r349LwA/edit). Typed up by Aranya Ghosh.

Typed copy of Anjali's 15-page handwritten calculus notebook. The scanned pages are in [`pages/`](pages/), one image per page, so anything here can be checked against the original. There is also a typeset [PDF](calculus-short-notes.pdf) and a [Word copy](calculus-short-notes.docx) of this page.

Transcription rules: the maths is copied as written, spelling is fixed, and layout is tidied into lists and tables. Where the notebook has a slip, the line is kept as written and a short "Transcriber's note" follows it. Nothing was added that isn't on the page.

## Limits

*(page 1)*

### L'Hôpital's rule

Used when the limit is of the form $\frac{0}{0}$ or $\frac{\infty}{\infty}$.

1. Differentiate the numerator and differentiate the denominator.
2. Direct substitution:
   - finite answer: done;
   - again $\frac{0}{0}$ or $\frac{\infty}{\infty}$: repeat step 1.

$$\lim_{x\to a}\frac{x^n-a^n}{x-a}=n\,a^{n-1}$$

### Forms

- $\frac{\infty}{\infty}$ form: indeterminate form.
  1. $\frac{\infty}{k}=\infty$
  2. $\frac{k}{\infty}=0$
  3. $\frac{N}{D}=\frac{\infty}{\infty}=[\infty \text{ or } 0]$, undefined.
- $(\infty+\infty)$ form: not a number, but the idea of a "never ending thing".
- $(\infty-\infty)$ form: undefined / indeterminate form $[-\infty \text{ or } \infty]$.
- $\infty^0$ form: indeterminate form.
  1. $\infty^k=\infty$
  2. $(k)^0=1$
  
  So it is undefined.

*(page 2)*

$$\lim_{x\to\infty}x^{1/x}=1$$

- $0^0$ form: indeterminate.
- $(0\times\infty)$ form: indeterminate.
- $1^\infty$ form: indeterminate.

$$\lim_{n\to\infty}\left(1+\frac{a}{n}\right)^n=e^a \qquad \lim_{n\to\infty}\left(1+an\right)^{1/n}=e^a$$

Transcriber's note: the second limit is $e^a$ when $n\to 0$, not $n\to\infty$ (for $n\to\infty$ it tends to 1).

### Standard limits

| | |
|---|---|
| $\lim_{x\to0}\frac{\sin x}{x}=1$ | $\lim_{x\to0}(1+x)^{1/x}=e$ |
| $\lim_{x\to\infty}\frac{\sin x}{x}=0$ | $\lim_{x\to0}(1+ax)^{1/x}=e^a$ |
| $\lim_{x\to0}\frac{\tan x}{x}=1$ | $\lim_{x\to\infty}\left(1+\frac{1}{x}\right)^x=e$ |
| $\lim_{x\to0}\frac{e^x-1}{x}=1$ | $\lim_{x\to\infty}\left(1+\frac{a}{x}\right)^x=e^a$ |
| $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$ | $\lim_{x\to\infty}x^{1/x}=1$ |
| $\lim_{x\to a}\frac{x^n-a^n}{x-a}=n\,a^{n-1}$ | $\lim_{x\to0}x^x=1$ |

### Properties of limits

*(page 3)*

1. $\lim_{x\to a}[c\,f(x)]=c\lim_{x\to a}f(x)$
2. $\lim_{x\to a}[f(x)\pm g(x)]=\lim_{x\to a}f(x)\pm\lim_{x\to a}g(x)$
3. $\lim_{x\to a}[f(x)\,g(x)]=\lim_{x\to a}f(x)\cdot\lim_{x\to a}g(x)$
4. $\lim_{x\to a}\left[\frac{f(x)}{g(x)}\right]=\frac{\lim_{x\to a}f(x)}{\lim_{x\to a}g(x)}$, provided $\lim_{x\to a}g(x)\neq0$
5. $\lim_{x\to a}[f(x)]^n=\left[\lim_{x\to a}f(x)\right]^n$
6. $\lim_{x\to a}\sqrt[n]{f(x)}=\sqrt[n]{\lim_{x\to a}f(x)}$

## Derivatives

*(pages 3 and 4)*

| | |
|---|---|
| $\frac{d}{dx}(x^n)=nx^{n-1}$ | $\frac{d}{dx}(a^x)=a^x\ln a$ |
| $\frac{d}{dx}(e^x)=e^x$ | $\frac{d}{dx}(\log_a x)=\frac{1}{x\ln a}$ |
| $\frac{d}{dx}(\ln x)=\frac{1}{x}$ | $\frac{d}{dx}(\sin x)=\cos x$ |
| $\frac{d}{dx}(\cos x)=-\sin x$ | $\frac{d}{dx}(\tan x)=\sec^2x$ |
| $\frac{d}{dx}(\cot x)=-\operatorname{cosec}^2x$ | $\frac{d}{dx}(\sec x)=\sec x\tan x$ |
| $\frac{d}{dx}(\cos^{-1}x)=\frac{-1}{\sqrt{1-x^2}}$ | $\frac{d}{dx}(\sin^{-1}x)=\frac{1}{\sqrt{1-x^2}}$ |
| $\frac{d}{dx}(\operatorname{cosec}x)=-\operatorname{cosec}x\cot x$ | $\frac{d}{dx}(\tan^{-1}x)=\frac{1}{1+x^2}$ |
| $\frac{d}{dx}(\sec^{-1}x)=\frac{1}{x\sqrt{x^2-1}}$ | $\frac{d}{dx}(\operatorname{cosec}^{-1}x)=\frac{-1}{x\sqrt{x^2-1}}$ |
| $\frac{d}{dx}(\cot^{-1}x)=\frac{-1}{1+x^2}$ | $\frac{d}{dx}(\sinh x)=\cosh x$ |
| $\frac{d}{dx}(\cosh x)=\sinh x$ | |

- Product rule: $\frac{d}{dx}[f(x)g(x)]=f(x)g'(x)+g(x)f'(x)$
- Quotient rule: $\frac{d}{dx}\left[\frac{f(x)}{g(x)}\right]=\frac{f'(x)g(x)-f(x)g'(x)}{(g(x))^2}$
- Chain rule: $\frac{d}{dx}[f(g(x))]=f'(g(x))\cdot g'(x)$

## Continuity

LHL = RHL = $f(a)$ ⇒ continuous at $x=a$.

## Differentiability

*(page 5)*

$$\text{RHD}=\lim_{h\to0}\frac{f(x+h)-f(x)}{h} \qquad \text{LHD}=\lim_{h\to0}\frac{f(x-h)-f(x)}{-h}$$

For $f(x)$ to be differentiable at $x$: LHD = RHD.

Note:
1. If $f(x)$ is continuous, it may or may not be differentiable.
2. If $f(x)$ is differentiable, it is always continuous.

## Rolle's theorem

If a function $f$ is
1. continuous on $[a,b]$,
2. differentiable on $(a,b)$,
3. $f(a)=f(b)$,

then there is at least one point $c$ in $(a,b)$ such that $f'(c)=0$.

## Lagrange's mean value theorem

If a function $f$ is
1. continuous in $[a,b]$,
2. differentiable in $(a,b)$,
3. $f(a)\neq f(b)$,

then for some $c\in(a,b)$,

$$f'(c)=\frac{f(a)-f(b)}{a-b}$$

Transcriber's note: condition 3 isn't needed for the theorem. If $f(a)=f(b)$ it simply becomes Rolle's theorem.

## Increasing and decreasing functions

*(page 6)*

- Strictly / monotonically increasing: $f(x_2)>f(x_1)$ for $x_2>x_1$.
- Strictly / monotonically decreasing: $f(x_2)<f(x_1)$ for $x_2>x_1$.

| | |
|---|---|
| $f'(x)>0$ for each $x$ | strictly increasing |
| $f'(x)=0$ for each $x$ | constant |
| $f'(x)<0$ for each $x$ | strictly decreasing |

## Maxima and minima

1. Turning point, stationary point or critical point: $f'(x)=0$ or undefined.
2. Second derivative test at $x=a$:
   - $f''(a)>0$: $f'$ goes from $-$ to $+$, minimum;
   - $f''(a)<0$: $f'$ goes from $+$ to $-$, maximum;
   - $f''(a)=0$: written as "neither minima nor maxima".

Transcriber's note: $f''(a)=0$ means the second derivative test can't decide. The point may still be a maximum or minimum (for example $x^4$ at 0).

## Definite integrals

*(pages 6 and 7)*

1. $\int_a^b f(x)\,dx=[F(x)]_a^b=F(b)-F(a)$
2. $\int_a^b f(x)\,dx=\int_a^b f(t)\,dt$
3. $\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx$
4. $\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx$, where $a<c<b$
5. $\int_0^a f(x)\,dx=\int_0^a f(a-x)\,dx$ (starred in the notebook)
6. $\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx$
7. $\int_{-a}^a f(x)\,dx=\begin{cases}2\int_0^a f(x)\,dx & \text{if } f(-x)=f(x)\text{ (even function)}\\ 0 & \text{if } f(-x)=-f(x)\text{ (odd function)}\end{cases}$
8. $\int_0^{2a} f(x)\,dx=\begin{cases}2\int_0^a f(x)\,dx & \text{if } f(2a-x)=f(x)\\ 0 & \text{if } f(2a-x)=-f(x)\end{cases}$

## Indefinite integrals

*(pages 8 to 10)*

### Fundamental integration formulas

$$\frac{d}{dx}\{\phi(x)\}=f(x)\iff\int f(x)\,dx=\phi(x)+C$$

| Derivative | Integral |
|---|---|
| $\frac{d}{dx}\left[\frac{x^{n+1}}{n+1}\right]=x^n,\ n\neq-1$ | $\int x^n\,dx=\frac{x^{n+1}}{n+1}+C,\ n\neq-1$ |
| $\frac{d}{dx}(\log_e x)=\frac{1}{x}$ | $\int\frac{1}{x}\,dx=\log_e\lvert x\rvert+C$ |
| $\frac{d}{dx}(e^x)=e^x$ | $\int e^x\,dx=e^x+C$ |
| $\frac{d}{dx}\left[\frac{a^x}{\log_e a}\right]=a^x,\ a>0, a\neq1$ | $\int a^x\,dx=\frac{a^x}{\log_e a}+C$ |
| $\frac{d}{dx}(-\cos x)=\sin x$ | $\int\sin x\,dx=-\cos x+C$ |
| $\frac{d}{dx}(\sin x)=\cos x$ | $\int\cos x\,dx=\sin x+C$ |
| $\frac{d}{dx}(\tan x)=\sec^2x$ | $\int\sec^2x\,dx=\tan x+C$ |
| $\frac{d}{dx}(-\cot x)=\operatorname{cosec}^2x$ | $\int\operatorname{cosec}^2x\,dx=-\cot x+C$ |
| $\frac{d}{dx}(\sec x)=\sec x\tan x$ | $\int\sec x\tan x\,dx=\sec x+C$ |
| $\frac{d}{dx}(-\operatorname{cosec}x)=\operatorname{cosec}x\cot x$ | $\int\operatorname{cosec}x\cot x\,dx=-\operatorname{cosec}x+C$ |
| $\frac{d}{dx}(\log\sin x)=\cot x$ | $\int\cot x\,dx=\log\lvert\sin x\rvert+C$ |
| $\frac{d}{dx}(-\log\cos x)=\tan x$ | $\int\tan x\,dx=-\log\lvert\cos x\rvert+C$ |
| $\frac{d}{dx}\{\log(\sec x+\tan x)\}=\sec x$ | $\int\sec x\,dx=\log\lvert\sec x+\tan x\rvert+C$ |
| $\frac{d}{dx}\{\log(\operatorname{cosec}x-\cot x)\}=\operatorname{cosec}x$ | $\int\operatorname{cosec}x\,dx=\log\lvert\operatorname{cosec}x-\cot x\rvert+C$ |
| $\frac{d}{dx}\left(\sin^{-1}\frac{x}{a}\right)=\frac{1}{\sqrt{a^2-x^2}}$ | $\int\frac{1}{\sqrt{a^2-x^2}}\,dx=\sin^{-1}\frac{x}{a}+C$ |
| $\frac{d}{dx}\left(\cos^{-1}\frac{x}{a}\right)=\frac{-1}{\sqrt{a^2-x^2}}$ | $\int\frac{-1}{\sqrt{a^2-x^2}}\,dx=\cos^{-1}\frac{x}{a}+C$ |
| $\frac{d}{dx}\left(\frac{1}{a}\tan^{-1}\frac{x}{a}\right)=\frac{1}{a^2+x^2}$ | $\int\frac{1}{a^2+x^2}\,dx=\frac{1}{a}\tan^{-1}\frac{x}{a}+C$ |
| $\frac{d}{dx}\left(\frac{1}{a}\cot^{-1}\frac{x}{a}\right)=\frac{-1}{a^2+x^2}$ | $\int\frac{-1}{a^2+x^2}\,dx=\frac{1}{a}\cot^{-1}\frac{x}{a}+C$ |
| $\frac{d}{dx}\left(\frac{1}{a}\sec^{-1}\frac{x}{a}\right)=\frac{1}{x\sqrt{x^2-a^2}}$ | $\int\frac{1}{x\sqrt{x^2-a^2}}\,dx=\frac{1}{a}\sec^{-1}\frac{x}{a}+C$ |
| $\frac{d}{dx}\left(\frac{1}{a}\operatorname{cosec}^{-1}\frac{x}{a}\right)=\frac{-1}{x\sqrt{x^2-a^2}}$ | $\int\frac{-1}{x\sqrt{x^2-a^2}}\,dx=\frac{1}{a}\operatorname{cosec}^{-1}\frac{x}{a}+C$ |

### Properties of integration

1. $\frac{d}{dx}\left[\int f(x)\,dx\right]=f(x)$
2. $\int\left[\frac{d}{dx}f(x)\right]dx=f(x)+C$
3. $\int a\,f(x)\,dx=a\int f(x)\,dx$
4. $\int[f(x)\pm g(x)]\,dx=\int f(x)\,dx\pm\int g(x)\,dx$
5. $\int[a f(x)\pm b g(x)]\,dx=a\int f(x)\,dx\pm b\int g(x)\,dx$

### Integrals of the form $\int f(ax+b)\,dx$

Put $ax+b=t$, so $a\,dx=dt$ and $dx=\frac{dt}{a}$.

Transcriber's note: the notebook writes the middle step as $a\frac{dx}{dt}+0=t$. The right side should be 1.

$$I=\int f(t)\frac{dt}{a}=\frac{1}{a}\int f(t)\,dt \quad\Rightarrow\quad \int f(ax+b)\,dx=\frac{1}{a}\phi(ax+b)$$

### Integrals of the form $\frac{P(x)}{(ax+b)^n}$

*(page 11)* Here $n\in\mathbb{N}$ and $P(x)$ is a polynomial of degree $m$.

1. If $m\ge n$, do the actual division.
2. If $m<n$, express $P(x)$ in terms of $ax+b$.

Consider $\int\frac{ax+b}{(cx+d)^n}\,dx$. Let $ax+b=\lambda(cx+d)+\mu$.

- Equating coefficients of $x$: $\lambda=\frac{a}{c}$
- Equating constant terms: $\mu=b-\lambda d$

$$I=\int\frac{\lambda(cx+d)+\mu}{(cx+d)^n}\,dx=\lambda\int\frac{dx}{(cx+d)^{n-1}}+\mu\int\frac{dx}{(cx+d)^n}$$

### Integrals of the form $\int(ax+b)\sqrt{cx+d}\,dx$ or $\int\frac{ax+b}{\sqrt{cx+d}}\,dx$

*(page 12)* Put $ax+b=\lambda(cx+d)+\mu$.

### Integrals of the form $\int\sin^m x\,dx$ or $\int\cos^m x\,dx$

Use:
1. $\sin^2x=\frac{1-\cos2x}{2}$
2. $\cos^2x=\frac{1+\cos2x}{2}$
3. $\sin3x=3\sin x-4\sin^3x$
4. $\cos3x=4\cos^3x-3\cos x$

### Integrals of the form $\int\sin mx\cos nx\,dx$, $\int\sin mx\sin nx\,dx$, $\int\cos mx\cos nx\,dx$

Use:
1. $2\sin x\cos y=\sin(x+y)+\sin(x-y)$
2. $2\cos x\sin y=\sin(x+y)-\sin(x-y)$
3. $2\cos x\cos y=\cos(x+y)+\cos(x-y)$
4. $2\sin x\sin y=\cos(x-y)-\cos(x+y)$

### Integrals of the form $\int\frac{f'(x)}{f(x)}\,dx$

Put $f(x)=t$, so $f'(x)\,dx=dt$:

$$I=\int\frac{1}{t}\,dt=\log\lvert t\rvert+C$$

### Some standard results

*(page 13)*

1. $\int\tan x\,dx=-\log\lvert\cos x\rvert+C=\log\lvert\sec x\rvert+C$
2. $\int\cot x\,dx=\log\lvert\sin x\rvert+C$
3. $\int\sec x\,dx=\log\lvert\sec x+\tan x\rvert+C$
4. $\int\operatorname{cosec}x\,dx=\log\lvert\operatorname{cosec}x-\cot x\rvert+C$
5. $\int\operatorname{cosec}x\,dx=\log\left\lvert\tan\frac{x}{2}\right\rvert+C$
6. $\int\sec x\,dx=\log\left\lvert\tan\left(\frac{\pi}{4}+\frac{x}{2}\right)\right\rvert+C$

### Integrals of the form $\int(ax+b)^n P(x)\,dx$ and $\int\frac{P(x)}{(ax+b)^n}\,dx$

$P(x)$ is a polynomial. Substitute $ax+b=t$, so $dx=\frac{1}{a}dt$. Also put $x=\frac{t-b}{a}$.

### Integrals of the form $\int\tan^m x\sec^{2n}x\,dx$ and $\int\cot^m x\operatorname{cosec}^{2n}x\,dx$

- For $\tan^m x\sec^{2n}x$: put $\tan x=t$.
- For $\cot^m x\operatorname{cosec}^{2n}x$: put $\cot x=t$.

### Integrals of the form $\int\tan^{2m+1}x\sec^{2n+1}x\,dx$ and $\int\cot^{2m+1}x\operatorname{cosec}^{2n+1}x\,dx$

*(page 14)*

$$\int\tan^{2m+1}x\sec^{2m+1}x\,dx=\int\tan^{2m}x\sec^{2m}x\,\sec x\tan x\,dx=\int(\sec^2x-1)^m\sec^{2m}x\,\sec x\tan x\,dx$$

Put $\sec x=t$, so $\sec x\tan x\,dx=dt$:

$$I=\int t^m\,t^{2m}\,dt$$

Transcriber's note: with $\sec x=t$ the integrand is $(t^2-1)^m\,t^{2m}$, not $t^m t^{2m}$. The worked example also uses $2m+1$ for both powers, while the heading has $2n+1$ on $\sec$.

### Integrals of the type $\int\sin^m x\cos^n x\,dx$

1. If the power of $\sin x$ is odd, put $\cos x=t$.
2. If the power of $\cos x$ is odd, put $\sin x=t$.
3. If both powers are odd, put either $\sin x=t$ or $\cos x=t$.
4. If both powers are even, convert to multiples of $x$ using trigonometric identities.
5. If $m+n$ is a negative integer, divide numerator and denominator by $\cos^k x$, where $k=-(m+n)$.

## Trigonometric substitutions

*(page 15)*

| Expression | Substitution |
|---|---|
| $a^2+x^2$ | $x=a\tan\theta$ or $a\cot\theta$ |
| $a^2-x^2$ | $x=a\sin\theta$ or $a\cos\theta$ |
| $x^2-a^2$ | $x=a\sec\theta$ or $a\operatorname{cosec}\theta$ |
| $\sqrt{\frac{a-x}{a+x}}$ or $\sqrt{\frac{a+x}{a-x}}$ | $x=a\cos2\theta$ |
| $\sqrt{\frac{x-\alpha}{\beta-x}}$ or $\sqrt{(x-\alpha)(x-\beta)}$ | $x=\alpha\cos^2\theta+\beta\sin^2\theta$ |

## Some special integrals

1. $\int\frac{1}{x^2+a^2}\,dx=\frac{1}{a}\tan^{-1}\frac{x}{a}+C$
2. $\int\frac{1}{x^2-a^2}\,dx=\frac{1}{2a}\log\left\lvert\frac{x-a}{x+a}\right\rvert+C$
3. $\int\frac{1}{a^2-x^2}\,dx=\frac{1}{2a}\log\left\lvert\frac{a+x}{a-x}\right\rvert+C$
4. $\int\frac{1}{\sqrt{a^2-x^2}}\,dx=\sin^{-1}\frac{x}{a}+C$
5. $\int\frac{1}{\sqrt{x^2+a^2}}\,dx=\log\left\lvert x+\sqrt{a^2+x^2}\right\rvert+C$

The notebook ends here, at the bottom of page 15.
