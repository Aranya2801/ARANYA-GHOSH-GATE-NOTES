# Practice — Artificial Intelligence

## Q1 · MCQ · 1 mark · Search — Uninformed, Informed, Adversarial
Which uninformed search strategy is complete, optimal for unit step costs, and uses only $O(bd)$ memory?

- (A) Breadth-first search
- (B) Depth-first search
- (C) Iterative deepening search
- (D) Uniform-cost search

**Answer:** C

**Solution:** IDS combines BFS's completeness and optimality (for equal costs) with DFS's linear memory.

## Q2 · MSQ · 2 marks · Search — Uninformed, Informed, Adversarial
$h_1$ and $h_2$ are admissible heuristics for the same problem. Which of the following are guaranteed to be admissible?

- (A) $\max(h_1, h_2)$
- (B) $h_1 + h_2$
- (C) $\min(h_1, h_2)$
- (D) $(h_1 + h_2)/2$

**Answer:** A, C, D

**Solution:** Each of (A), (C), (D) is at most $\max(h_1, h_2) \le h^*$. The sum can be up to $2h^*$.

## Q3 · NAT · 2 marks · Search — Uninformed, Informed, Adversarial
A MAX root has three MIN children with leaf values (left to right) [3, 12, 8], [2, 4, 6], [14, 5, 2]. With alpha–beta pruning and left-to-right evaluation, how many leaves are **not** evaluated?

**Answer:** 2

**Solution:** First MIN child returns 3, so $\alpha = 3$ at the root. In the second child the first leaf is 2 ≤ 3, so 4 and 6 are pruned. The third child must see 14, 5, then 2. Two leaves pruned.

## Q4 · NAT · 1 mark · Reasoning Under Uncertainty — Bayesian Networks
All variables are boolean. The network has edges A → C, B → C, C → D, C → E. How many independent parameters are needed for its CPTs?

**Answer:** 10

**Solution:** A: 1, B: 1, C (two parents): 4, D: 2, E: 2. Total 10 (vs $2^5 - 1 = 31$ for the full joint).

## Q5 · MCQ · 2 marks · Reasoning Under Uncertainty — Bayesian Networks
In the network $X \to Z \leftarrow Y$, with $Z \to W$, which statement is true?

- (A) $X \perp Y$ and $X \perp Y \mid W$
- (B) $X \perp Y$ but not necessarily $X \perp Y \mid W$
- (C) $X \not\perp Y$ but $X \perp Y \mid Z$
- (D) $X \perp Y \mid Z$ always

**Answer:** B

**Solution:** $Z$ is a collider: with nothing observed the path is blocked, so $X \perp Y$. Observing $Z$ **or any descendant** (like $W$) unblocks it.

## Q6 · NAT · 2 marks · Reasoning Under Uncertainty — Bayesian Networks
Rain (R) and Sprinkler (S) are independent with $P(R) = 0.2$ and $P(S) = 0.1$. Wet grass W has $P(W \mid R, S) = 0.99$, $P(W \mid R, \neg S) = 0.9$, $P(W \mid \neg R, S) = 0.8$, $P(W \mid \neg R, \neg S) = 0$. Find $P(R \mid W)$, rounded to 2 decimals.

**Answer:** 0.74

**Solution:** $P(R, W) = 0.2(0.1 \cdot 0.99 + 0.9 \cdot 0.9) = 0.1818$. $P(\neg R, W) = 0.8(0.1 \cdot 0.8) = 0.064$. Ratio $0.1818 / 0.2458 \approx 0.740$.

## Q7 · MCQ · 1 mark · Logic — Propositional & Predicate
Which sentence is valid?

- (A) $(p \to q) \to (q \to p)$
- (B) $(p \land (p \to q)) \to q$
- (C) $(p \lor q) \to p$
- (D) $p \to (p \land q)$

**Answer:** B

**Solution:** (B) is modus ponens. (A) fails at $p$ = F, $q$ = T; (C) at $p$ = F, $q$ = T; (D) at $p$ = T, $q$ = F.
