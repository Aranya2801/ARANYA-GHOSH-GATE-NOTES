---
title: Discrete mathematics (my typed notes)
source: Handwritten notes/PHASE I/Discrete Maths.docx
screenshots_omitted: 81
---

# Discrete mathematics

My own revision notes, typed during GATE prep and converted from Word. The Word file also had 81 pasted screenshots (test-series questions and lecture slides). Those belong to other people, so each one is marked below instead of copied.

DISCRETE MATHS
- Every Contingency is satisfiable but a satisfiable function can be a tautology also.
- But = and, nevertheless = and, unless = or
- P is necessary for q : q → p
- P is sufficient for q : p → q
- Implication = Contrapositive
- Converse = Inverse
- An inference which is tautology is called valid inference.
- ∃ comes with ^ (and)
- ∀ comes with → (implication)
- First order logic and Propositional logic both tautologies are different :(
- A bounded variable is a variable that is subject to a quantifier (∃ or ∀).
- Reflexive Symmetric closure of R = Symmetric Reflexive Closure of R.
- Reflexive Transitive closure of R = Transitive Reflexive closure of R.
- Symmetric transitive closure of R ≠ Transitive Symmetric closure of R.
- Quotient set : Set of all Equivalence classes of a relation.
- Partitions: The subsets form a partition P of set A if :
1.  The union of the subsets in P is equal to A.
2.  The partition P does not contain the empty set.
3.  The intersection of any distinct subsets in P is empty.
- There is a direct link between equivalence class and partitions. For any equivalence relation on a set A, the set of all its equivalence classes is a partition on A.
- Finding equivalence relation using partitions :
> A = { 1, 2, 3, 4 }
>
> Partition set = { { 1, 2 }, { 3 }, { 4 } }
>
> A1 A2 A3Then, R = A<sub>1</sub> x A<sub>1</sub> U A<sub>2</sub> x A<sub>2</sub> U A<sub>3</sub> x A<sub>3</sub>
- If R is reflexive, then R<sup>-1</sup> is also reflexive.
- If R is symmetric, then R<sup>-1</sup> is also symmetric.
- If R is transitive, then R<sup>-1</sup> is also transitive.
- If R is antisymmetric, then R<sup>-1</sup> is also antisymmetric.
- If R is asymmetric, then R<sup>-1</sup> is also asymmetric.
- If R is an equivalence relation on a set A, then R<sup>-1</sup> is an equivalence relation.
# **The union of two equivalence relations is reflexive and symmetric but need not be transitive.**

- The intersection of two equivalence relations is always an equivalence relation.
- If f is a one-one function, g is also one-one then fog is one-one.
- If f is onto, g is also onto then fog is onto.
- If f is bijective, g is bijective then fog is bijective.
- Symmetric difference of x and y = all elements that's in x but not in y UNION all elements that's in y but not in x. Works like XOR operation.
- U∖S same as U-S. It Set Difference Operator .
- No of equivalence relation = No of partitions of a set(And these problems are solved using the DOIB template (see discrete snaps)).
- Z<sub>n</sub> = { 0,1,2,....n-1)
- A Hasse diagram is lattice when every pair of elements have a UNIQUE least upper bound and a greatest lower bound.
- Self loops are not allowed in Directed graphs.
- Rooted tree is a directed graph while Tree is an undirected graph.
- Homeomorphic graph : Graph obtained from dividing edges with more no of vertices.
- If any two graphs are isomorphic then they are homeomorphic also. Converse need not be true.
- Simple Graph : No self loops and No parallel edges.
- Polyhedral Graph : A simple connected planar graph in which for all vertices, degree(V) \>= 3.
- In a planar graph with ‘k’ connected components :
> V + R = E + ( K + 1 )
- In a simple connected planar graph, the degree of each region is at least 3.
- For any simple connected planar graph, there exists at least one vertex such that deg(V)\<=5.
- Null graph : No edges , Trivial graph : Only 1 vertex.
- Chromatic number of every planar graph is less than or equal to 4.
- No of perfect matchings for K<sub>2n</sub> = (2n)! / 2<sup>n</sup> n! , K<sub>n , n</sub> =n!
- Circuit Rank of a Graph : The no of edges we have to delete from G in order to get a spanning tree = E - V + 1.
- No of spanning trees of a complete graph = n<sup>n-2</sup>
- Euler path : A path which contains each edge of G exactly once and each vertex of G at least once.
- Traversable graph: A graph is said to be traversable if there exists a Euler path.
- A connected graph G is traversable iff number of vertices with odd degree in G is exactly 2 or 0.
- Hamiltonian path : A path which contains each vertex of G exactly once.
- Hamiltonian graph : A graph which contains a cycle covering each vertex of G exactly once.
- The number of different Hamiltonian cycles in a complete undirected labeled graph on n vertices is (n−1)! /2
> If the graph is unlabeled, the number of different Hamiltonian cycles becomes 1.
- Induced Subgraph : An induced subgraph of a graph is another graph, formed from a subset of the vertices of the graph and all of the edges (from the original graph) connecting pairs of vertices in that subset.
- Multigraph : A multigraph is a graph which is permitted to have multiple edges (also called parallel edges), that is, edges that have the same end nodes.
- Pseudograph : A pseudograph is a non-simple graph in which both graph loops and multiple edges are permitted.
- Priority order of connectives :
> NOT \> AND \> OR \> Implication \> Bi-implication
- ∃ ! This symbol means “exactly one”
> For example : ∃! <sub>X</sub>P(x) This means there exists exactly one x for which P(x) is true.
- Propositional logic tautology is equivalent to validity. This means if a formula is valid then it is tautology. But in case of first order logic tautology and validity are two different things . In FOL : Tautology → validity but validity -/-\> tautology. In case of FOL, find the tautology by replacing predicates with variables.
- Divisibility relation D ( /, n) is complemented iff n is a square free number.
- Divisibility relation D ( /, n) is a boolean algebra iff n is a square free number.
- Divisibility relation D ( /, n) is always a distributive lattice because LCM and GCD are distributive over each other.
- f1 and f2 are two functions, then (f1 + f2)x = f1(x) + f2(x) and (f1.f2)x = f1(x)f2(x)
- Magma means groupoid
- <https://gateoverflow.in/exam/302/go-classes-test-series-2023-discrete-mathematics-1>
- <https://gateoverflow.in/exam/308/go-classes-test-series-2023-discrete-mathematics-test-2>
- [**https://gateoverflow.in/exam/312/go-classes-test-series-2023-discrete-mathematics-test-3**](https://gateoverflow.in/exam/312/go-classes-test-series-2023-discrete-mathematics-test-3)

- [**https://gateoverflow.in/exam/318/go-classes-2023-discrete-mathematics-test-4**](https://gateoverflow.in/exam/318/go-classes-2023-discrete-mathematics-test-4)

- [**https://gateoverflow.in/exam/321/go-classes-2023-discrete-mathematics-test-5**](https://gateoverflow.in/exam/321/go-classes-2023-discrete-mathematics-test-5)

- The number of Abelian groups of order P<sup>k</sup> (P is prime) is the number of partitions of k.
- <https://gateoverflow.in/1219/gate-cse-2007-question-21>
- [**What is the minimum degree of a polynomial, given the initial conditions? - Mathematics Stack Exchange**](https://math.stackexchange.com/questions/675110/what-is-the-minimum-degree-of-a-polynomial-given-the-initial-conditions/675137#675137)

*[screenshots from a test series or lecture, not copied]*
Good question :
*[screenshot from a test series or lecture, not copied]*

[**Mathematical Logic: GATE CSE 2003 \| Question: 33 (gateoverflow.in)**](https://gateoverflow.in/923/gate-cse-2003-question-33)

*[screenshot from a test series or lecture, not copied]*

[**Mathematical Logic: GATE CSE 2006 \| Question: 26 (gateoverflow.in)**](https://gateoverflow.in/989/gate-cse-2006-question-26)

Do not get confused by “and" between tigers and lions in the statement. This“And" does not mean that we will write “tiger(x) ∧ lion(x)", because that would have meant that an animal is both tiger and lion, which is not what we want.
*[screenshot from a test series or lecture, not copied]*

[**Mathematical Logic: GATE CSE 2008 \| Question: 30 (gateoverflow.in)**](https://gateoverflow.in/441/gate-cse-2008-question-30)

Very Important concept :For propositional logic(PL) / Sentential logic, “Tautology” of an expression means the same thing as “Validity” of that expression. But this is Not true in FOL.
*[screenshot from a test series or lecture, not copied]*

[**Mathematical Logic: GATE CSE 2015 Set 2 \| Question: 55 (gateoverflow.in)**](https://gateoverflow.in/8259/gate-cse-2015-set-2-question-55)

Please study this !
*[screenshot from a test series or lecture, not copied]*

[**Mathematical Logic: GATE CSE 2018 \| Question: 28 (gateoverflow.in)**](https://gateoverflow.in/204102/gate-cse-2018-question-28)

Amazing question, amazing answer on GO :
*[screenshot from a test series or lecture, not copied]*

[**Mathematical Logic: GATE CSE 2019 \| Question: 35 (gateoverflow.in)**](https://gateoverflow.in/302813/gate-cse-2019-question-35)

*[screenshot from a test series or lecture, not copied]*[**Mathematical Logic: GATE IT 2006 \| Question: 21 (gateoverflow.in)**](https://gateoverflow.in/3560/gate-it-2006-question-21)

*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 2000 \| Question: 2.6 (gateoverflow.in)**](https://gateoverflow.in/653/gate-cse-2000-question-2-6)

*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 2001 \| Question: 2.2 (gateoverflow.in)**](https://gateoverflow.in/720/gate-cse-2001-question-2-2)

*[screenshot from a test series or lecture, not copied]*

[**Set Theory & Algebra: GATE CSE 2006 \| Question: 24 (gateoverflow.in)**](https://gateoverflow.in/987/gate-cse-2006-question-24?show=325705#a325705)

*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 2016 Set 2 \| Question: 28 (gateoverflow.in)**](https://gateoverflow.in/39595/gate-cse-2016-set-2-question-28)

*[screenshot from a test series or lecture, not copied]*

It's important to understand the statement first and then try to answer .Good Analytical question :
*[screenshots from a test series or lecture, not copied]*
[**Set Theory & Algebra: GATE CSE 2015 Set 2 \| Question: 40 (gateoverflow.in)**](https://gateoverflow.in/8212/gate-cse-2015-set-2-question-40)

Such a great question :
*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 2016 Set 1 \| Question: 28 (gateoverflow.in)**](https://gateoverflow.in/39717/gate-cse-2016-set-1-question-28)

*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE IT 2006 \| Question: 6 (gateoverflow.in)**](https://gateoverflow.in/3545/gate-it-2006-question-6)

[**Set Theory & Algebra: GATE CSE 1996 \| Question: 1.4 (gateoverflow.in)**](https://gateoverflow.in/2708/gate-cse-1996-question-1-4)

*[screenshots from a test series or lecture, not copied]*
[**Set Theory & Algebra: GATE CSE 1987 \| Question: 9e (gateoverflow.in)**](https://gateoverflow.in/82446/gate-cse-1987-question-9e)

Good intuitive question.
[**Set Theory & Algebra: GATE CSE 1995 \| Question: 1.19 (gateoverflow.in)**](https://gateoverflow.in/2606/gate-cse-1995-question-1-19)

No of equivalence relation = No of partitions of a setAnd these problems are solved using DOIB template (see discrete snaps)
*[screenshot from a test series or lecture, not copied]*

[**Set Theory & Algebra: GATE CSE 1997 \| Question: 6.3 (gateoverflow.in)**](https://gateoverflow.in/2259/gate-cse-1997-question-6-3)

*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 1998 \| Question: 10b (gateoverflow.in)**](https://gateoverflow.in/232729/gate-cse-1998-question-10b)

*[screenshot from a test series or lecture, not copied]*

[**Set Theory & Algebra: GATE CSE 2016 Set 2 \| Question: 26 (gateoverflow.in)**](https://gateoverflow.in/39603/gate-cse-2016-set-2-question-26)

Good question
[**Set Theory & Algebra: GATE CSE 2021 Set 1 \| Question: 43 (gateoverflow.in)**](https://gateoverflow.in/357408/gate-cse-2021-set-1-question-43)

*[screenshots from a test series or lecture, not copied]*
[**Set Theory & Algebra: GATE CSE 1996 \| Question: 2.1 (gateoverflow.in)**](https://gateoverflow.in/2730/gate-cse-1996-question-2-1)

*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 2001 \| Question: 2.3 (gateoverflow.in)**](https://gateoverflow.in/721/gate-cse-2001-question-2-3)

Dimag ka dahi x 100 , But interesting question !
*[screenshot from a test series or lecture, not copied]*

[**Set Theory & Algebra: GATE CSE 2003 \| Question: 39 (gateoverflow.in)**](https://gateoverflow.in/930/gate-cse-2003-question-39)

[**Set Theory & Algebra: GATE CSE 2005 \| Question: 43 (gateoverflow.in)**](https://gateoverflow.in/1168/gate-cse-2005-question-43)

Practice and recall these questions
*[screenshot from a test series or lecture, not copied]*

[**Set Theory & Algebra: GATE CSE 2006 \| Question: 25 (gateoverflow.in)**](https://gateoverflow.in/988/gate-cse-2006-question-25)

*[screenshot from a test series or lecture, not copied]*

- A Hasse diagram is lattice when every pair of elements have a UNIQUE least upper bound and a greatest lower bound.
- [**Set Theory & Algebra: GATE IT 2008 \| Question: 28 (gateoverflow.in)**](https://gateoverflow.in/3318/gate-it-2008-question-28)

*[screenshot from a test series or lecture, not copied]*

[**Set Theory & Algebra: GATE CSE 2007 \| Question: 21 (gateoverflow.in)**](https://gateoverflow.in/1219/gate-cse-2007-question-21)

Must read the answer.
*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 2014 Set 3 \| Question: 50 (gateoverflow.in)**](https://gateoverflow.in/2084/gate-cse-2014-set-3-question-50)

*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 2019 \| Question: 10 (gateoverflow.in)**](https://gateoverflow.in/302838/gate-cse-2019-question-10)

*[screenshot from a test series or lecture, not copied]*

[**Set Theory & Algebra: GATE CSE 1995 \| Question: 7(A) (gateoverflow.in)**](https://gateoverflow.in/2642/gate-cse-1995-question-7-a)

*[screenshot from a test series or lecture, not copied]*

fermat's little theorem
[**Set Theory & Algebra: GATE IT 2007 \| Question: 16 (gateoverflow.in)**](https://gateoverflow.in/3449/gate-it-2007-question-16)

*[screenshot from a test series or lecture, not copied]*

[**Set Theory & Algebra: GATE CSE 2003 \| Question: 38 (gateoverflow.in)**](https://gateoverflow.in/929/gate-cse-2003-question-38)

*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 2015 Set 1 \| Question: 34 (gateoverflow.in)**](https://gateoverflow.in/8281/gate-cse-2015-set-1-question-34)

[**Set Theory & Algebra: GATE CSE 1991 \| Question: 01,xiv (gateoverflow.in)**](https://gateoverflow.in/509/gate-cse-1991-question-01-xiv)

*[screenshot from a test series or lecture, not copied]*[**Set Theory & Algebra: GATE CSE 2003 \| Question: 31 (gateoverflow.in)**](https://gateoverflow.in/921/gate-cse-2003-question-31)

Very good question
*[screenshot from a test series or lecture, not copied]*

[**Set Theory & Algebra: GATE CSE 1997 \| Question: 4.4 (gateoverflow.in)**](https://gateoverflow.in/2245/gate-cse-1997-question-4-4)

Good one
[**What is the minimum degree of a polynomial, given the initial conditions? - Mathematics Stack Exchange**](https://math.stackexchange.com/questions/675110/what-is-the-minimum-degree-of-a-polynomial-given-the-initial-conditions/675137#675137)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE CSE 1990 \| Question: 3-iii (gateoverflow.in)**](https://gateoverflow.in/84060/gate-cse-1990-question-3-iii)

[**Combinatory: GATE CSE 1991 \| Question: 16,a (gateoverflow.in)**](https://gateoverflow.in/543/gate-cse-1991-question-16-a)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE CSE 2000 \| Question: 5 (gateoverflow.in)**](https://gateoverflow.in/676/gate-cse-2000-question-5)

Good question
*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE CSE 2004 \| Question: 75 (gateoverflow.in)**](https://gateoverflow.in/1069/gate-cse-2004-question-75)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE CSE 2007 \| Question: 85 (gateoverflow.in)**](https://gateoverflow.in/43509/gate-cse-2007-question-85)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE CSE 2014 Set 1 \| Question: 49 (gateoverflow.in)**](https://gateoverflow.in/1929/gate-cse-2014-set-1-question-49)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE CSE 2020 \| Question: 42 (gateoverflow.in)**](https://gateoverflow.in/333189/gate-cse-2020-question-42)

*[screenshot from a test series or lecture, not copied]*

[**Combinatory: GATE CSE 2021 Set 1 \| Question: 19 (gateoverflow.in)**](https://gateoverflow.in/357432/gate-cse-2021-set-1-question-19)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE CSE 1987 \| Question: 10b (gateoverflow.in)**](https://gateoverflow.in/82451/gate-cse-1987-question-10b)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE CSE 2005 \| Question: 44 (gateoverflow.in)**](https://gateoverflow.in/1170/gate-cse-2005-question-44)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE CSE 2016 Set 1 \| Question: 27 (gateoverflow.in)**](https://gateoverflow.in/39714/gate-cse-2016-set-1-question-27)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE IT 2004 \| Question: 34 (gateoverflow.in)**](https://gateoverflow.in/3677/gate-it-2004-question-34)

*[screenshot from a test series or lecture, not copied]*[**Combinatory: GATE IT 2007 \| Question: 76 (gateoverflow.in)**](https://gateoverflow.in/3528/gate-it-2007-question-76)

*[screenshots from a test series or lecture, not copied]*
[**Graph Theory: GATE CSE 1994 \| Question: 1.6, ISRO2008-29 (gateoverflow.in)**](https://gateoverflow.in/2443/gate-cse-1994-question-1-6-isro2008-29)

*[screenshot from a test series or lecture, not copied]*[**Graph Theory: GATE CSE 2012 \| Question: 38 (gateoverflow.in)**](https://gateoverflow.in/473/gate-cse-2012-question-38#474)

*[screenshot from a test series or lecture, not copied]*[**Graph Theory: GATE CSE 2003 \| Question: 40 (gateoverflow.in)**](https://gateoverflow.in/931/gate-cse-2003-question-40)

*[screenshot from a test series or lecture, not copied]*

[**Graph Theory: GATE CSE 2006 \| Question: 72 (gateoverflow.in)**](https://gateoverflow.in/43566/gate-cse-2006-question-72)

*[screenshot from a test series or lecture, not copied]*

[**Graph Theory: GATE CSE 2005 \| Question: 10 (gateoverflow.in)**](https://gateoverflow.in/1159/gate-cse-2005-question-10)

No of faces = No of regions ( you don't have too subtract 1 here)
[**Graph Theory: GATE CSE 2008 \| Question: 23 (gateoverflow.in)**](https://gateoverflow.in/421/gate-cse-2008-question-23)

Kuch samajh nahi aaya
*[screenshot from a test series or lecture, not copied]*

Very small mistake is that inside the forest only trees will be there and you have to calculate maximum no of edges for tree (n-1) and not for a complete graph.
[**Graph Theory: GATE CSE 1992 \| Question: 03,iii (gateoverflow.in)**](https://gateoverflow.in/580/gate-cse-1992-question-03-iii)

[Graph Theory: GATE CSE 2005 \| Question: 11 (gateoverflow.in)](https://gateoverflow.in/1161/gate-cse-2005-question-11)\\Samjhoo bhai ye sab panoti
*[screenshot from a test series or lecture, not copied]*

[**Graph Theory: GATE CSE 2007 \| Question: 23 (gateoverflow.in)**](https://gateoverflow.in/1221/gate-cse-2007-question-23)

Very good question :
*[screenshot from a test series or lecture, not copied]*

[**Graph Theory: GATE CSE 2014 Set 1 \| Question: 51 (gateoverflow.in)**](https://gateoverflow.in/1931/gate-cse-2014-set-1-question-51)

*[screenshot from a test series or lecture, not copied]*

[**Graph Theory: GATE CSE 2019 \| Question: 12 (gateoverflow.in)**](https://gateoverflow.in/302836/gate-cse-2019-question-12)

*[screenshots from a test series or lecture, not copied]*
[**Graph Theory: GATE CSE 2019 \| Question: 38 (gateoverflow.in)**](https://gateoverflow.in/302810/gate-cse-2019-question-38)

Nai samajh aaya 2nd point !!
*[screenshot from a test series or lecture, not copied]*[**Graph Theory: GATE CSE 2021 Set 1 \| Question: 36 (gateoverflow.in)**](https://gateoverflow.in/357415/gate-cse-2021-set-1-question-36)

*[screenshot from a test series or lecture, not copied]*

[**Graph Theory: GATE IT 2005 \| Question: 56 (gateoverflow.in)**](https://gateoverflow.in/3817/gate-it-2005-question-56)

Good question .
[Graph Theory: GATE IT 2008 \| Question: 27 (gateoverflow.in)](https://gateoverflow.in/3317/gate-it-2008-question-27)

*[screenshots from a test series or lecture, not copied]*
