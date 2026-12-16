---
title: Computer networks short notes (handwritten, digital copy)
subject: Computer networks
papers: [CS]
author: Anjali Chauhan (GATE CS AIR 13), shared with permission
pages: 28
transcribed: 2026-12-16
---

# Computer networks short notes

> Handwritten by **Anjali Chauhan** (GATE CS AIR 13) and shared here with her permission. Her free resources: [YouTube](https://www.youtube.com/@anjc24) · [LinkedIn](https://www.linkedin.com/in/anjali-chauhan24/) · [GATE CSE free resources sheet](https://docs.google.com/spreadsheets/d/1As59CVH3AVzfKhK0t_Aw3rmF6RY9i2E-e0q2r349LwA/edit). Typed up by Aranya Ghosh.

Typed copy of Anjali's 28-page handwritten computer networks notebook. The scanned pages are in [`pages/`](pages/). Diagrams are described in words. Where the notebook has a slip, the line stays and a "Transcriber's note" follows it. There is also a typeset [PDF](computer-networks-short-notes.pdf) and a [Word copy](computer-networks-short-notes.docx) of this page.

## Classless addressing

*(page 1)*

Block: a group of IP addresses, written $x.y.z.w/n$, where $x.y.z.w$ is the IP address and $n$ the mask.

Example: 201.55.89.99/26. The mask has 26 ones and 6 zeros.

Properties of classless addressing:

1. The addresses of a block are contiguous.
2. The first address of a block must be exactly divisible by the number of addresses in the block.

## Delays and efficiency

- Transmission time = data size / bandwidth
- Propagation time = length of cable / velocity in the medium
- Efficiency or % link utilization $=\frac{TT}{TT+2\cdot PT}\times100\%$, i.e. $\eta=\frac{1}{1+2a}$ with $a=\frac{T_p}{T_t}$
- Throughput $=\frac{\text{data size}}{TT+2\cdot PT}=\text{B.W}\times\eta$

## Switching

Circuit switching: each packet has the entire path address given by the source.

- Phases: connection establishment, data transfer, connection release.
- Congestion can happen in the connection establishment phase.
- *(page 2)* Not fault tolerant.
- Reliable, because the path is connected.
- Preferred for sending long messages.
- Circuit switching is slow.

Packet switching: each packet has the destination address, and the router forwards it on the best path at that instant.

- Store and forward technique.
- Congestion can happen during the data transfer phase.
- Fault tolerant: when a link is broken, packets can be diverted via other paths.
- Unreliable, because the router only forwards data to the next hop and data may be lost.
- Preferred for sending small messages.
- Packet switching is fast.

Message switching: also store and forward like packet switching, but the router stores all the packets and forwards only once all of them are stored, i.e. it forwards a complete message.

Virtual circuit switching:

- Every link in VCS has a VCI number, treated as a local address.
- The VCI number of every link is given during the setup phase.
- Every switch table is updated with incoming and outgoing VCI numbers and port numbers.
- During data transmission, all packets follow the same path given by the VCI numbers.
- *(page 3)* The VCI number of every packet changes as it moves from one link to the next; the switches or routers do this update.

## Network devices

1. Repeater: operates at the physical layer.
   - Regenerates the signal over the same network before the signal becomes too weak or corrupted.
2. Hub: a multiport repeater.
   - Connects multiple wires coming from different branches.
   - Can't filter data.
3. Bridge: operates at the data link layer.
   - Filters content by reading the MAC addresses of source and destination.
   - Interconnects two LANs working on the same protocol.
   - A 2-port device.
4. Switch: a DLL device.
   - A multiport bridge with a buffer and a design that boosts its efficiency (a large number of ports means less traffic) and performance.
   - Can do error checking before forwarding data.
5. Routers: network layer devices.
   - Like switches, but route data packets based on their IP addresses.
   - Connect LANs and WANs together.
6. *(page 4)* Gateway: a passage connecting two networks that may work on different networking models.
   - More complex than switches or routers.
   - Also called protocol converters.
7. NIC (network interface card):
   - Connects the computer to the network.
   - Installed in the computer to set up a LAN.
   - Works at both the physical and DLL layers.

Collision domain: the place or area where collisions are confined.

- A hub is not a collision domain separator.
- A switch is a collision domain separator.

Broadcast domain: the place or area where a broadcast is confined.

- By default, a switch is not a broadcast domain separator.

Trunk link: cable between two switches. Access link: cable between a switch and a computer.

Virtual LAN:

- If a LAN is converted to VLANs, the switch acts as a broadcast domain separator.
- If a switch has $n$ ports, at most $n$ broadcast domains (or $n$ VLANs) can be designed.

## Bus topology

*(page 5)*

Standard Ethernet: 10Base2 has BW = 10 Mbps and length = 200 m; 10Base5 has BW = 10 Mbps and length = 500 m.

Signal-to-noise ratio $=\log_{10}\frac{\text{signal power}}{\text{noise power}}$ bels $=10\log_{10}\left(\frac{S_P}{N_P}\right)$ decibels.

## OSI model

| Layer | Data unit | Job |
|---|---|---|
| Application | message | application services like HTTP, FTP, SMTP, DNS |
| Presentation | message | syntax and semantics of data |
| Session | message | dialog control and session management |
| Transport | segment, datagram | flow control, error control, segmentation |
| Network | packet | routing, IP addressing, traffic shaping |
| Data link | frame | flow control, error control, access control |
| Physical | bits | physical and electrical properties of the cable |

Flow and error control in the DLL is local (within the LAN only), whereas in the transport layer it's end to end, across the internet.

## Data link layer

*(page 6)*

### Flow control policies

1. Stop-and-wait ARQ (automatic repeat request)
   - Individual frames and individual acknowledgements.
   - In all sliding window protocols: max sender window + max receiver window = number of distinct sequence numbers.
   - If the probability of a frame arriving safely is $Q$, the mean number of transmissions of a frame $=\frac{1}{Q}$.
2. Go-Back-N ARQ
   - Supports cumulative frames and cumulative ack. $\eta=\frac{N}{1+2a}$, where $N$ = sender window size.
   - Outstanding frames are frames sent on the channel and waiting for their status or ack.
   - With $m$ bits in the sequence number: $SWS<2^m$, $SWS_\text{max}=2^m-1$, $m=\log_2(SWS_\text{max}+1)$.
   - Supports both individual and cumulative ack.
   - Accepts in-order frames only.
3. Selective repeat ARQ
   - The sender needs searching logic and the receiver needs sorting logic.
   - Supports individual ack.
   - Fewer retransmissions.
   - $SWS\le2^{m-1}$, $S_\text{max}=2^{m-1}$, so $m=1+\log_2SWS_\text{max}$.
   - *(page 7)* If the max sequence number in selective repeat is $K$ (numbers $0,1,2,\dots,K$), the max sender window size $=\frac{K+1}{2}$.

### Error correction

Hamming code: data + parity bits = codeword.

Example: message (data) = 10011010. Positions 1–12 are $P_1\ P_2\ 1\ P_4\ 0\ 0\ 1\ P_8\ 1\ 0\ 1\ 0$.

| Parity | Positions checked | Bits | Value |
|---|---|---|---|
| $P_1$ | 1, 3, 5, 7, 9, 11 | _ 1 0 1 1 1 | $P_1=0$ |
| $P_2$ | 2, 3, 6, 7, 10, 11 | _ 1 0 1 0 1 | $P_2=1$ |
| $P_4$ | 4, 5, 6, 7, 12 | _ 0 0 1 0 | $P_4=1$ |
| $P_8$ | 8, 9, 10, 11, 12 | _ 1 0 1 0 | $P_8=0$ |

Codeword = 011100101010.

- If $P_2$ and $P_8$ mismatch in the received codeword, then $2+8$ = the 10th bit has the error.
- Hamming code can correct single-bit errors. If noise modifies more than one bit, Hamming code can't correct it.

Hamming distance: the number of bits that differ between two valid codewords.

- To detect $d$ errors, the minimum Hamming distance should be $d+1$.
- *(page 8)* The drawback of the parity scheme: it only works for an odd number of errors; an even number of errors can't be detected.

Checksum + data = codeword.

- If noise modifies data bits: detected.
- If noise modifies checksum bits: detected.
- Vertical bit errors: can't be detected.

CRC (cyclic redundancy code):

- The LAN standard for detecting errors.
- Can detect odd, even and vertical bit errors.
- If the generator has $n$ bits, then $n-1$ padding bits are attached to the data.
- To correct $d$ errors, the minimum Hamming distance should be $2d+1$.
- Example: message $M$ = 1010001101, divisor $=x^5+x^4+x^2+1$ = 110101. Append $6-1=5$ extra zeros: 1010001101 00000, then divide.

### HDLC (high-level data link control)

Frame format: | FLAG (1 byte) | Address (1 byte) | Control field (1 byte) | Data (from the network layer) | FCS (4 bytes, frame check sequence, CRC) | FLAG (1 byte) |

Control field:

- starts with 0 → information frame
- starts with 10 → supervisory frame (+ve, −ve ack)
- starts with 11 → unnumbered frame (connection release and connection establishment)

## MAC (medium access control)

*(page 9)*

### Pure ALOHA

Any station that has data can transmit immediately.

- Once a station learns about a collision, it waits a random amount of time called the back-off time, given by the exponential back-off algorithm.

Exponential back-off (how long a station waits after a collision): $WT_1=(0\text{ to }2^k-1)\times PT$, $WT_2=(0\text{ to }2^k-1)\times PT$, where $k$ = which collision this is.

- Throughput $S=G\cdot e^{-2G}$, where $G$ = ready stations / number of stations.
- $S_\text{max}=18.4\%$
- $S=P_0\cdot G$, where $P_0$ = probability of a frame reaching safely.

### Slotted ALOHA

- $S=G\cdot e^{-G}$, $S_\text{max}=36.8\%$
- $S=G+P_0$
- Chance of success $=e^{-G}$

Transcriber's note: the middle line should be $S=G\cdot P_0$, the same form as for pure ALOHA.

## CSMA (carrier sense multiple access)

*(page 10)*

- 1-persistent CSMA: the station keeps sensing the channel, and once it's idle, transmits with probability $P=1$.
- Non-persistent CSMA: once the station has data, it senses the channel. If busy, it waits a random time (exponential back-off) and senses again.
- $p$-persistent CSMA: once the channel is idle, it transmits with probability $p$, or doesn't with probability $1-p$.

### CSMA/CD (collision detection)

Every station runs two programs: P1 transmits data, P2 senses whether any collision is happening.

- Range of collision occurrence: 0 to P.T.
- Range of collision detection: 0 to 2 P.T.
- So $TT=2\times P.T$.

*(page 11)*

- Jam signal: a high-frequency signal that alerts stations that there is a collision.
- Contention time: time a station spends getting control of the channel (all the failures).
- Manchester encoding: 1 and 0 are each sent as a transition (sketch on the page).
- Bit rate: the rate at which the user transmits data. Baud rate: symbol rate.

### IEEE 802.3 frame format

| Preamble | SFD | DA (6 B) | SA (6 B) | Type (2 B) | Data | CRC (4 B) |
|---|---|---|---|---|---|---|

Preamble and SFD are added at the physical layer; the rest is the frame.

- The only layer that attaches a trailer (CRC) is the DLL.
- Minimum frame size = 64 bytes, minimum data size = 46 bytes, header size = 18 bytes, maximum frame size = 1518 bytes, maximum data size = 1500 bytes.
- The CRC provides error control for the entire frame.

### CSMA/CA (wireless)

*(page 12)*

A wireless node can send data to another node if there's line-of-sight communication (if it's visible).

- In peer-to-peer (ad hoc) mode, every node uses its own resources to transmit; in infrastructure mode, every node uses the server's resources. Infrastructure mode is the client–server model (more practical).
- CSMA/CA (collision avoidance) uses 4-way handshaking: RTS → CTS → DATA → ACK. Other stations that hear the CTS wait on an NVT timer.
- When two stations send RTS at the same time, there's a collision, handled with the exponential back-off algorithm.

Transcriber's note: the waiting timer is usually called the NAV (network allocation vector).

### Controlled access

- Polling is used.
- Secondary stations follow the instructions of the primary station. (Sketch: the primary asks each secondary whether it has anything to send; one says no, the other sends DATA and gets an ACK.)

*(page 13)*

- No collisions in polling.
- Throughput = data size / (TT + polling time).

Token ring:

- The monitor is the central controller. It sends a token frame, which keeps rotating in the ring if no system is transmitting.
- A system that wants to send data can do so only after holding the token.

## Channelization techniques

1. FDMA (frequency division multiple access)
   - The link bandwidth is divided into channels.
   - In the composite signal on the channel, a guard band is kept between two signals so they don't overlap or distort. (Sketch: channels of BW 24 with guard bands between 23–25 and 33–34.)
2. TDMA (time division multiple access)
   - Synchronous TDMA: the total time is divided into slots, and in its slot the assigned station transmits. If the station isn't ready in its slot, the slot is wasted.
   - Statistical TDMA: a time slot on the output line is allotted only if the station is ready with data. No bandwidth is wasted.
3. *(page 14)* Orthogonal codes (CDMA, code division multiple access)
   - The product of two different codewords is always zero.
   - The product of a code with itself always gives the number of stations.

## Serial transmission

- Synchronous serial transmission: sync bits are added for a group of characters.
- Asynchronous serial transmission: extra bits are attached to every character. The start bit says a character is starting and the stop bit says it's ending. These extra bits are treated as part of the data.

## Line encoding

- MLT-3 encoding (multilevel transaction encoding): if the next bit is 1, the level changes; if it's 0, it stays in the same state.
- Bus topology → Manchester encoding.
- Ring topology → differential Manchester encoding: 1 → no transition, 0 → transition.
- Bipolar (multilevel) encoding: AMI (alternate mark inversion) and pseudoternary (the inverse of AMI). (Sketch: the same binary data drawn as AMI and as pseudoternary.)
- *(page 15)* AMI + scrambling: data = 100000000 is sent with the zeros replaced by 000VB0VB, where V is a violation and B is bipolar.
- 4B/5B encoding: 100 Mbps becomes 125 Mbps with 4B/5B (vs 200 Mbps with Manchester).
  - 4-bit input combinations are converted into 5-bit output sequences.
  - The codes have no more than one leading 0 and no more than 2 trailing 0s, so we never get 3 zeros in a row.

## Frame forwarding in switching

1. Cut-through switching: when a frame arrives at a switched Ethernet, the switch reads only part of the header.
   - Collisions can't be detected.
   - Error detection isn't possible.
   - Waiting time is minimum.
2. Collision-free switching:
   - Buffer the entire frame.
   - Collisions are detected.
   - Error detection isn't possible.
3. Fully buffered switching:
   - Stores the entire frame.
   - Errors and collisions are detected.
   - Delay is high.

Transcriber's note: the usual name for the middle one is fragment-free switching. It buffers the first 64 bytes, not the whole frame, which is why it can catch collisions but not errors.

## Spanning tree protocol

*(page 16)*

When more than one bridge connects similar LANs, a loop (cycle) between bridges is possible, so the graph is turned into a tree using STP.

- Root bridge: the bridge with the lowest MAC address.
- Root port: the port with the least-cost path from a non-root bridge to the root bridge.
- Designated port: the port with the least-cost path from the root bridge to a non-root bridge.
- Blocked port: the port with the highest value; it's a stopping port.

## Network layer

### IP protocol

Packet = IP header (20–60 B) + data, up to 65535 B in total.

- Version: 0100 = IPv4, 0110 = IPv6.
- Fragment offset = fragment bytes / 8.
- Header length = header bits / 4.

Transcriber's note: the header length field is header bytes / 4 (in 32-bit words).

*(page 17)*

- Two packets from the same source can have the same identification number, but only a wrap-around time apart: the numbers wrap around from 0 to 65535 ($2^{16}-1$).
- Header checksum: the checksum covers only the IP header, because the data is already covered by TCP at the transport layer.

IP header (20 B fixed, up to 60 B with options):

| Row | Fields | Size |
|---|---|---|
| 1 | VER, HLEN, service type, total length | 4 B |
| 2 | identification number (16 bit), DF, MF, fragment offset (13 bits) | 4 B |
| 3 | TTL (8 bits), protocol field (8 bits), header checksum (16 bits) | 4 B |
| 4 | source IP (32 bits) | 4 B |
| 5 | destination IP (32 bits) | 4 B |
| 6 | options and padding | up to 40 B |

Options and padding:

1. Record route: a list of intermediate router addresses (= 4+10 bytes, as written).
2. Source routing option.
3. Timestamp option: used to calculate the processing time the packet spends inside a router (3 bytes by default).
4. NOP option (1 byte).
5. EOP option (end of option).

### ICMP (Internet Control Message Protocol)

*(page 18)*

1. Source quench message: reduce the speed of transmission.
2. Parameter problem: error in the checksum.
3. Time exceeded message: when some fragments are lost.
4. Fragmentation needed message: when DF = 1 but fragmentation is needed.
5. Destination unreachable: link failure, hardware or port failure.
6. Redirection message: update the table with correct entries.

### Traffic shaping

Token bucket at a router: token rate $\rho$, output rate $M$, capacity $C$. With $S$ = burst time:

$$C+\rho S=MS$$

*(page 19)* Load shedding: a way of dropping packets when the router can't handle them in worst-case situations. For applications like FTP, preference goes to old packets; for multimedia, to new packets.

## Routing algorithms

- Static: doesn't consider the load on the network. Example: flooding.
- Dynamic: considers the present load. Examples: DVR, link state routing, path vector routing.

Distance vector routing:

- Iterative algorithm.
- Every router learns about the complete network with the help of its neighbours.
- Asynchronous.
- Has the count-to-infinity problem.
- DVR with split horizon: don't send route information back to the node you learnt it from.

Link state routing:

- LSP = link state packet, LSDB = link state database.
- All routers send their LSP to the root router, and the root router holds complete information about the network as the LSDB.

*(page 20)*

- Intradomain routing protocols: RIP, OSPF.
  - RIP: Routing Information Protocol (distance vector routing).
  - OSPF: Open Shortest Path First (link state routing protocol).
- Interdomain routing protocol: BGP (Border Gateway Protocol, path vector routing).

## Transport layer

Responsible for process-to-process (end-to-end) delivery.

- A process is identified by its port address, a 16-bit address: 0 to $2^{16}-1$, i.e. 0 to 65535.
- 0 to 1023: predefined/universal/fixed ports, used by networking software to test applications in a networking environment.
- 1024 to 49151: registered ports.
- 49152 to 65535: dynamic (ephemeral) ports.

Segment = TCP header (20–60 B) + data, up to 65535 B.

- In the DLL a sequence number is attached to every frame, whereas TCP attaches a sequence number to every byte of the segment.
- TCP's initial sequence number is always a random number in the range 0 to $2^{32}-1$, to protect the data.

### TCP

*(page 21)*

- Complete connection establishment needs three-way handshaking.
- A SYN segment carries no data but consumes one sequence number.
- Connection establishment (example): sender → SYN (seq 4000); receiver → SYN + ACK (seq 9000, ack 4001); sender → ACK (ack 9001).
- Connection release (example): sender → FIN (seq 1000); receiver → FIN + ACK (seq 2000, ack 1001); sender → ACK (ack 2001).

Flow control policies of TCP:

- TCP can accept out-of-order segments but always sends in-order acknowledgements.
- TCP can send back-to-back segments without waiting for acks. If acks are lost, TCP doesn't worry, because the next ack covers the earlier lost ones.
- Window size synchronizes sender and receiver; also called the receiver's window size or advertised window size.
- If an ack with window size 0 reaches the client, and the receiver's next ack (with a normal window size) is lost, the sender waits for the ack and the receiver waits for data. Neither proceeds, so it's a deadlock.
- *(page 22)* The deadlock is resolved by a special timer, the persistence timer, which is started only when the window size is 0 bytes.
- TCP has a checksum because errors can happen inside routers.
- The timestamp option is used to calculate round-trip time between the two end processes, and also protects against the wrap-around condition.

TCP header:

| Fields | Size |
|---|---|
| source port, destination port | 16 bit each |
| sequence number | 32 bit |
| ack number | 32 bit |
| HLEN (4 bits), flags SYN, ACK, FIN, PSH, URG, RST, reserved, window size (16 bits) | |
| checksum, urgent pointer | 16 bits each |
| options and padding | up to 40 bytes |

| SYN | ACK | Meaning |
|---|---|---|
| 1 | 0 | 1st packet |
| 1 | 1 | 2nd packet |
| 0 | 1 | ack present in the header |
| 0 | 0 | invalid |

*(page 23)* Window size chosen by the sender = min{receiver window, congestion window}.

Retransmission in TCP: if ack number $x$ is received, the sender assumes all data before $x$ was received correctly. Retransmission happens in 2 cases:

1. Receiving 3 duplicate acks (excluding the original ack) before the TO timer: low congestion. This is early retransmission.
2. Timeout timer: high congestion.

Congestion control:

- Slow start phase until the threshold is reached; the congestion window doubles.
- Congestion avoidance phase: after the threshold, the congestion window grows by 1.
- Initial threshold $=\frac{W_R}{2}$.
- Congestion detected by the TO timer: threshold $=\lceil W_C/2\rceil$ and enter the slow start phase.
- Congestion detected by 3 duplicate acks: threshold $=\lceil W_C/2\rceil$ and enter the congestion avoidance phase.

TCP timers:

1. Time-wait timer (TCP connection release).
2. Keep-alive timer (prevents long idle connections).
3. Persistence timer (deadlock, receiver window).
4. Ack timer.
5. Timeout timer: $ERTT=\alpha\cdot IRTT+(1-\alpha)\cdot NRTT$.

*(page 24)* State transitions of TCP:

- Opening: client SYN-SENT → (SYN) → server LISTEN / SYN-RCVD → (SYN + ACK) → client ESTABLISHED → (ACK) → server ESTABLISHED.
- Closing: client FIN-WAIT-1 → (FIN) → server CLOSE-WAIT; server sends ACK → client FIN-WAIT-2; server may still send data, then FIN → server LAST-ACK; client sends the last ACK → client TIME-WAIT → (expires) → CLOSED; server → CLOSED.

Silly window syndrome happens in 3 cases:

1. The receiver advertises a 0 window size. This is temporary; if it goes on for a long time, the RST flag is used.
2. The sender transmits very small amounts of data. Solution: Nagle's algorithm — transmit once per RTT, or earlier if enough data for 1 MSS is available.
3. The receiver accepts only 1 byte at a time. Clark's solution: don't advertise until half the window, or 1 MSS, is available.

### UDP

*(page 25)*

Datagram = UDP header (8 bytes) + data, up to 65535 B. Header: source port (16 bit), destination port (16 bit), total length (16 bit), checksum (16 bit).

- Used by applications that need a single request and reply, e.g. DNS, BOOTP, DHCP, distance vector routing.
- Broadcasting and multicasting applications.
- Applications that need speed and their own reliability, e.g. multimedia, gaming.

| TCP | UDP |
|---|---|
| dynamic header, 20–60 bytes | fixed header, 8 bytes |
| end-to-end flow control | no flow control |
| virtually connected (sequence numbers) | connectionless (datagrams travel independently) |
| error control (checksum) | no error control (checksum optional) |
| doesn't support broadcasting | supports broadcasting |

## Application layer protocols

DNS (Domain Name Service):

- Port 53.
- Given a domain, it gives the IP address.
- DNS also does load balancing.
- DNS data is distributed.
- There are 13 root DNS servers.
- A local DNS server contacts the root DNS server in 2 ways: iterative and recursive.
- *(page 26)* DNS uses UDP.

HTTP (HyperText Transfer Protocol):

- Port 80.
- Used to get web pages.
- Uses TCP for reliability; it has no built-in reliability mechanism.
- In-band protocol.
- Stateless protocol; it uses cookies stored at the user end instead.
- HTTP 1.0 uses non-persistent connections: number of connections = number of objects + 1.
- HTTP 1.1 uses persistent connections. Since the connection stays open for a long time, the congestion window grows and high bandwidth is available. Suitable when objects are small and many.
- Methods: HEAD, GET, POST, PUT, DELETE, TRACE, OPTIONS, CONNECT.

FTP (File Transfer Protocol):

- Ports 21 (commands) and 20 (data); uses TCP.
- Out-of-band protocol.
- The control connection is persistent; the data connection is non-persistent.
- Stateful protocol.

SMTP and POP:

- FTP needs both stations online, but SMTP doesn't.
- The mail client pushes mail into the mail transfer agent using SMTP.
- *(page 27)* SMTP and POP use TCP.
- The mail client on the other side takes mail from the MTA using POP.
- To send non-text data, we convert it to text format and send it; it's converted back to non-text at the receiver side.
- In-band protocol.

## Sockets

Server: socket → setsockopt → bind → listen → accept → send/recv. Client: socket → connect (to the listening server) → send/recv.

TCP server:

1. Using create(), create a TCP socket.
2. Using bind(), bind the socket to the server address.
3. Using listen(), put the server socket in passive mode, where it waits for a client to approach the server and make a connection.
4. Using accept(), the connection is established between client and server, and they're ready to transfer data.
5. Go back to step 3.

*(page 28)* TCP client:

1. Create a TCP socket.
2. Connect the newly created client socket to the server.

The notebook ends here.
