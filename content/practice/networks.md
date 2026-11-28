# Practice — Computer Networks

## Q1 · NAT · 2 marks · Data Link Layer — Framing, Errors, Flow Control, MAC
A 1 Mbps link has 1000-bit frames and a one-way propagation delay of 20 ms. What is the minimum sender window (in frames) for Go-Back-N to achieve 100% utilization?

**Answer:** 41

**Solution:** $T_t = 1$ ms, $a = T_p / T_t = 20$. Need $N \ge 1 + 2a = 41$.

## Q2 · NAT · 1 mark · IP Addressing, Subnetting & IPv4
How many usable host addresses are in the block `10.10.8.0/21`?

**Answer:** 2046

**Solution:** $32 - 21 = 11$ host bits: $2^{11} - 2 = 2046$.

## Q3 · MCQ · 1 mark · IP Addressing, Subnetting & IPv4
What is the broadcast address of the subnet containing `192.168.10.77/26`?

- (A) 192.168.10.63
- (B) 192.168.10.127
- (C) 192.168.10.255
- (D) 192.168.10.95

**Answer:** B

**Solution:** /26 gives blocks of 64: 0, 64, 128, 192. 77 is in 64–127, so the broadcast is `.127`.

## Q4 · NAT · 2 marks · Transport Layer — TCP & UDP
TCP slow start begins with `cwnd` = 1 MSS and `ssthresh` = 16 MSS. There are no losses. What is `cwnd` (in MSS) at the start of the 7th RTT?

**Answer:** 18

**Solution:** Slow start: 1, 2, 4, 8, 16 at the starts of RTTs 1–5. Then congestion avoidance adds 1 per RTT: 17 at RTT 6, 18 at RTT 7.

## Q5 · NAT · 2 marks · Data Link Layer — Framing, Errors, Flow Control, MAC
CSMA/CD network: 10 Mbps, cable length 2 km, signal speed $2 \times 10^8$ m/s. What is the minimum frame size in bits?

**Answer:** 200

**Solution:** $T_p = 2000 / (2\times10^8) = 10\ \mu s$. Need $T_t \ge 2T_p = 20\ \mu s$, so $L \ge 10^7 \times 20 \times 10^{-6} = 200$ bits.

## Q6 · NAT · 1 mark · Application Layer
A web page has an HTML file and 4 embedded images on the same server. Using persistent HTTP **without** pipelining, how many RTTs are needed to fetch everything (ignore transmission time and DNS)?

**Answer:** 6

**Solution:** 1 RTT for TCP setup + 1 for the HTML + 1 per image $= 2 + 4 = 6$.

## Q7 · MCQ · 1 mark · Routing
The count-to-infinity problem is associated with

- (A) link-state routing
- (B) distance-vector routing
- (C) BGP path-vector routing
- (D) static routing

**Answer:** B

**Solution:** Distance-vector routers only know neighbours' estimates, so after a failure two routers can keep advertising stale routes to each other.
