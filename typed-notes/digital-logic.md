---
title: Digital logic (my typed notes)
source: Handwritten notes/PHASE I/Digital Logic.docx
screenshots_omitted: 123
---

# Digital logic

My own revision notes, typed during GATE prep and converted from Word. The Word file also had 123 pasted screenshots (test-series questions and lecture slides). Those belong to other people, so each one is marked below instead of copied.

DIGITAL LOGIC
- In finding dual of a function, change + to . and vice versa. Also change 0 to 1 and 1 to 0 but do not change a variable to its complement ie: A’ will remain A’ in dual.
> *[screenshot from a test series or lecture, not copied]*
>
> [**https://gateoverflow.in/38315/duality**](https://gateoverflow.in/38315/duality)

- ASCII Code is a 7 bit code.
- Σ (1, 2, 4, 7) is XOR Operation (Full adder sum).
- Σ (3, 5, 6, 7) is Full adder carry.
- When the sum of the weights of the BCD codes is equal to 9, such codes are named as self complementary codes. Eg: Weighted 2-4-2-1 code, 2+4+2+1=9 =\> self complementary code but weighted 5-4-2-1 is not self complementary code.
- Maha technique for MUX calculations is not always applicable. It is applicable only when we have everything arranged in standard manner like order of select lines should be A B and not B A. Also the input from top to bottom should be I0, I1, I2, I3 and not I3 , I2, I1, I0. Check the mux examples in the old notes of DLD.
- If the decoder is having active high outputs, the OR gate is required to realise the boolean function. And if the decoder is having active low outputs, a NAND gate is required to realise the boolean function.
> Active low =\> Only one output is low and others are high.
>
> Active high =\> Only one output is high and others are low.
>
> [**https://www.youtube.com/watch?v=rTl7gC8R11A**](https://www.youtube.com/watch?v=rTl7gC8R11A)

- Using a multiplexer, you can realise maximum function but using a decoder, it is possible to realise a multi output circuit. Each output needs an extra logic gate(OR gate for active high output and NAND gate for active low output). Check notes.
- MUX is a data selector while DEMUX is a data distributor.
- The delay of carry look ahead adder is independent of the number of bits. (kitne bhi bits le lo par levels to 2 hi honge)
- [**https://www.loom.com/share/5c8782e4e59847bf860cf38b59670dd1**](https://www.loom.com/share/5c8782e4e59847bf860cf38b59670dd1)

- An n bit Synchronous counter is mod 2<sup>n</sup> counter.
- The flip flop which has the clock connected acts as the LSB.
- A flip flop is an EDGE sensitive sequential circuit and a Latch is a LEVEL sensitive sequential circuit.
- Floating point arithmetic : <https://gateoverflow.in/?qa=blob&qa_blobid=9048809033536282371>
- Frequency ka thoda dekhna yaar konsa formula kab lagana hai 2nt<sub>pd</sub>, nt<sub>pd </sub>
- SOP expressions do not have static-0-hazards (only static 1 is possible when two adjacent 1’s are not covered in kmap).
- POS expressions do not have static-1-hazards (only static 0 is possible when two adjacent 0’s are not covered in kmap).
- Ripple carry adder takes O(n) time while carry look ahead adder takes O(logn) time when fan-in of gates is small.
- In finding Prime implicants, we consider don't cares as if they were 1 's.
- In the case of logic gates, delay and stable are different things.
> These two are different question :
1)  **What is the delay of the following gate?**

2)  **At what time the output of the gate is stable?**

- Slack time in flip flops is ( given time period - minimum time period)
> = given time period - (Tsetup + Tpropagation + Tcombinational)
- When two BCD numbers are added, under what conditions a correction factor of 6 is added to a 4-bit nibble?
> 1.When the nibble value is one of 1010, 1011, 1100, 1101, 1110, or 1111.
>
> 2.When there is a carry out of the nibble to the next higher significant nibble. (add 110 to the nibble who produced the carry and not to the nibble for whom carry is generated).
>
> <https://www.youtube.com/watch?v=-J-v3CqIpys>
- *[screenshots from a test series or lecture, not copied]*
Setup time and hold time in a flip flop :

*[screenshots from a test series or lecture, not copied]*
How to find dual of a function :
*[screenshots from a test series or lecture, not copied]*
In this question IEEE is not mentioned so explicit normalization is default normalization that is number is represented in the form 0.1…. Here, a “1” after a decimal is mandatory. So the minimum value of mantissa is 100…000.
*[screenshots from a test series or lecture, not copied]*
<https://gateoverflow.in/375690/go-classes-test-series-2023-digital-logic-test-1-question-16>

In finding Prime implicants, we consider don't cares as if they were 1 's.
<https://gateoverflow.in/375696/go-classes-test-series-2023-digital-logic-test-1-question-13>

<https://gateoverflow.in/375686/go-classes-test-series-2023-digital-logic-test-1-question-18>

<https://gateoverflow.in/375684/go-classes-test-series-2023-digital-logic-test-1-question-19>

<https://gateoverflow.in/375680/go-classes-test-series-2023-digital-logic-test-1-question-21>

<https://gateoverflow.in/375672/go-classes-test-series-2023-digital-logic-test-1-question-25>

<https://gateoverflow.in/342146/gate-overflow-test-series-digital-logic-test-1-question-13>

<https://gateoverflow.in/342114/gate-overflow-test-series-digital-logic-test-1-question-29>

<https://gateoverflow.in/375946/go-classes-test-series-2023-digital-logic-test-2-question-25>

<https://gateoverflow.in/376236/go-classes-test-series-2023-digital-logic-test-3-question-10>

<https://gateoverflow.in/376222/go-classes-test-series-2023-digital-logic-test-3-question-17>

<https://gateoverflow.in/376216/go-classes-test-series-2023-digital-logic-test-3-question-20>

*[screenshots from a test series or lecture, not copied]*
For unsigned numbers there is no overflow concept !
*[screenshot from a test series or lecture, not copied]*

Have a look at how the subtraction is performed using 1’s complement method and also see how the carry is added to the LSB after addition.
*[screenshots from a test series or lecture, not copied]*
Try to solve this once, you got confused in the last step !
*[screenshots from a test series or lecture, not copied]*
Concept of Enable pin :
*[screenshots from a test series or lecture, not copied]*
MUX is a data selector while DEMUX is a data distributor.
*[screenshots from a test series or lecture, not copied]*
In this question, try an intuitive method.See the P input is not changing in Decoder 1 or decoder 2 both, So P is for sure the input ie: Din. Further Q is used to select one of the decoders so Q is the MSB. Now you can choose the correct option which is D.
*[screenshots from a test series or lecture, not copied]*
BRO BRO BRO !! this is a BUFFER and not a NOT gate !
*[screenshots from a test series or lecture, not copied]*
Remember you have to consider don't care terms also !
*[screenshots from a test series or lecture, not copied]*
For 4 bit comparator :
*[screenshots from a test series or lecture, not copied]*
See what is tristate buffer : Just a NOT gate with enable input.
*[screenshots from a test series or lecture, not copied]*
You have confusion in the 4th statement. It is true because a 1x2 decoder is the same as an inverter.
*[screenshot from a test series or lecture, not copied]*

Instead of making table you can solve these type of questions by equations :
*[screenshot from a test series or lecture, not copied]*

Combination of D flip flops acts as a Shift register.
*[screenshot from a test series or lecture, not copied]*

For this type of question, there is a trick. First check for “UP” or “DOWN” counter using Clock connections and type of clock (yellow page me hai diwaal pe). After that Check for the reset logic. See when the reset logic will be found. In this case reset logic is Q2.Q1 i.e. when the product of Q2.Q1 is 1, the clock is reset. And Q0 can be both 0 and 1 but we take 0 becoz out of 110(Q2Q1Q0) and 111 (out of 6 and 7), 6 will come first and at 6 only the clock will be reseted and hence mod6 up counter.If the counter is “asynchronous clear” then the mod number will be 6 (say n) but if the counter is “synchronous clear” then the mod number will be 7(n+1).
[**https://www.loom.com/share/5c8782e4e59847bf860cf38b59670dd1**](https://www.loom.com/share/5c8782e4e59847bf860cf38b59670dd1)

See this for crystal clarity !
*[screenshot from a test series or lecture, not copied]*

See the time period is 2 x N x TpdThis means that if the input to first NAND gate is 0 then after 2xNxTpd time the output will be 0 again. Here the output will be the same as input after 100ns seconds and hence T=100ns.
*[screenshots from a test series or lecture, not copied]*
**In this type of questions, first minimise the dfa and then see the number of states in the minimised DFA.Hold time is included in the propagation delay only !  
***[screenshots from a test series or lecture, not copied]*
Yaha par the flip flop and the register are synchronised with the same clock and the initial input to the flip flop is b7 and initially Q value will be 0.
*[screenshots from a test series or lecture, not copied]*
In this question, a combination of synchronous and asynchronous counters is given. The overall mod number of such counters is equal to the product of individual counters. Here the first flip flop is acting as a toggle flip flop and hence its mod number is 2. The other two flip flops are involved in a synchronous counter and their mod number can be found by the table. It is found to be 3. So the overall mod number will be 2x3=6.
*[screenshots from a test series or lecture, not copied]*
The function of a strobe function in a digital system is to reset the memory register.
*[screenshots from a test series or lecture, not copied]*
This is the same as a MOD8 counter so 3 flip flops are required.
*[screenshots from a test series or lecture, not copied]*
[GATE CSE 2016 Set 1 \| Question: 33 - GATE Overflow for GATE CSE](https://gateoverflow.in/39688/gate-cse-2016-set-1-question-33)

[GATE CSE 1997 \| Question: 2.5 - GATE Overflow for GATE CSE](https://gateoverflow.in/2231/gate-cse-1997-question-2-5)

[GATE CSE 2004 \| Question: 62 - GATE Overflow for GATE CSE](https://gateoverflow.in/1057/gate-cse-2004-question-62)

[GATE CSE 2015 Set 2 \| Question: 48 - GATE Overflow for GATE CSE](https://gateoverflow.in/8250/gate-cse-2015-set-2-question-48)

[GATE CSE 1990 \| Question: 3-i - GATE Overflow for GATE CSE](https://gateoverflow.in/84051/gate-cse-1990-question-3-i)

*[screenshots from a test series or lecture, not copied]*
[GATE CSE 1993 \| Question: 6.2 - GATE Overflow for GATE CSE](https://gateoverflow.in/17235/gate-cse-1993-question-6-2)

Make a transition table and check.
[**GATE CSE 2005 \| Question: 62 - GATE Overflow for GATE CSE**](https://gateoverflow.in/264/gate-cse-2005-question-62)

Good concept for propagation delay consideration.
[**GATE CSE 2006 \| Question: 8 - GATE Overflow for GATE CSE**](https://gateoverflow.in/887/gate-cse-2006-question-8)

Better to leave?Got confused !!
*[screenshot from a test series or lecture, not copied]*[**GATE IT 2005 \| Question: 10 - GATE Overflow for GATE CSE**](https://gateoverflow.in/3755/gate-it-2005-question-10)

*[screenshot from a test series or lecture, not copied]*

Very good question : [GATE IT 2007 \| Question: 45 - GATE Overflow for GATE CSE](https://gateoverflow.in/3480/gate-it-2007-question-45)Refer digital added notes.
[**GATE IT 2008 \| Question: 9 - GATE Overflow for GATE CSE**](https://gateoverflow.in/3269/gate-it-2008-question-9)

Silly mistake… direct minterms consider kr liye…you must see the whole diagram before solving the question.Pata hote hue bhi galat kr dene wala question :)
[**GATE CSE 2007 \| Question: 34 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1232/gate-cse-2007-question-34)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 1989 \| Question: 4-x - GATE Overflow for GATE CSE**](https://gateoverflow.in/88166/gate-cse-1989-question-4-x)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2015 Set 1 \| Question: 39 - GATE Overflow for GATE CSE**](https://gateoverflow.in/8294/gate-cse-2015-set-1-question-39)

Question on functional completeness
*[screenshot from a test series or lecture, not copied]*

[**https://gateoverflow.in/902/gate-cse-2003-question-11**](https://gateoverflow.in/902/gate-cse-2003-question-11)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2006 \| Question: 36 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1294/gate-cse-2006-question-36)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2007 \| Question: 35 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1233/gate-cse-2007-question-35)

*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2021 Set 2 \| Question: 52 - GATE Overflow for GATE CSE**](https://gateoverflow.in/357485/gate-cse-2021-set-2-question-52)

*[screenshot from a test series or lecture, not copied]*

Tricky Question.Here the question is asking about the “bit” and not the sum. So in case of 1+1 the sum bit is “0” and not “10” so here XOR operation must be there for calculating bit and not “+” operation.[GATE CSE 1991 \| Question: 01-v - GATE Overflow for GATE CSE](https://gateoverflow.in/503/gate-cse-1991-question-01-v)
*[screenshot from a test series or lecture, not copied]*[**<sup>GATE CSE 1998 \| Question: 1.17 - GATE Overflow for GATE CSE</sup>**](https://gateoverflow.in/1654/gate-cse-1998-question-1-17)

*[screenshot from a test series or lecture, not copied]*[**<sup>GATE CSE 1998 \| Question: 2.20 - GATE Overflow for GATE CSE</sup>**](https://gateoverflow.in/1693/gate-cse-1998-question-2-20)

<sup>For integer, calculate the number of bits required for the maximum 4 digit number 9999.</sup>
*[screenshot from a test series or lecture, not copied]*

Didn’t understand anything !
[**GATE CSE 2000 \| Question: 2.14 - GATE Overflow for GATE CSE**](https://gateoverflow.in/661/gate-cse-2000-question-2-14)

Pata hote hue bhi galat kr diya.
*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2002 \| Question: 1.21 - GATE Overflow for GATE CSE**](https://gateoverflow.in/826/gate-cse-2002-question-1-21)

*[screenshot from a test series or lecture, not copied]*

Floating point arithmetic.
[**GATE CSE 2004 \| Question: 28 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1025/gate-cse-2004-question-28)

The importance of the word “ INDEPENDENTLY ”
*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2019 \| Question: 22 - GATE Overflow for GATE CSE**](https://gateoverflow.in/302826/gate-cse-2019-question-22)

*[screenshot from a test series or lecture, not copied]*

[**GATE IT 2008 \| Question: 15 - GATE Overflow for GATE CSE**](https://gateoverflow.in/3275/gate-it-2008-question-15)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2007 \| Question: 48 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1246/gate-cse-2007-question-48)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2018 \| Question: 22 - GATE Overflow for GATE CSE**](https://gateoverflow.in/204096/gate-cse-2018-question-22)

*[screenshot from a test series or lecture, not copied]*[**GATE IT 2008 \| Question: 37 - GATE Overflow for GATE CSE**](https://gateoverflow.in/3347/gate-it-2008-question-37)

See the difference between these two questions :
*[screenshots from a test series or lecture, not copied]*
[**GATE CSE 2015 Set 2 \| Question: 7 - GATE Overflow for GATE CSE**](https://gateoverflow.in/8054/gate-cse-2015-set-2-question-7)

[**GATE CSE 2016 Set 1 \| Question: 8 - GATE Overflow for GATE CSE**](https://gateoverflow.in/39670/gate-cse-2016-set-1-question-8)

*[screenshot from a test series or lecture, not copied]*

[**GATE IT 2007 \| Question: 7 - GATE Overflow for GATE CSE**](https://gateoverflow.in/3440/gate-it-2007-question-7)

<https://gateoverflow.in/1015/gate-cse-2004-question-18-isro2007-31>
*[screenshots from a test series or lecture, not copied]*
[**GATE CSE 1987 \| Question: 1-vii - GATE Overflow for GATE CSE**](https://gateoverflow.in/80201/gate-cse-1987-question-1-vii)

*[screenshots from a test series or lecture, not copied]*
[**GATE CSE 1990 \| Question: 1-iv-b - GATE Overflow for GATE CSE**](https://gateoverflow.in/203832/gate-cse-1990-question-1-iv-b)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2003 \| Question: 43 - GATE Overflow for GATE CSE**](https://gateoverflow.in/934/gate-cse-2003-question-43)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 1999 \| Question: 2.9 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1487/gate-cse-1999-question-2-9)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2021 Set 2 \| Question: 44 - GATE Overflow for GATE CSE**](https://gateoverflow.in/357496/gate-cse-2021-set-2-question-44)

*[screenshot from a test series or lecture, not copied]*[**GATE CSE 2004 \| Question: 58 - GATE Overflow for GATE CSE**](https://gateoverflow.in/1053/gate-cse-2004-question-58)

*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 1990 \| Question: 5-a - GATE Overflow for GATE CSE**](https://gateoverflow.in/85396/gate-cse-1990-question-5-a)

*[screenshot from a test series or lecture, not copied]*[**https://gateoverflow.in/85387**](https://gateoverflow.in/85387)

*[screenshot from a test series or lecture, not copied]*[**GATE CSE 1993 \| Question: 6.6 - GATE Overflow for GATE CSE**](https://gateoverflow.in/2285/gate-cse-1993-question-6-6)

Doubtful question : [GATE CSE 1991 \| Question: 03-ii - GATE Overflow for GATE CSE](https://gateoverflow.in/516/gate-cse-1991-question-03-ii)
*[screenshot from a test series or lecture, not copied]*

[**GATE CSE 2003 \| Question: 44 - GATE Overflow for GATE CSE**](https://gateoverflow.in/935/gate-cse-2003-question-44)

Have a look at the solution.
*[screenshot from a test series or lecture, not copied]*[**GATE CSE 1987 \| Question: 1-III - GATE Overflow for GATE CSE**](https://gateoverflow.in/80034/gate-cse-1987-question-1-iii)

*[screenshots from a test series or lecture, not copied]*
Good concept hidden in last step. No of literals count kr rhe the to D’ ko common le liya.
*[screenshot from a test series or lecture, not copied]*

We can also write the last equation as B(A’+D’)+ACD’ then no of literals will be 6 ?CONFUSION
