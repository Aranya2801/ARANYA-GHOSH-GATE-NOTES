# Compiler Design

## Parsing

| Fact | Rule |
|---|---|
| Remove left recursion $A \to A\alpha \mid \beta$ | $A \to \beta A'$, $A' \to \alpha A' \mid \varepsilon$ |
| LL(1) condition | FIRST sets of alternatives disjoint; at most one derives ε; if one does, FIRST of the other ∩ FOLLOW(A) = ∅ |
| Parser power | LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1) |
| States | LR(0) = SLR(1) = LALR(1) ≤ CLR(1) |
| LALR merging | may add reduce-reduce conflicts, never shift-reduce |
| Ambiguous grammar | not LL(k), not LR(k) |

## Translation

| Fact | Rule |
|---|---|
| S-attributed | synthesized only, bottom-up |
| L-attributed | inherited from parent and left siblings only |
| Quadruple | op, arg1, arg2, result |
| Triple | op, arg1, arg2 (result = position) |

## Optimisation

| Quantity | Formula |
|---|---|
| Leaders | first instr., jump targets, instr. after a jump |
| Cyclomatic complexity | $E - N + 2$ |
| Liveness IN | $\text{USE} \cup (\text{OUT} - \text{DEF})$ |
| Liveness OUT | $\bigcup$ IN of successors |
| Reaching defs OUT | $\text{GEN} \cup (\text{IN} - \text{KILL})$ |
| Registers needed | chromatic number of the interference graph |
