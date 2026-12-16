---
title: Application Layer
tags: conceptual
time: 1.5 hrs
papers: CS
summary: DNS resolution and caching, HTTP persistent vs non-persistent connections and RTT counting, SMTP/POP3/IMAP, FTP and the well-known ports.
---

# Application Layer

## DNS

Maps names to IP addresses. Hierarchy: root → TLD (`.com`, `.in`) → authoritative servers.

- **Recursive query:** the client asks the local resolver, which does all the work.
- **Iterative query:** each server replies with a referral ("ask this server next").
- Typically: host → local resolver is recursive, resolver → root/TLD/authoritative is iterative.
- Uses **UDP port 53** for normal queries; TCP for zone transfers and large responses.
- Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail server), NS (name server), PTR (reverse lookup).
- Caching with TTL is why most lookups never go to the root.

## HTTP

Stateless request/response over TCP (port 80, HTTPS 443). Statefulness comes from cookies.

Methods: GET, POST, PUT, DELETE, HEAD. Status codes: 2xx success, 3xx redirect, 4xx client error (404), 5xx server error.

### RTT counting

A page with a base HTML file and $n$ embedded objects. Ignore transmission time.

| Mode | Total time |
|---|---|
| Non-persistent, serial | $2(n + 1)$ RTT — each object: 1 RTT for TCP setup + 1 RTT for request/response |
| Non-persistent, $p$ parallel connections | $2 + 2\lceil n/p \rceil$ RTT |
| Persistent, no pipelining | $2 + n$ RTT |
| Persistent with pipelining | $2 + 1 = 3$ RTT |

Add a DNS lookup on top if the question says the name isn't cached.

HTTP/1.1 made persistent connections the default. HTTP/2 multiplexes streams over one TCP connection; HTTP/3 runs over QUIC (UDP).

## Email

- **SMTP** (port 25): push mail from client to server and server to server. 7-bit ASCII; MIME for attachments.
- **POP3** (110): download, usually delete from server.
- **IMAP** (143): mail stays on the server, supports folders, multiple devices.
- Webmail: browser → server over HTTP; server → server still SMTP.

## FTP

Two TCP connections: **control** on port 21 (persistent for the session, out-of-band) and **data** on port 20 (one per file transfer). It keeps state (current directory, login).

## Quick check

1. A page has 5 images. Persistent HTTP without pipelining. Total RTTs (ignoring DNS)?
2. Which DNS record identifies the mail server for a domain?
3. Which protocol is stateful: HTTP or FTP?

<details>
<summary>Answers</summary>

1. $2 + 5 = 7$.
2. MX.
3. FTP.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Computer Networks page](https://gateoverflow.in/subject/computer-networks). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
