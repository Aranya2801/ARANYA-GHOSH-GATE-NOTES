# Operating Systems

## Scheduling

| Quantity | Formula |
|---|---|
| Turnaround time | completion − arrival |
| Waiting time | turnaround − burst |
| Response time | first run − arrival |
| Exponential averaging | $\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$ |
| CPU utilization with $n$ processes, I/O fraction $p$ | $1 - p^n$ |

## Deadlock

| Quantity | Formula |
|---|---|
| Banker's need | Need = Max − Allocation |
| Safe state | some order where each $\text{Need}_i \le \text{Work}$, then $\text{Work} \mathrel{+}= \text{Allocation}_i$ |
| No deadlock guaranteed ($n$ processes, max $k$ each) | $R \ge n(k-1) + 1$ |

## Memory

| Quantity | Formula |
|---|---|
| Page-table entries | $2^{\text{logical bits} - \text{offset bits}}$ |
| Levels of paging | $\lceil \text{page-number bits} / \log_2(\text{PTEs per page}) \rceil$ |
| EAT with TLB (1-level) | $h(t + m) + (1-h)(t + 2m)$ |
| EAT with page faults | $(1-p)m + p \cdot s$ |
| Belady's anomaly | possible with FIFO, never with LRU/OPT |

## Disk & files

| Quantity | Formula |
|---|---|
| Access time | seek + rotational latency + transfer |
| Average rotational latency | half a rotation $= 30/\text{RPM}$ s |
| Inode max file size | $(D + k + k^2 + k^3) \times B$, $k = B/\text{pointer size}$ |
| Bitmap size | (number of blocks) bits |

## Processes

| Fact | Value |
|---|---|
| $n$ sequential `fork()` calls | $2^n$ processes ($2^n - 1$ children) |
| Semaphore after $P$ waits and $V$ signals | $S_0 - P + V$ |
