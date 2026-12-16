---
title: Compiler design (my typed notes)
source: Handwritten notes/PHASE I/Compiler Design.docx
screenshots_omitted: 42
---

# Compiler design

My own revision notes, typed during GATE prep and converted from Word. The Word file also had 42 pasted screenshots (test-series questions and lecture slides). Those belong to other people, so each one is marked below instead of copied.

COMPILER DESIGN
- We can not have different Leftmost Derivation and Rightmost Derivation parse trees BUT we can certainly have different LMD and RMD for a given string.(LMD and RMD here refers to the order of various productions used for derivation which could be different.)
<!-- -->

- Shift-reduce conflict: *Yacc’s* default action in the case of a shift-reduce conflict is to choose the shift action.
- Reduce-reduce conflict : *Yacc’s* default action in the case of a reduce-reduce conflict is to reduce using the production that comes first, textually, in the input grammar specification.
- A grammar which is LR(k) has to be Context Free.(LR grammars are subset of CFG)
- LR Parsers efficiently handle deterministic context-free languages(DCFL) in guaranteed linear time.All Regular Languages are also DCFL. Hence, they all can be parsed by a LR(1) grammar.
- For top down parsers, the grammar should be unambiguous, deterministic and should not be left recursive.All the 3 conditions must be satisfied for LL(1) parsers.Now, even if all 3 conditions are satisfied we cannot get an LL(1) or even LL(k) (for any k) grammar for even a DCFG. This is because there are DCFLs which do not have an LL(k) grammar. On the other hand, for any DCFL, we can always have an LR(1) grammar.
- YACC detects *shift-reduce* conflict, and resolves the conflict in favour of a *shift* over a *reduce* action
> Shift-reduce conflict: *Yacc’s* default action in the case of a shift-reduce conflict is to choose the shift action.
>
> Reduce-reduce conflict : *Yacc’s* default action in the case of a reduce-reduce conflict is to reduce using the production that comes first, textually, in the input grammar specification.
- It may be the case in the recursive decent parser with backtracking that a string belongs to the grammar but it is not parsed by the parser.
- Loader can perform linking.
- <https://gateoverflow.in/386749/go-classes-test-series-2023-compiler-design-test-1-question>
- <https://gateoverflow.in/387353/go-classes-test-series-2023-compiler-design-test-2-question>
- <https://gateoverflow.in/387341/go-classes-test-series-2023-compiler-design-test-question-13>
- <https://gateoverflow.in/387337/go-classes-test-series-2023-compiler-design-test-question-15>
- <https://gateoverflow.in/387835/go-classes-test-series-2023-mock-gate-test-1-question-26>
- <https://gateoverflow.in/387810/go-classes-test-series-2023-mock-gate-test-1-question-39>
*[screenshot from a test series or lecture, not copied]*

- Identifier names are unique.
- Cannot use a keyword as identifiers.
- Identifier has to begin with a letter or underscore (\_).
- It should not contain white space.
- Special characters are not allowed.
- Identifiers can consist of only letters, digits, or underscore.
- Only 31 characters are significant.
*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2005 \| Question: 59 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1382/gate-cse-2005-question-59)

Handles and Viable prefixes : <https://www.youtube.com/watch?v=0q1BEXFUaBE> <https://www.geeksforgeeks.org/viable-prefix-in-bottom-up-parsing/>
*[screenshots from a test series or lecture, not copied]*
Tasks performed in 1st pass –- Assign address to all statements (address resolution)- Save the values- Processing of assembler directives- Table creation , Adding literals to literal table- Allocate space for literals- Compute total length of a programTasks performed in 2nd pass –- Generate object oriented code- Writing/printing assembly listing- Generate code for all load and store instructionREAD THIS !!
[Assembly process \</head\> (fiu.edu)](http://users.cis.fiu.edu/~downeyt/cop3402/two-pass.htm)

[GATE CSE 1992 \| Question: 03,ii - GATE Overflow for GATE CSE](https://gateoverflow.in/579/gate-cse-1992-question-03-ii)

Coroutine is just another name for a subroutine.
[**GATE CSE 1994 \| Question: 17a - GATE Overflow for GATE CSE**](https://gateoverflow.in/2513/gate-cse-1994-question-17a)

A two pass assembler uses its machine opcode table in the first pass of assembly.
[**GATE CSE 1994 \| Question: 17b - GATE Overflow for GATE CSE**](https://gateoverflow.in/360171/gate-cse-1994-question-17b)

A subroutine cannot always be used to replace a macro in an assembly language program. [GATE CSE 1994 \| Question: 18a - GATE Overflow for GATE CSE](https://gateoverflow.in/2514/gate-cse-1994-question-18a)A symbol declared as ‘external’ in an assembly language program is assigned an address outside the program. An assembler at the time of assembling has no information about the address of these extern symbols. It is the job of the linker to resolve them once assembling is over.
[**GATE CSE 1994 \| Question: 18b - GATE Overflow for GATE CSE**](https://gateoverflow.in/360170/gate-cse-1994-question-18b)

*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2005 \| Question: 61 - GATE Overflow for GATE CSE**](https://gateoverflow.in/4066/gate-cse-2005-question-61)

*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2018 \| Question: 8 - GATE Overflow for GATE CSE**](https://gateoverflow.in/204082/gate-cse-2018-question-8)

Debatable !!
[**GATE CSE 2021 Set 2 \| Question: 3 - GATE Overflow for GATE CSE**](https://gateoverflow.in/357537/gate-cse-2021-set-2-question-3)

*[screenshot from a test series or lecture, not copied]*[**GATE CSE 1994 \| Question: 1.18 - GATE Overflow for GATE CSE**](https://gateoverflow.in/2461/gate-cse-1994-question-1-18)

[**GATE CSE 1994 \| Question: 3.5 - GATE Overflow for GATE CSE**](https://gateoverflow.in/2482/gate-cse-1994-question-3-5)

*[screenshot from a test series or lecture, not copied]*

This question has all options wrong.
*[screenshot from a test series or lecture, not copied]***A grammar which is LR(k) has to be Context Free.So the grammar being unrestricted grammar (Type 0), is not context free (Type 2) and hence not even LR(k).**

*[screenshot from a test series or lecture, not copied]*

LOL 😂
*[screenshot from a test series or lecture, not copied]*[**GATE CSE 1999 \| Question: 2.15 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1493/gate-cse-1999-question-2-15)

[**GATE CSE 2006 \| Question: 32, ISRO2016-35 - GATE Overflow for GATE CSE**](https://gateoverflow.in/995/gate-cse-2006-question-32-isro2016-35)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2007 \| Question: 53 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1251/gate-cse-2007-question-53)

LR Parsers efficiently handle deterministic context-free languages(DCFL) in guaranteed linear time.All Regular Languages are also DCFL. Hence, they all can be parsed by a LR(1) grammar.
[**GATE CSE 2007 \| Question: 79 - GATE Overflow for GATE CSE**](https://gateoverflow.in/43512/gate-cse-2007-question-79)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2008 \| Question: 50 - GATE Overflow for GATE CSE**](https://gateoverflow.in/395/gate-cse-2008-question-50)

GOOD QUESTION :
*[screenshot from a test series or lecture, not copied]*[**GATE CSE 1992 \| Question: 02,xiii - GATE Overflow for GATE CSE**](https://gateoverflow.in/570/gate-cse-1992-question-02-xiii)

See what is an error entry :
*[screenshot from a test series or lecture, not copied]*

Error entries (kali dabbas in ll(1) table): Blank entries in table are treated as syntactical errors.
[**GATE CSE 1992 \| Question: 02,xiv - GATE Overflow for GATE CSE**](https://gateoverflow.in/571/gate-cse-1992-question-02-xiv)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 1998 \| Question: 1.27 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1664/gate-cse-1998-question-1-27)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2003 \| Question: 16 - GATE Overflow for GATE CSE**](https://gateoverflow.in/906/gate-cse-2003-question-16)

For top down parsers, the grammar should be unambiguous, deterministic and should not be left recursive.All the 3 conditions must be satisfied for LL(1) parsers.Now, even if all 3 conditions are satisfied we cannot get an LL(1) or even LL(k) (for any k) grammar for even a DCFG. This is because there are DCFLs which do not have an LL(k) grammar. On the other hand, for any DCFL, we can always have an LR(1) grammar.What to choose, option A or B ?
*[screenshot from a test series or lecture, not copied]*

Option A is more stronger because we have standard procedure for removing left-recursion but ambiguity is not easy to remove.
[**GATE CSE 2005 \| Question: 14 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1350/gate-cse-2005-question-14)

GOOD + TOUGH QUESTION
[**GATE CSE 2005 \| Question: 83a - GATE Overflow for GATE CSE**](https://gateoverflow.in/1405/gate-cse-2005-question-83a)

[**GATE CSE 2005 \| Question: 83b - GATE Overflow for GATE CSE**](https://gateoverflow.in/87037/gate-cse-2005-question-83b)

Shift-reduce conflict: *Yacc’s* default action in the case of a shift-reduce conflict is to choose the shift action.Reduce-reduce conflict : *Yacc’s* default action in the case of a reduce-reduce conflict is to reduce using the production that comes first, textually, in the input grammar specification.
*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2008 \| Question: 11 - GATE Overflow for GATE CSE**](https://gateoverflow.in/409/gate-cse-2008-question-11)

[**GATE CSE 2009 \| Question: 42 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1328/gate-cse-2009-question-42)

Good question :
*[screenshot from a test series or lecture, not copied]*

One thing to notice here is that it is not CNF grammar.
[**GATE CSE 2013 \| Question: 9 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1418/gate-cse-2013-question-9)

Very good question :
[**GATE CSE 2017 Set 1 \| Question: 43 - GATE Overflow for GATE CSE**](https://gateoverflow.in/118326/gate-cse-2017-set-1-question-43)

*[screenshot from a test series or lecture, not copied]*

Answer: AOption (B) is also true. But the main purpose of doing some code-optimization on intermediate code generation is to enhance the portability of the compiler to target processors. So Option A) is more suitable here. Intermediate code is machine/architecture independent code. So a compiler can optimize it without worrying about the architecture on which the code is going to execute (it may be the same or the other ). So that kind of compiler can be used by multiple different architectures. In contrast to that, suppose code optimization is done on target code, which is machine/architecture dependent, then the compiler has be specific about the optimizations on that kind of code. In this case the compiler can't be used by multiple different architectures, because the target code produced on different architectures would be different. Hence portability reduces here.
*[screenshot from a test series or lecture, not copied]*

For finding minimum nodes and edges in DAG, you have to minimize the code first !
*[screenshots from a test series or lecture, not copied]*
In this question, it doesn't asked for minimum edges and nodes so simply draw DAG without minimizing the code.
*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2021 Set 1 \| Question: 50 - GATE Overflow for GATE CSE**](https://gateoverflow.in/357401/gate-cse-2021-set-1-question-50)

SILLY MISTAKE : Forgot to count the additions in for loop variable incrementation.
[**GATE CSE 2021 Set 2 \| Question: 30 - GATE Overflow for GATE CSE**](https://gateoverflow.in/357510/gate-cse-2021-set-2-question-30)

New concept :
*[screenshot from a test series or lecture, not copied]***First we can convert Infix to Postfix using single stack (Using it as operator stack).Then we can evaluate that expression using Single stack.**

[**GATE CSE 2002 \| Question: 2.19 - GATE Overflow for GATE CSE**](https://gateoverflow.in/849/gate-cse-2002-question-2-19)

GOOD QUESTION : [GATE CSE 2014 Set 2 \| Question: 39 - GATE Overflow for GATE CSE](https://gateoverflow.in/1999/gate-cse-2014-set-2-question-39)
[**GATE CSE 2014 Set 2 \| Question: 34 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1993/gate-cse-2014-set-2-question-34)

*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2015 Set 1 \| Question: 55 - GATE Overflow for GATE CSE**](https://gateoverflow.in/8365/gate-cse-2015-set-1-question-55)

Koi sense hai is baat ki ? 🙂
*[screenshot from a test series or lecture, not copied]*

Option A) is Correct because lex will take more time to recognize the longer identifiers.
[**GATE CSE 1987 \| Question: 1-xvii - GATE Overflow for GATE CSE**](https://gateoverflow.in/80364/gate-cse-1987-question-1-xvii)

*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2011 \| Question: 1 - GATE Overflow for GATE CSE**](https://gateoverflow.in/2103/gate-cse-2011-question-1)

*[screenshot from a test series or lecture, not copied]***Answer - A In compiler lexical analyzer categorises character sequence into lexemes and produces tokens as output for parser. And tokens are expressed in regular expressions so a simple Finite Automata is sufficient for it.**

[**GATE CSE 2011 \| Question: 19 - GATE Overflow for GATE CSE**](https://gateoverflow.in/2121/gate-cse-2011-question-19)

GOOD QUESTION : [GATE CSE 2018 \| Question: 37 - GATE Overflow for GATE CSE](https://gateoverflow.in/204111/gate-cse-2018-question-37)Ambiguous !
*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2003 \| Question: 76 - GATE Overflow for GATE CSE**](https://gateoverflow.in/962/gate-cse-2003-question-76)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 1997 \| Question: 1.9 - GATE Overflow for GATE CSE**](https://gateoverflow.in/2225/gate-cse-1997-question-1-9)

*[screenshot from a test series or lecture, not copied]***Answer: DThe loader is a program that loads the object program from the secondary memory into the main memory for execution of the program. The loader resides in main memory.If loader is currently in the secondary memory, then who will load the loader into the main memory...because to do that we need loader. So loader is always in the main memory.**

*[screenshot from a test series or lecture, not copied]*[**GATE CSE 1995 \| Question: 1.14 - GATE Overflow for GATE CSE**](https://gateoverflow.in/2601/gate-cse-1995-question-1-14)

*[screenshot from a test series or lecture, not copied]*

DISPLAYS : If a variable or a code or block or anything, that is not in my function but in other function, Then my function will use "access link" of Activation record to access them.Displays are an optimization technique that replaces access links. There are implemented as an array (of pointer) in this array each entry points to one of the activation records.The size of the array is the maximum nesting depth in the programUse: if disp is the display, then disp\[i\] points to the activation record associated with the currentscope at nesting depth i.Now if function j wants to access something that is in function i thenStep-1: go to the activation record pointed to by disp\[i\]Step-2: find the nonlocal via an offset in this activation record
[**GATE CSE 2008 \| Question: 54 - GATE Overflow for GATE CSE**](https://gateoverflow.in/477/gate-cse-2008-question-54)

Nice concept:Programming languages which permit a function to return a function as its result cannot be implemented with a stack-based storage allocation scheme for activation records.Because once a function returns its activation record is no longer valid, so we cannot return a function as a result.ACCESS LINKS : [GATE CSE 2012 \| Question: 36 - GATE Overflow for GATE CSE](https://gateoverflow.in/1758/gate-cse-2012-question-36)GOOD QUESTION : [GATE CSE 2019 \| Question: 36 - GATE Overflow for GATE CSE](https://gateoverflow.in/302812/gate-cse-2019-question-36)
[**GATE CSE 2021 Set 1 \| Question: 26 - GATE Overflow for GATE CSE**](https://gateoverflow.in/357425/gate-cse-2021-set-1-question-26)

[**GATE CSE 1997 \| Question: 4.9 - GATE Overflow for GATE CSE**](https://gateoverflow.in/2250/gate-cse-1997-question-4-9)

[**GATE CSE 2010 \| Question: 37 - GATE Overflow for GATE CSE**](https://gateoverflow.in/2338/gate-cse-2010-question-37)
