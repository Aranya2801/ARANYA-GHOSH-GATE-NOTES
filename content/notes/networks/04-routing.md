---
title: Routing
tags: pyq, conceptual
time: 2 hrs
papers: CS
summary: Distance vector (Bellman–Ford, count-to-infinity, split horizon), link state (flooding + Dijkstra), RIP vs OSPF vs BGP.
---

# Routing

## Distance vector

Each router keeps a vector of its best known cost to every destination and periodically sends it to neighbours. On receiving neighbour $v$'s vector:

$$
D_x(y) = \min_{v \in \text{neighbours}} \big( c(x, v) + D_v(y) \big)
$$

That's distributed Bellman–Ford. Only neighbours talk to each other.

**Count-to-infinity:** good news travels fast, bad news travels slowly. If a link fails, two routers can keep advertising stale routes to each other and increase the cost by one each round until it reaches "infinity" (16 in RIP).

Fixes:

- **Split horizon:** don't advertise a route back to the neighbour you learned it from.
- **Poison reverse:** advertise it back with cost ∞.
- Neither fully fixes loops involving three or more routers.

**RIP:** distance vector, metric = hop count, max 15 (16 = unreachable), updates every 30 s, runs over UDP port 520.

## Link state

1. Each router discovers its neighbours and link costs.
2. It floods a link-state packet (LSP) to **every** router in the area.
3. Every router builds the full topology and runs **Dijkstra** locally.

- Converges faster, no count-to-infinity, but more memory/CPU and flooding overhead.
- **OSPF:** link state, runs directly over IP (protocol 89), supports areas and arbitrary costs.

## DV vs LS

| | Distance vector | Link state |
|---|---|---|
| Knowledge | only neighbours' vectors | full topology |
| Algorithm | Bellman–Ford | Dijkstra |
| Messages | to neighbours only | flooded to all |
| Convergence | slow, possible loops | fast |
| Example | RIP | OSPF, IS-IS |

## Inter-domain: BGP

Between autonomous systems. **Path vector**: advertisements carry the full AS path, so loops are detected by checking whether your own AS is already in the path. Policy-driven rather than shortest-path. Runs over TCP port 179.

## Worked DV example

Router A has neighbours B (cost 2) and C (cost 5). B advertises: D at 4. C advertises: D at 1.

$D_A(D) = \min(2 + 4,\ 5 + 1) = 6$ — a tie, either next hop works.

If B later advertises D at 1, A updates to $\min(3, 6) = 3$ via B.

## Quick check

1. Which algorithm does each router run locally in link-state routing?
2. Maximum hop count of a reachable destination in RIP?
3. Which protocol uses TCP: RIP, OSPF, BGP?

<details>
<summary>Answers</summary>

1. Dijkstra.
2. 15.
3. BGP.

</details>

## Previous-year questions

GATE Overflow keeps every past GATE question with discussed solutions, sorted by topic on its [Computer Networks page](https://gateoverflow.in/subject/computer-networks). The free topic-wise PYQ books are linked on the [Past papers](#/papers) page.
