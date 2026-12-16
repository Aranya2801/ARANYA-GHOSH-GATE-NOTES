---
title: Time, Work, Speed & Distance
tags: important, formula
time: 2 hrs
papers: CS, DA
summary: Work rates, pipes and cisterns, relative speed, trains and boats, average speed, and clock angles.
---

# Time, Work, Speed & Distance

## Work

Think in **rates**. If A finishes a job in $a$ days, A does $1/a$ of it per day. Rates add when people work together.

$$
\text{time together} = \frac{1}{\frac1a + \frac1b} = \frac{ab}{a + b}
$$

Example: A takes 12 days, B takes 18. Together: $\dfrac{12 \times 18}{30} = 7.2$ days.

**LCM trick:** set total work = LCM of the times. With 12 and 18, work = 36 units; A does 3/day, B does 2/day; together 5/day → 7.2 days.

**Man-days:** $M_1 D_1 H_1 / W_1 = M_2 D_2 H_2 / W_2$ (men × days × hours per unit of work).

**Pipes:** a filling pipe has a positive rate, an emptying pipe a negative one. Inlet fills in 6 h, outlet empties in 9 h: net rate $\frac16 - \frac19 = \frac1{18}$, so 18 h.

## Speed, distance, time

$$
d = s \times t, \qquad 1\ \text{km/h} = \frac{5}{18}\ \text{m/s}
$$

**Average speed** for equal distances at $s_1$ and $s_2$ is the harmonic mean, not the arithmetic mean:

$$
\frac{2 s_1 s_2}{s_1 + s_2}
$$

Going at 40 km/h and returning at 60 km/h averages 48 km/h.

### Relative speed

- Same direction: $|s_1 - s_2|$. Opposite directions: $s_1 + s_2$.
- A train of length $L$ passes a pole in $L/s$, and a platform of length $P$ in $(L + P)/s$.
- Two trains crossing each other: distance $L_1 + L_2$ at the relative speed.

### Boats and streams

Boat speed $b$ in still water, stream speed $w$: downstream $b + w$, upstream $b - w$. So $b = \dfrac{\text{down} + \text{up}}{2}$ and $w = \dfrac{\text{down} - \text{up}}{2}$.

## Clocks

The minute hand moves 6° per minute and the hour hand 0.5° per minute. At $h$ hours $m$ minutes, the angle between them is

$$
\left|30h - 5.5m\right|
$$

(take $360°$ minus that if it's over 180°). At 3:40: $|90 - 220| = 130°$.

The hands overlap every $\dfrac{720}{11} \approx 65.45$ minutes, which is 22 times a day.

## Quick check

1. A can do a job in 10 days and B in 15. They work together for 3 days, then A leaves. How many more days does B need?
2. A 150 m train at 54 km/h passes a 300 m platform. Time?
3. Angle between the hands at 9:15?

<details>
<summary>Answers</summary>

1. Work = 30 units, A 3/day, B 2/day. In 3 days: 15 units. B does the other 15 at 2/day: 7.5 days.
2. 54 km/h = 15 m/s. $450 / 15 = 30$ s.
3. $|270 - 82.5| = 187.5°$, so the smaller angle is $172.5°$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question on this topic with discussed solutions: [quantitative-aptitude](https://gateoverflow.in/tag/quantitative-aptitude). Tag pages also hold some test-series questions; the ones from real papers carry a year tag such as `gatecse-2023`. For the rest of the subject, see its [General Aptitude page](https://gateoverflow.in/general-aptitude).
