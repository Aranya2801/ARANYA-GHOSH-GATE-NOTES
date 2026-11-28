# Computer Networks

## Delays & efficiency

| Quantity | Formula |
|---|---|
| Transmission | $L/B$ |
| Propagation | $d/v$ |
| $a$ | $T_p/T_t$ |
| Stop-and-wait efficiency | $1/(1 + 2a)$ |
| GBN / SR efficiency | $\min(1, N/(1 + 2a))$ |
| Window for full utilization | $N \ge 1 + 2a$ |
| GBN / SR max window ($k$ bits) | $2^k - 1$ / $2^{k-1}$ |
| Store-and-forward, $n$ packets, $k$ hops | $(k + n - 1)T_t + \sum T_p$ |

## Error control

| Quantity | Formula |
|---|---|
| Detect / correct | $d_{\min} - 1$ / $\lfloor (d_{\min}-1)/2 \rfloor$ |
| Hamming check bits | $2^r \ge m + r + 1$ |
| CRC with degree-$r$ generator | detects bursts of length $\le r$ |

## MAC

| Quantity | Formula |
|---|---|
| Pure ALOHA | $S = Ge^{-2G}$, max $1/2e \approx 0.184$ |
| Slotted ALOHA | $S = Ge^{-G}$, max $1/e \approx 0.368$ |
| CSMA/CD min frame | $L \ge 2B \cdot d/v$ |
| CSMA/CD efficiency | $\approx 1/(1 + 6.44a)$ |

## IP

| Quantity | Formula |
|---|---|
| Hosts in /$n$ | $2^{32-n} - 2$ |
| Block size in mask octet | $256 - \text{mask octet}$ |
| Fragment data size | multiple of 8, $\le \lfloor (MTU - 20)/8 \rfloor \times 8$ |
| Fragment offset | bytes before / 8 |

## TCP

| Quantity | Formula |
|---|---|
| Throughput bound | window / RTT |
| Sequence wrap time | $2^{32}/B$ (bytes/s) |
| Timeout | EstimatedRTT + 4·DevRTT |
| Slow start | cwnd doubles per RTT until ssthresh |
| Timeout event | ssthresh = cwnd/2, cwnd = 1 |
| 3 dup ACKs (Reno) | ssthresh = cwnd/2, cwnd = ssthresh |

## HTTP

| Mode | RTTs for base + $n$ objects |
|---|---|
| Non-persistent serial | $2(n + 1)$ |
| Persistent, no pipelining | $2 + n$ |
| Persistent, pipelined | $3$ |
