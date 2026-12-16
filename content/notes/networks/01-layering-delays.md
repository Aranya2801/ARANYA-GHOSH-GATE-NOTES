---
title: Layering & Delay Calculations
tags: conceptual, formula, important
time: 2 hrs
papers: CS
summary: OSI vs TCP/IP layers, PDUs and devices, and the four delays (transmission, propagation, queuing, processing) with bandwidth–delay product.
---

# Layering & Delay Calculations

## Layers

| OSI | TCP/IP | PDU | Devices / protocols |
|---|---|---|---|
| Application, Presentation, Session | Application | message | HTTP, DNS, SMTP, FTP |
| Transport | Transport | segment (TCP) / datagram (UDP) | TCP, UDP |
| Network | Internet | packet | IP, ICMP, routers |
| Data link | Link | frame | Ethernet, switches, bridges, ARP* |
| Physical | (Link) | bits | hubs, repeaters |

*ARP is usually placed between network and link.

- Hubs: one collision domain, one broadcast domain.
- Switches: each port is its own collision domain; one broadcast domain.
- Routers: separate broadcast domains.

Encapsulation: each layer adds its header going down; the link layer also adds a trailer (CRC).

## The four delays

$$
T_{\text{trans}} = \frac{L}{B} \qquad T_{\text{prop}} = \frac{d}{v}
$$

- Transmission: time to push $L$ bits onto a link of bandwidth $B$.
- Propagation: time for one bit to travel distance $d$ at speed $v$ (≈ $2 \times 10^8$ m/s in copper/fiber).
- Queuing and processing: usually given or ignored.

> [!WARNING]
> Units. 1 KB in a packet size is usually $1024$ bytes (sometimes 1000 — read the question), and 1 Mbps is $10^6$ bits/s. Bytes vs bits causes more wrong answers here than anything else.

**Store-and-forward** across $k$ links (so $k-1$ routers), one packet: $k \cdot T_{\text{trans}} + \sum T_{\text{prop}}$.

$n$ packets over $k$ links (pipelining): $(k + n - 1)\, T_{\text{trans}} + \sum T_{\text{prop}}$ (equal links, no queuing).

## Bandwidth–delay product

$B \times T_{\text{prop}}$ = number of bits "in flight" on the link. It decides how big a window you need to keep the pipe full (see the flow control note).

$$
a = \frac{T_{\text{prop}}}{T_{\text{trans}}}
$$

shows up in every efficiency formula.

## Quick check

1. A 1000-byte packet over a 1 Mbps link that's 2000 km long ($v = 2\times10^8$ m/s). Total delay?
2. 3 packets of 1000 bits over 2 links of 1 Mbps, propagation negligible. Time to deliver all?

<details>
<summary>Answers</summary>

1. $T_t = 8000 / 10^6 = 8$ ms; $T_p = 2\times10^6 / 2\times10^8 = 10$ ms. Total 18 ms.
2. $(2 + 3 - 1) \times 1$ ms $= 4$ ms.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Computer Networks page](https://gateoverflow.in/subject/computer-networks). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
