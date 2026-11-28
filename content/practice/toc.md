# Practice — Theory of Computation

## Q1 · NAT · 1 mark · Regular Languages & Finite Automata
What is the number of states in the minimal **complete** DFA over $\{0, 1\}$ that accepts binary strings (read MSB first) whose value is divisible by 3?

**Answer:** 3

**Solution:** States track the value mod 3; on bit $b$, state $r$ moves to $(2r + b) \bmod 3$. All three remainders are distinguishable and every transition is defined, so no dead state is needed.

## Q2 · MSQ · 2 marks · Regular Languages & Finite Automata
Which of these languages are regular?

- (A) $\{a^n b^n : n \ge 0\}$
- (B) $\{a^m b^n : m, n \ge 0\}$
- (C) $\{w \in \{a, b\}^* : n_a(w) \bmod 3 = n_b(w) \bmod 3\}$
- (D) $\{a^{n^2} : n \ge 0\}$

**Answer:** B, C

**Solution:** (B) is $a^*b^*$. (C) only needs $(n_a - n_b) \bmod 3$, which a 3-state DFA tracks. (A) and (D) need unbounded counting — pumping lemma.

## Q3 · MCQ · 2 marks · Context-Free Languages & PDAs
Which language is context-free but **not** deterministic context-free?

- (A) $\{a^n b^n\}$
- (B) $\{w c w^R : w \in \{a,b\}^*\}$
- (C) $\{w w^R : w \in \{a,b\}^*\}$
- (D) $\{a^n b^n c^n\}$

**Answer:** C

**Solution:** Without a centre marker, a PDA must guess the middle — that requires non-determinism. (A) and (B) are DCFLs; (D) isn't context-free at all.

## Q4 · MCQ · 1 mark · Context-Free Languages & PDAs
Context-free languages are closed under

- (A) intersection
- (B) complement
- (C) union
- (D) set difference

**Answer:** C

**Solution:** CFLs are closed under union, concatenation and star, but not intersection: $\{a^n b^n c^m\} \cap \{a^m b^n c^n\} = \{a^n b^n c^n\}$. Not closure under intersection implies not under complement (De Morgan) or difference.

## Q5 · MCQ · 2 marks · Turing Machines & Decidability
$L$ is recursively enumerable but not recursive. Then $\bar L$ is

- (A) recursive
- (B) recursively enumerable but not recursive
- (C) not recursively enumerable
- (D) context-free

**Answer:** C

**Solution:** If both $L$ and $\bar L$ were RE, $L$ would be recursive. So $\bar L$ isn't RE.

## Q6 · MCQ · 1 mark · Turing Machines & Decidability
Which problem is decidable?

- (A) Whether a TM accepts the empty string
- (B) Whether a CFG is ambiguous
- (C) Whether a CFG generates the empty language
- (D) Whether two CFGs generate the same language

**Answer:** C

**Solution:** Emptiness of a CFG is checked by marking generating variables. (A) is undecidable by Rice's theorem; (B) and (D) are classic undecidable CFG problems.
