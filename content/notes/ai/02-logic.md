---
title: Logic — Propositional & Predicate
tags: conceptual, pyq
time: 2–3 hrs
papers: DA
summary: Entailment, validity and satisfiability, CNF conversion, resolution, Horn clauses with forward/backward chaining, and first-order logic with unification.
---

# Logic

The DA syllabus asks for propositional and predicate logic in an AI flavour: knowledge bases, entailment and inference. The discrete maths note covers the basic equivalences; this one is about reasoning procedures.

## Entailment

$KB \models \alpha$ if $\alpha$ is true in every model where $KB$ is true.

- $\alpha$ is **valid** iff $\neg\alpha$ is unsatisfiable.
- $KB \models \alpha$ iff $KB \land \neg\alpha$ is **unsatisfiable**. This is the basis of refutation proofs.
- **Sound** inference only derives entailed sentences; **complete** inference derives all of them.

Truth-table checking is sound and complete but $O(2^n)$. SAT is NP-complete; 2-SAT and Horn-SAT are polynomial.

## Conversion to CNF

1. Eliminate $\leftrightarrow$: $p \leftrightarrow q \equiv (p \to q) \land (q \to p)$.
2. Eliminate $\to$: $p \to q \equiv \neg p \lor q$.
3. Push $\neg$ inwards (De Morgan, double negation).
4. Distribute $\lor$ over $\land$.

Example: $(p \land q) \to r \equiv \neg p \lor \neg q \lor r$ — a single clause.

## Resolution

From $(A \lor \ell)$ and $(B \lor \neg \ell)$ infer $(A \lor B)$.

To prove $KB \models \alpha$: convert $KB \land \neg\alpha$ to CNF and resolve until you derive the empty clause. Resolution is **refutation-complete** for propositional logic.

Example: $KB = \{p \to q,\ q \to r,\ p\}$. Prove $r$.

Clauses: $\neg p \lor q$, $\neg q \lor r$, $p$, and the negated goal $\neg r$.

- $\neg q \lor r$ with $\neg r$ → $\neg q$
- $\neg p \lor q$ with $\neg q$ → $\neg p$
- $\neg p$ with $p$ → empty clause ∎

## Horn clauses

At most one positive literal. Definite clauses (exactly one) look like rules: $p_1 \land \cdots \land p_k \to q$.

- **Forward chaining:** data-driven. Fire any rule whose premises are all known; add the conclusion. Linear time in KB size.
- **Backward chaining:** goal-driven. To prove $q$, find rules concluding $q$ and prove their premises recursively. This is how Prolog works.

Both are sound and complete for Horn KBs.

## First-order logic

Adds objects, predicates, functions, quantifiers.

- $\forall$ usually pairs with $\to$: "all cats are mammals" is $\forall x\, (Cat(x) \to Mammal(x))$.
- $\exists$ usually pairs with $\land$: "some cat is black" is $\exists x\, (Cat(x) \land Black(x))$.
- $\forall x\, (Cat(x) \land Mammal(x))$ says everything is a cat — a common mistake.

**Skolemization** removes $\exists$: $\forall x\, \exists y\, Loves(x, y)$ becomes $\forall x\, Loves(x, F(x))$. An $\exists$ not inside any $\forall$ becomes a constant.

**Unification:** find a substitution making two expressions identical. $Knows(John, x)$ and $Knows(y, Mother(y))$ unify with $\{y/John,\ x/Mother(John)\}$. The **occurs check** prevents $x$ unifying with $f(x)$.

FOL entailment is **semi-decidable**: if $KB \models \alpha$, resolution will eventually find a proof; if not, it may run forever.

## Quick check

1. Is $(p \to q) \lor (q \to p)$ valid?
2. Convert $\neg(p \lor q) \to r$ to CNF.
3. Translate: "No student failed every exam."

<details>
<summary>Answers</summary>

1. Yes. It's $\neg p \lor q \lor \neg q \lor p$, which is always true.
2. $(p \lor q) \lor r$, i.e. the single clause $p \lor q \lor r$.
3. $\neg \exists s\, \big(Student(s) \land \forall e\, (Exam(e) \to Failed(s, e))\big)$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Artificial Intelligence page](https://gateoverflow.in/artificial-intelligence). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
