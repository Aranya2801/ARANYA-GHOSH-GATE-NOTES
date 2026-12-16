# Practice — Digital Logic

## Q1 · NAT · 1 mark · Boolean Algebra & K-Maps
How many prime implicants does $f(A, B, C) = \sum m(0, 1, 2, 5, 6, 7)$ have?

**Answer:** 6

**Solution:** The maximal groups are $\bar A \bar B$ (0, 1), $\bar A \bar C$ (0, 2), $\bar B C$ (1, 5), $B \bar C$ (2, 6), $AC$ (5, 7) and $AB$ (6, 7). Each pair can't be enlarged, so there are 6 prime implicants. None is essential.

## Q2 · MCQ · 1 mark · Boolean Algebra & K-Maps
Which expression equals $AB + \bar A C + BC$?

- (A) $AB + BC$
- (B) $AB + \bar A C$
- (C) $\bar A C + BC$
- (D) $A + C$

**Answer:** B

**Solution:** By the consensus theorem, $BC$ is the consensus of $AB$ and $\bar A C$ and is redundant.

## Q3 · NAT · 2 marks · Boolean Algebra & K-Maps
How many Boolean functions of 3 variables are self-dual?

**Answer:** 16

**Solution:** A self-dual function satisfies $f(\bar x) = \overline{f(x)}$, so the 8 rows pair up into 4 complementary pairs and only one row in each pair is free. $2^4 = 16$.

## Q4 · NAT · 1 mark · Combinational Circuits
What is the minimum number of 4-to-1 multiplexers needed to build a 64-to-1 multiplexer?

**Answer:** 21

**Solution:** Level 1: $64 / 4 = 16$ MUXes. Level 2: $16 / 4 = 4$. Level 3: 1. Total $16 + 4 + 1 = 21$.

## Q5 · NAT · 2 marks · Sequential Circuits
Three D flip-flops are connected with $D_2 = Q_1$, $D_1 = Q_0$ and $D_0 = \overline{Q_2}$, starting at $Q_2 Q_1 Q_0 = 000$. How many distinct states does the circuit go through before repeating?

**Answer:** 6

**Solution:** 000 → 001 → 011 → 111 → 110 → 100 → 000. It's a 3-bit Johnson counter, so $2 \times 3 = 6$ states.

## Q6 · MCQ · 1 mark · Sequential Circuits
For a JK flip-flop, which input combination makes it toggle on the clock edge?

- (A) J = 0, K = 0
- (B) J = 0, K = 1
- (C) J = 1, K = 0
- (D) J = 1, K = 1

**Answer:** D

**Solution:** $Q_{next} = J \bar Q + \bar K Q$. With J = K = 1 this is $\bar Q$.

## Q7 · NAT · 2 marks · Sequential Circuits
A 6-bit ripple counter uses flip-flops with a propagation delay of 25 ns each. What is the maximum clock frequency in MHz, rounded to two decimal places?

**Answer:** 6.66 to 6.67

**Solution:** The output settles after $6 \times 25 = 150$ ns. $f_{max} = 1 / 150\ \text{ns} \approx 6.67$ MHz.
