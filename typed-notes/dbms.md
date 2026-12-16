---
title: Databases (my typed notes)
source: Handwritten notes/PHASE I/Copy of DBMS.docx
screenshots_omitted: 53
---

# Databases

My own revision notes, typed during GATE prep and converted from Word. The Word file also had 53 pasted screenshots (test-series questions and lecture slides). Those belong to other people, so each one is marked below instead of copied.

> ER Diagrams to relational model conversion :
- A strong entity set with any number of composite attributes will require only one table in relational model.

- While conversion, simple attributes of the composite attributes are taken into account and not the composite attribute itself.

A strong entity set with any number of multi valued attributes will require two tables in relational model.

- One table will contain all the simple attributes with the primary key.

- Other table will contain the primary key and all the multi valued attributes.

Binary Relationship with weak entity : No extra Tables required.

*[screenshot from a test series or lecture, not copied]*

[**https://gateoverflow.in/218954/What-an-interesting-dbms-question**](https://gateoverflow.in/218954/What-an-interesting-dbms-question)

*[screenshot from a test series or lecture, not copied]*

**An instance of a relation is just a snapshot at any instant of time it is not whole table.** It may be possible in that instance of a relation some attribute behave like key but who knows in other instance of a relation this attribute is not key, some other attribute behave like key. So w/o whole table we cannot say anything about key of relation.

<https://gateoverflow.in/2493/Gate-cse-1994-question-3-7>

Rattebazi ka concept laga diya :

*[screenshot from a test series or lecture, not copied]*

Practically when you try to draw and understand , the correct option will be C.

Read this for nested loop join and block nested loop join:

<https://www.geeksforgeeks.org/join-algorithms-in-database/>

Relational schema R with n tuples occupies X blocks and S with m tuples occupies Y blocks, then

In nested loop join access cost = \[ X + n\*Y \] blocks.

In block nested loop join cost= \[ X + X\*Y \] blocks.

Then try to solve this ques : <https://gateoverflow.in/3847/Gate-it-2005-question-82a>

Counted all attributes of A and B without taking union :

*[screenshot from a test series or lecture, not copied]*

Correct Answer : A

Tricky one :
*[screenshots from a test series or lecture, not copied]*
Got little but confused :
*[screenshot from a test series or lecture, not copied]*

Answer is C.

C is just the better form of query, more execution friendly because requires less memory while joining. query, given in question takes more time and memory while joining.

*[screenshot from a test series or lecture, not copied]*

Option **D** is correct because SELECT operation in SQL is equivalent to The projection operation in relational algebra, except that SELECT in SQL retains duplicates but projection gives only distinct.

NOTE : SELECT in SQL retains duplicates but projection gives only distinct.
Same concept as of above question. I did that wrong <https://gateoverflow.in/3831/Gate-it-2005-question-68>

Somewhat confusing :

*[screenshot from a test series or lecture, not copied]*

D) if the selection condition is on attribute A2, then we cannot replace it by RHS as there will not be any attribute A2 due to projection of A1 only.

You should focus here on removing that NOT symbol before employee :

*[screenshot from a test series or lecture, not copied]*

[**https://gateoverflow.in/1258/Gate-cse-2007-question-60**](https://gateoverflow.in/1258/Gate-cse-2007-question-60)

**Not getting this question : <https://gateoverflow.in/1331/Gate-cse-2009-question-45>Watch this for more clarity : <https://www.youtube.com/watch?v=X9QkouiXbQg>This includes DRC : <https://gateoverflow.in/1546/Gate-cse-2013-question-35>Good Question :** *[screenshot from a test series or lecture, not copied]*

[**https://gateoverflow.in/3510/Gate-it-2007-question-65**](https://gateoverflow.in/3510/Gate-it-2007-question-65)

TRC : <https://gateoverflow.in/3389/Gate-it-2008-question-75>
*[screenshots from a test series or lecture, not copied]*
NOTE : For two relations with same name and same attribute names, R intersection S is same as R join S.
*[screenshots from a test series or lecture, not copied]*
**NOTE :** *[screenshots from a test series or lecture, not copied]*
Dimag nhi chala ! https://gateoverflow.in/672/Gate-cse-2000-question-2-25
*[screenshot from a test series or lecture, not copied]*

Tricky one !
*[screenshots from a test series or lecture, not copied]*
Zyada dimag chalana pdega
*[screenshot from a test series or lecture, not copied]*

https://gateoverflow.in/743/Gate-cse-2001-question-2-25Edge cases par dimag nhi chala query 2 me : <https://gateoverflow.in/1845/Gate-cse-2006-question-67>Didn’t get why x=5000 will matter here !
[**https://gateoverflow.in/1847/Gate-cse-2006-question-69**](https://gateoverflow.in/1847/Gate-cse-2006-question-69)

*[screenshot from a test series or lecture, not copied]*

NOTE : Comma by default means cross product not natural join.
*[screenshots from a test series or lecture, not copied]*
They are asking ki why there is data redundancy but giving ans as properties of 3NF !<https://gateoverflow.in/84054/Gate-cse-1990-question-3-ii> good concepts given in the answer.NOTE : Relation R with an associated set of functional dependencies, F, is decomposed into BCNF. The redundancy (arising out of functional dependencies) in the resulting set of relations is Zero.Here you might think ki answer can be any one between c and d but the crux is “Every BCNF relation is also 3NF trivially”. So the ans is C.
*[screenshot from a test series or lecture, not copied]*

If you don’t read the “Instance” word in the question then you will get wrong answer for sure !
*[screenshot from a test series or lecture, not copied]*

[**https://gateoverflow.in/855/Gate-cse-2002-question-2-25**](https://gateoverflow.in/855/Gate-cse-2002-question-2-25)

Make note of derived functional dependencies too in these type of questions :
*[screenshot from a test series or lecture, not copied]*

[**https://gateoverflow.in/357418/Gate-cse-2021-set-1-question-33**](https://gateoverflow.in/357418/Gate-cse-2021-set-1-question-33)

Here I myself derived the functional dependencies and finded the candidate keys with those dependencies but i had to use the given primary key in the question. Somewhat confusing!
*[screenshots from a test series or lecture, not copied]*
non_key-\> non_key causes Transitive dependency ( pincode -\> city,state ).Check this question, you will get clear idea about solving these type of questions :
*[screenshot from a test series or lecture, not copied]*

**Check this out : <https://gateoverflow.in/3371/Gate-it-2008-question-61>B+ tree insertion : <https://gateoverflow.in/91199/Gate-cse-1989-question-12a>Good question on permutation and combination :** *[screenshot from a test series or lecture, not copied]*

[**https://gateoverflow.in/118640/Gate-cse-2017-set-2-question-44**](https://gateoverflow.in/118640/Gate-cse-2017-set-2-question-44)

*[screenshot from a test series or lecture, not copied]*

This is False.

Generally, physical data independence exists in most databases and file environments where physical details are hidden from the user and applications remain unaware of these details. On the other hand, logical data independence is harder to achieve because of a much stricter requirement - it allows structural and constraint changes without affecting application programs.

Example for Physical data independence: Replacing hard disks with SSDs.

Example for Logical data independence: Some changes on table format, should not change the data residing on the disk.

*[screenshot from a test series or lecture, not copied]*

Inverted file organisation, because of reasons are as follows:

→ An index for each secondary key.

→ An index entry for each distinct value of the secondary key.

→ Exhibits better enquiry performance.

*[screenshot from a test series or lecture, not copied]*

Important question on indexing : <https://gateoverflow.in/2311/Gate-cse-1993-question-14>

*[screenshot from a test series or lecture, not copied]*

**Important :**<https://gateoverflow.in/259/Gate-cse-2008-question-70>

I don't know the meaning of outperform (perform better than.) :

*[screenshot from a test series or lecture, not copied]*

<https://gateoverflow.in/2141/Gate-cse-2011-question-39>

*[screenshot from a test series or lecture, not copied]*

Answer : D

Clustered Index is created on data file whose file recordrds are physically ordered on a non key field which does not have distinct value for each recordLatest question asked on time stamp ordering :<https://gateoverflow.in/118325/Gate-cse-2017-set-1-question-42>Important question :
*[screenshot from a test series or lecture, not copied]*

Ans: A)Checkpoint is a mechanism where all the previous logs are removed from the system and stored permanently in a storage disk. Checkpoint declares a point before which the DBMS was in consistent state, and all the transactions were committed.The recovery system reads the logs backwards from the end to the last checkpoint.It maintains two lists, an undo-list and a redo-list.If the recovery system sees a log with \<Tn, Start\> and \<Tn, Commit\> or just \<Tn, Commit\>, it puts the transaction in the redo-list. (Redo: T2)If the recovery system sees a log with \<Tn, Start\> but no commit or abort log found, it puts the transaction in undo-list. (Undo: T3, T1)
*[screenshot from a test series or lecture, not copied]*

Row level locking provides more concurrency, because different transactions can access different rows in a table / page at same time,Correct Answer: C
*[screenshots from a test series or lecture, not copied]*
Deferred database is different :
*[screenshot from a test series or lecture, not copied]*
