---
title: Data Link Layer — Framing, Errors, Flow Control, MAC
tags: important, pyq, formula
time: 3–4 hrs
papers: CS
summary: Bit/byte stuffing, CRC by hand, Hamming distance, stop-and-wait / Go-Back-N / Selective Repeat efficiency and sequence numbers, CSMA/CD minimum frame size, Ethernet.
---

# Data Link Layer

## Framing

- **Byte stuffing:** escape any FLAG or ESC byte in the data by preceding it with ESC.
- **Bit stuffing** (HDLC, flag `01111110`): after five consecutive 1s in the data, insert a 0. The receiver removes a 0 after five 1s.

## Error detection and correction

**Hamming distance** $d_{\min}$ of a code:

- detect up to $d_{\min} - 1$ errors
- correct up to $\lfloor (d_{\min} - 1)/2 \rfloor$ errors

**Hamming code** for $m$ data bits needs $r$ check bits with $2^r \ge m + r + 1$. For 7 data bits, $r = 4$.

**Parity:** single parity detects all odd numbers of bit errors. 2-D parity can correct a single-bit error.

**CRC:** with generator of degree $r$, append $r$ zeros, divide (XOR, no carries), append the remainder.

Example: data `1101011011`, generator `10011` ($x^4 + x + 1$). Append 4 zeros, divide → remainder `1110`. Transmitted: `11010110111110`.

CRC with $r$ check bits detects all burst errors of length $\le r$, and all odd-bit errors if the generator has $(x + 1)$ as a factor.

## Flow control

Let $a = T_p / T_t$.

| Protocol | Sender window | Receiver window | Efficiency (no errors) | Sequence numbers needed |
|---|---|---|---|---|
| Stop-and-wait | 1 | 1 | $\dfrac{1}{1 + 2a}$ | 2 (1 bit) |
| Go-Back-N | $N$ | 1 | $\min\left(1, \dfrac{N}{1 + 2a}\right)$ | $\ge N + 1$ |
| Selective Repeat | $N$ | $N$ | $\min\left(1, \dfrac{N}{1 + 2a}\right)$ | $\ge 2N$ |

- With $k$ sequence-number bits: GBN window $\le 2^k - 1$; SR window $\le 2^{k-1}$.
- Window needed for 100% utilization: $N \ge 1 + 2a$. Bits needed: $\lceil \log_2(1 + 2a) \rceil$ for GBN (SR needs one more).
- Throughput = efficiency × bandwidth.
- On a loss, GBN retransmits the lost frame and everything after it; SR only the lost one.

Example: 1 Mbps link, 1000-bit frames, 20 ms one-way propagation. $T_t = 1$ ms, $a = 20$. Stop-and-wait efficiency $= 1/41 \approx 2.4\%$. To saturate: $N \ge 41$, so 6 sequence bits for GBN.

## Multiple access

**ALOHA**

- Pure: $S = G e^{-2G}$, max $1/(2e) \approx 18.4\%$ at $G = 0.5$. Vulnerable period $2T_t$.
- Slotted: $S = G e^{-G}$, max $1/e \approx 36.8\%$ at $G = 1$.

**CSMA/CD** (classic Ethernet): the sender must still be transmitting when the collision signal comes back, so

$$
T_t \ge 2 T_p \quad\Rightarrow\quad L_{\min} = 2 \cdot B \cdot \frac{d}{v}
$$

Efficiency $\approx \dfrac{1}{1 + 6.44a}$. For 10 Mbps Ethernet the minimum frame is 64 bytes.

After the $n$-th collision, **binary exponential backoff** waits $K$ slots with $K$ uniform in $\{0, \dots, 2^{\min(n,10)} - 1\}$.

**CSMA/CA** (Wi-Fi): avoid collisions (RTS/CTS, random backoff) because a wireless node can't detect collisions while sending.

**Token passing:** no collisions; efficiency depends on token rotation.

## Ethernet and switching

- MAC addresses are 48 bits. Broadcast: `FF:FF:FF:FF:FF:FF`.
- Frame payload 46–1500 bytes (min 64 bytes total, max 1518).
- Switches learn the source MAC → port mapping and forward or flood.
- **ARP** maps an IP to a MAC within a LAN (request is broadcast, reply is unicast). To reach a host on another network, ARP for the gateway's MAC.

## Quick check

1. $d_{\min} = 5$. How many errors can be detected? corrected?
2. 3-bit sequence numbers. Max window for GBN and SR?
3. Pure ALOHA, frame time 1 ms, 500 frames/s offered. Throughput?

<details>
<summary>Answers</summary>

1. Detect 4, correct 2.
2. GBN 7, SR 4.
3. $G = 0.5$, $S = 0.5 e^{-1} \approx 0.184$ → about 184 frames/s.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Computer Networks page](https://gateoverflow.in/subject/computer-networks). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
