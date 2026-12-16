---
title: Transport Layer — TCP & UDP
tags: important, pyq, formula
time: 3 hrs
papers: CS
summary: UDP vs TCP, the TCP header, three-way handshake and teardown, sequence number wraparound, flow control, congestion control (slow start, AIMD, Tahoe vs Reno) and timeouts.
---

# Transport Layer — TCP & UDP

## UDP

Connectionless, unreliable, no ordering, no congestion control. 8-byte header: source port, destination port, length, checksum. Used for DNS, DHCP, streaming, and anything that wants low latency.

## TCP header

20–60 bytes. Sequence number (32 bits) counts **bytes**, not segments. Acknowledgement number = next byte expected (cumulative). Header length is in 4-byte words. Flags: SYN, ACK, FIN, RST, PSH, URG. Window (16 bits; up to 1 GB with the window-scale option).

## Connection management

**Three-way handshake:**

```
client → SYN, seq = x
server → SYN+ACK, seq = y, ack = x + 1
client → ACK, ack = y + 1
```

SYN and FIN each consume one sequence number even though they carry no data.

**Teardown:** FIN → ACK, FIN → ACK (four segments, or three if the middle two are combined). The side that closes first waits in **TIME_WAIT** for $2 \times$ MSL to absorb stray segments.

## Sequence number wraparound

With bandwidth $B$ bytes/s, the 32-bit sequence space wraps in $2^{32}/B$ seconds. At 1 Gbps ($1.25 \times 10^8$ B/s) that's about 34 s, which is why high-speed TCP uses timestamps (PAWS).

Minimum sequence number bits so no wrap within lifetime $T$: $\lceil \log_2 (B \cdot T) \rceil$.

## Flow control

The receiver advertises `rwnd` (free buffer space). The sender keeps `unacked bytes ≤ min(rwnd, cwnd)`.

Max throughput with window $W$: $W / \text{RTT}$. A 64 KB window over a 100 ms RTT caps you at about 5.2 Mbps no matter the link speed.

## Congestion control

- **Slow start:** `cwnd` starts at 1 MSS and **doubles every RTT** (+1 MSS per ACK) until it reaches `ssthresh`.
- **Congestion avoidance:** above `ssthresh`, `cwnd` grows by 1 MSS per RTT (additive increase).
- **Timeout:** `ssthresh = cwnd / 2`, `cwnd = 1`, back to slow start.
- **3 duplicate ACKs:**
  - Tahoe: same as a timeout (`cwnd = 1`).
  - Reno: fast retransmit + fast recovery: `ssthresh = cwnd / 2`, `cwnd = ssthresh` (+3), continue in congestion avoidance.

### Worked example

`ssthresh` = 8 MSS, `cwnd` starts at 1. Values at the start of each RTT:

| RTT | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| cwnd | 1 | 2 | 4 | 8 | 9 | 10 | 11 |

Slow start reaches 8 at the start of RTT 4, then linear growth. If a timeout happens when `cwnd = 12`, the new `ssthresh` is 6 and `cwnd` restarts at 1.

> [!NOTE]
> When `ssthresh` isn't a power of two, conventions differ. With `ssthresh = 10`, most answer keys go 1, 2, 4, 8, **10**, 11, 12 — doubling is capped at `ssthresh`. Some questions let it overshoot to 16 instead. Check what the question says.

## Timeout estimation

$$
\text{EstimatedRTT} = (1 - \alpha)\,\text{EstimatedRTT} + \alpha\,\text{SampleRTT} \quad (\alpha = 0.125)
$$

$$
\text{DevRTT} = (1 - \beta)\,\text{DevRTT} + \beta\,|\text{SampleRTT} - \text{EstimatedRTT}| \quad (\beta = 0.25)
$$

$$
\text{Timeout} = \text{EstimatedRTT} + 4 \cdot \text{DevRTT}
$$

Karn's algorithm: don't take RTT samples from retransmitted segments; double the timeout after each retransmission.

## Ports and sockets

A TCP connection is identified by the 4-tuple (src IP, src port, dst IP, dst port). Well-known ports: HTTP 80, HTTPS 443, SSH 22, FTP 20/21, SMTP 25, DNS 53, DHCP 67/68.

## Quick check

1. A TCP segment has sequence number 1000 and carries 500 bytes. What ACK does the receiver send?
2. `cwnd` is 16 MSS and three duplicate ACKs arrive. New `cwnd` and `ssthresh` under Reno?
3. Window 32 KB, RTT 50 ms. Max throughput?

<details>
<summary>Answers</summary>

1. 1500.
2. `ssthresh = 8`, `cwnd = 8` (11 if you include the +3 inflation).
3. $32768 \times 8 / 0.05 \approx 5.24$ Mbps.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Computer Networks page](https://gateoverflow.in/subject/computer-networks). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
