---
title: IP Addressing, Subnetting & IPv4
tags: important, pyq, formula
time: 3 hrs
papers: CS
summary: Classful vs CIDR, subnet masks, hosts per subnet, supernetting, longest-prefix matching, the IPv4 header, fragmentation, NAT and ICMP.
---

# IP Addressing, Subnetting & IPv4

## CIDR basics

A prefix $/n$ leaves $32 - n$ host bits.

- Addresses in the block: $2^{32-n}$
- Usable hosts: $2^{32-n} - 2$ (network address and broadcast are reserved; /31 and /32 are special cases)
- Network address: IP AND mask. Broadcast: network address with all host bits set to 1.

Example: `172.16.45.200/20`. The mask is `255.255.240.0`. Third octet 45 = `0010 1101`; keep the top 4 bits → `0010 0000` = 32.

- Network: `172.16.32.0`
- Broadcast: `172.16.47.255`
- Usable hosts: $2^{12} - 2 = 4094$

Shortcut: block size in the "interesting" octet is $256 - \text{mask octet}$ (here $256 - 240 = 16$), so networks start at 0, 16, 32, 48… and 45 falls in the block starting at 32.

## Classful (still asked occasionally)

| Class | First bits | Range of first octet | Default mask |
|---|---|---|---|
| A | 0 | 0–127 | /8 |
| B | 10 | 128–191 | /16 |
| C | 110 | 192–223 | /24 |
| D (multicast) | 1110 | 224–239 | – |
| E | 1111 | 240–255 | – |

Private ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Loopback: `127.0.0.0/8`.

## Subnetting

Borrowing $s$ bits from the host part gives $2^s$ subnets, each with $2^{h-s} - 2$ hosts.

**Variable-length (VLSM):** allocate the largest subnets first so they stay aligned. A subnet of size $2^k$ must start at a multiple of $2^k$.

**Supernetting / aggregation:** contiguous blocks can be merged if they're aligned. `200.1.4.0/24` through `200.1.7.0/24` → `200.1.4.0/22` (4 is a multiple of 4). But `200.1.5.0/24` to `200.1.8.0/24` can't be a single /22.

## Longest prefix match

A router picks the **most specific** matching entry. With routes `10.0.0.0/8 → A`, `10.1.0.0/16 → B`, `10.1.2.0/24 → C`, the address `10.1.2.5` goes to C, and `10.1.3.5` goes to B.

## IPv4 header

20 bytes minimum, 60 max (`HLEN` field counts 4-byte words, so a value of 5 means 20 bytes).

Fields to know: version, HLEN, total length (16 bits → max 65,535 bytes), identification, flags (DF, MF), fragment offset (in **8-byte units**), TTL, protocol (6 = TCP, 17 = UDP, 1 = ICMP), header checksum (recomputed at every hop since TTL changes), source, destination.

## Fragmentation

Each fragment's data length (except the last) must be a multiple of 8. With MTU $M$ and a 20-byte header, max data per fragment = $\lfloor (M - 20)/8 \rfloor \times 8$.

Example: a 4000-byte datagram (20 header + 3980 data) through an MTU of 1500.

- Data per fragment: 1480.
- Fragments: 1480, 1480, 1020 bytes of data.
- Offsets: 0, 185, 370 (= 1480/8, 2960/8).
- MF: 1, 1, 0.

Reassembly happens only at the destination. IPv6 routers don't fragment at all.

## NAT, DHCP, ICMP

- **NAT:** many private hosts share one public IP; the router rewrites addresses and ports.
- **DHCP:** client gets an IP via DISCOVER → OFFER → REQUEST → ACK (UDP, ports 67/68).
- **ICMP:** error reporting and diagnostics. `ping` uses echo request/reply. `traceroute` sends packets with TTL 1, 2, 3… and listens for "time exceeded".

## Quick check

1. How many usable hosts in a /27?
2. `192.168.10.77/26` — network and broadcast address?
3. A 2400-byte datagram (20-byte header) through MTU 1000. Number of fragments and the last fragment's offset?

<details>
<summary>Answers</summary>

1. $2^5 - 2 = 30$.
2. Block size 64: network `192.168.10.64`, broadcast `192.168.10.127`.
3. Data 2380; per fragment 976. Fragments: 976, 976, 428 → 3 fragments, last offset $1952 / 8 = 244$.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Computer Networks page](https://gateoverflow.in/subject/computer-networks). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
