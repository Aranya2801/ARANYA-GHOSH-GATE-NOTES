# Practice — Operating Systems

## Q1 · NAT · 2 marks · CPU Scheduling
Processes P1, P2, P3, P4 arrive at times 0, 1, 2, 3 with burst times 8, 4, 9, 5. Under SRTF (preemptive SJF), what is the average waiting time?

**Answer:** 6.5

**Solution:** Gantt chart: P1 0–1, P2 1–5, P4 5–10, P1 10–17, P3 17–26. Waiting = completion − arrival − burst: P1 $17 - 0 - 8 = 9$, P2 $5 - 1 - 4 = 0$, P3 $26 - 2 - 9 = 15$, P4 $10 - 3 - 5 = 2$. Average $26/4 = 6.5$.

## Q2 · NAT · 1 mark · Processes & Threads
How many times is "x" printed?

```c
int main() {
    fork();
    fork();
    fork();
    printf("x\n");
}
```

**Answer:** 8

**Solution:** Each `fork()` doubles the number of processes: $2^3 = 8$ processes each print once.

## Q3 · NAT · 2 marks · Deadlocks
Five processes each need at most 4 instances of a resource. What is the minimum number of instances that guarantees the system can never deadlock?

**Answer:** 16

**Solution:** $n(k - 1) + 1 = 5 \times 3 + 1 = 16$. With 15, every process could hold 3 and wait forever.

## Q4 · NAT · 2 marks · Memory Management & Virtual Memory
A system uses a TLB with hit ratio 0.9, TLB access time 10 ns, memory access time 100 ns, and a single-level page table. What is the effective memory access time in ns?

**Answer:** 120

**Solution:** Hit: $10 + 100 = 110$. Miss: $10 + 100 + 100 = 210$. EAT $= 0.9(110) + 0.1(210) = 99 + 21 = 120$ ns.

## Q5 · NAT · 2 marks · Memory Management & Virtual Memory
With 3 frames and LRU replacement, how many page faults occur for the reference string `7 0 1 2 0 3 0 4 2 3 0 3 2`?

**Answer:** 9

**Solution:** Faults on 7, 0, 1, 2, 3, 4, 2, 3, 0 — nine in total. The hits are the second 0, the third 0, the second-to-last 3 and the last 2.

## Q6 · MCQ · 1 mark · Synchronization
In the bounded-buffer producer–consumer solution with semaphores `mutex`, `empty` and `full`, swapping `wait(empty)` and `wait(mutex)` in the producer can cause

- (A) a race condition on the buffer
- (B) deadlock
- (C) starvation of consumers only
- (D) no problem

**Answer:** B

**Solution:** If the buffer is full, the producer acquires `mutex` and then blocks on `empty`. The consumer then blocks on `mutex` and can never free a slot.

## Q7 · NAT · 2 marks · File Systems & Disk Scheduling
A disk head is at cylinder 53. Requests: 98, 183, 37, 122, 14, 124, 65, 67. What is the total head movement under SSTF?

**Answer:** 236

**Solution:** Order: 65, 67, 37, 14, 98, 122, 124, 183. Movement: $12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236$.
