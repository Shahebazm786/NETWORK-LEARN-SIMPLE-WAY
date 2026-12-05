/* Network Atlas · original interactive networking field guide */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const refs = {
    rfc1122: 'https://www.rfc-editor.org/rfc/rfc1122',
    rfc791: 'https://www.rfc-editor.org/rfc/rfc791',
    rfc8200: 'https://www.rfc-editor.org/rfc/rfc8200',
    rfc9293: 'https://www.rfc-editor.org/rfc/rfc9293',
    rfc768: 'https://www.rfc-editor.org/rfc/rfc768',
    rfc1034: 'https://www.rfc-editor.org/rfc/rfc1034',
    rfc3021: 'https://www.rfc-editor.org/rfc/rfc3021',
    cisco: 'https://learningnetwork.cisco.com/s/article/osi-model-reference-chart'
  };

  const lessons = [
    {
      title: 'Networking foundations', sub: 'A request is a path, not a magic trick', tag: 'FOUNDATIONS',
      simple: 'When you open a website, your device turns a name into an address, builds a request, and sends it through several networks. Each device handles a small part of the journey.',
      technical: 'A client resolves a hostname, selects a route, establishes a transport connection when needed, and sends application data. Routers forward IP packets hop by hop; link-layer framing changes at each routed hop.',
      takeaway: 'Follow the data, then ask which device owns the next decision.', command: 'traceroute example.com', ref: refs.rfc1122, refLabel: 'Internet host communication layers',
      nodes: ['client', 'access', 'router', 'firewall', 'server'], route: 'M196 174H282L475 174H670L884 174',
      tips: ['A path is made of links and forwarding decisions.', 'The return path may differ from the outbound path.', 'Layers let different technologies work together.']
    },
    {
      title: 'The OSI seven-layer model', sub: 'A shared vocabulary for network behavior', tag: 'OSI MODEL',
      simple: 'The OSI model divides communication into seven jobs. It helps you describe where something may be happening, from a damaged cable to an application error.',
      technical: 'From top to bottom: Application, Presentation, Session, Transport, Network, Data Link, and Physical. It is a conceptual reference model, not a literal implementation checklist for every Internet protocol.',
      takeaway: 'Troubleshoot from the layer where the evidence points; do not treat the mnemonic as the network itself.', command: 'tcpdump -i any -n', ref: refs.cisco, refLabel: 'Cisco OSI model reference chart',
      nodes: ['client', 'access', 'router', 'firewall', 'server'], route: 'M196 174H282L475 174H670L884 174',
      tips: ['L1 carries bits as signals.', 'L2 moves frames on a local link.', 'L3 forwards packets between networks.', 'L4 carries application traffic between endpoints.']
    },
    {
      title: 'TCP/IP and encapsulation', sub: 'How data gets wrapped for delivery', tag: 'TCP/IP STACK',
      simple: 'As data moves down the sender’s stack, each layer adds a small label. The receiver reads those labels in reverse order and passes the original data to the right application.',
      technical: 'The common Internet model has Application, Transport, Internet, and Link layers. Application data is carried in a transport segment or datagram, inside an IP packet, inside a link frame. A router removes and rebuilds the link header for the next link.',
      takeaway: 'A frame is local to a link; the IP source and destination usually stay end-to-end, subject to NAT or tunneling.', command: 'sudo tcpdump -ni eth0 -vv', ref: refs.rfc1122, refLabel: 'Internet protocol suite layers',
      nodes: ['client', 'access', 'router', 'server'], route: 'M196 174H282L475 174H884',
      tips: ['Encapsulation adds context; decapsulation removes it.', 'The PDU name depends on the layer and protocol.', 'Tunnels add another outer packet around an inner packet.']
    },
    {
      title: 'IP addressing: IPv4 and IPv6', sub: 'Find the interface, then the network', tag: 'IP ADDRESSING',
      simple: 'An IP address helps identify where traffic should go. A prefix separates the network part from the host part. IPv4 and IPv6 use different address sizes and notation.',
      technical: 'IPv4 addresses are 32 bits and commonly written as four decimal octets; IPv6 addresses are 128 bits written in hexadecimal groups. IP provides a best-effort datagram service and does not guarantee end-to-end delivery.',
      takeaway: 'An IP address belongs to an interface in a network context, not permanently to a person or device.', command: 'ip address show', ref: refs.rfc8200, refLabel: 'IPv6 specification · RFC 8200',
      nodes: ['client', 'access', 'router', 'server'], route: 'M196 174H282L475 174H884',
      tips: ['Private IPv4 ranges are not globally routed.', 'IPv6 shortens consecutive zero groups with :: once per address.', 'A default gateway handles destinations outside the local prefix.']
    },
    {
      title: 'Subnetting and CIDR', sub: 'Draw the boundary with a prefix', tag: 'SUBNETTING',
      simple: 'The slash number tells you how many leading bits are shared by the network. A /24 has 24 network bits and 8 host bits, so there are 256 total address values in that block.',
      technical: 'CIDR represents the prefix length directly. For ordinary IPv4 subnets up to /30, the all-zero host address identifies the network and the all-one host address is the directed broadcast; /31 point-to-point and /32 host routes are special cases.',
      takeaway: 'Try a real address in the subnet inspector below; changing the prefix changes the block boundary.', command: 'ip route get 1.1.1.1', ref: refs.rfc3021, refLabel: 'Using 31-bit prefixes on point-to-point links',
      nodes: ['client', 'access', 'router'], route: 'M196 174H282L475 174',
      tips: ['CIDR allows prefixes of many lengths, not only classful /8, /16, or /24.', 'Subnet masks mark network bits with 1s.', 'Route aggregation advertises one prefix for a set of networks.']
    },
    {
      title: 'DNS: the name-resolution system', sub: 'Translate a name into useful records', tag: 'DNS',
      simple: 'DNS is a distributed directory. Your device asks a resolver for records such as an IPv4 A record or IPv6 AAAA record, then uses the answer to contact a service.',
      technical: 'A recursive resolver may answer from cache or follow delegations from the root to the authoritative zone. TTL values influence caching. DNS commonly uses UDP and must also support TCP; encrypted DNS transports include DoT and DoH.',
      takeaway: 'If a site fails by name but works by address, compare DNS answers and resolver behavior before blaming routing.', command: 'dig example.com A +noall +answer', ref: refs.rfc1034, refLabel: 'Domain names — concepts and facilities',
      nodes: ['client', 'router', 'dns'], route: 'M196 174H282L475 174V286H539',
      tips: ['A record: IPv4 address. AAAA record: IPv6 address.', 'CNAME points to another name; it is not an IP address.', 'A cached answer can differ until its TTL expires.']
    },
    {
      title: 'Transport: TCP, UDP, and ports', sub: 'Deliver traffic to the right process', tag: 'TRANSPORT',
      simple: 'IP gets traffic to a host. A transport protocol and port help deliver it to the right application. TCP offers a reliable ordered byte stream; UDP sends datagrams with less built-in behavior.',
      technical: 'TCP provides connection establishment, sequence tracking, acknowledgments, retransmission, flow control, and congestion control. UDP preserves datagram boundaries but offers no delivery or ordering guarantee by itself. A port is meaningful together with its transport protocol.',
      takeaway: '“Port 53” alone is incomplete: identify UDP, TCP, or a higher-level transport behavior too.', command: 'ss -tulpen', ref: refs.rfc9293, refLabel: 'Transmission Control Protocol · RFC 9293',
      nodes: ['client', 'router', 'firewall', 'server'], route: 'M196 174H475L670 174H884',
      tips: ['TCP port 443 is common for HTTPS.', 'UDP is useful when an application can manage timing and loss.', 'QUIC implements secure, multiplexed transport over UDP.']
    },
    {
      title: 'Ethernet, switching, and VLANs', sub: 'Move frames around a local network', tag: 'DATA LINK',
      simple: 'A switch connects devices on a local network. It learns which source hardware addresses appear on each port, then forwards a frame only where it needs to go.',
      technical: 'Ethernet frames carry source and destination MAC addresses and a frame check sequence. A switch builds a forwarding database from source MAC observations. VLAN tags logically separate layer-2 broadcast domains across compatible links.',
      takeaway: 'Switching decides within a layer-2 domain; routing connects layer-3 networks.', command: 'ip neigh show', ref: refs.rfc1122, refLabel: 'Link layer requirements in Internet hosts',
      nodes: ['client', 'access'], route: 'M196 174H282',
      tips: ['ARP resolves an IPv4 next-hop address to a link-layer address on a LAN.', 'Neighbor Discovery performs related functions for IPv6.', 'A VLAN is a segmentation tool, not encryption.']
    },
    {
      title: 'Routing, gateways, and NAT', sub: 'Choose the next network', tag: 'ROUTING',
      simple: 'A router looks at a packet’s destination and consults a route table. If the destination is not on the local subnet, the device sends the packet to a gateway that can forward it onward.',
      technical: 'Forwarding uses the longest-prefix match in the routing table. Dynamic protocols can exchange reachability; NAT modifies selected address/port fields at a boundary and keeps translation state for return traffic.',
      takeaway: 'Check the route table, next hop, and return path. A successful ping to the gateway does not prove an Internet route exists.', command: 'ip route', ref: refs.rfc791, refLabel: 'Internet Protocol · RFC 791',
      nodes: ['access', 'router', 'firewall', 'server'], route: 'M282 174H475L670 174H884',
      tips: ['A default route is used when no more-specific route matches.', 'NAT is address translation; it is not a firewall by itself.', 'Asymmetric paths can complicate stateful filtering.']
    },
    {
      title: 'Network topologies', sub: 'Structure links around purpose and failure', tag: 'TOPOLOGY',
      simple: 'Topology describes how devices and connections are arranged. A star centers links on a switch; a mesh provides multiple possible paths; other layouts trade cost, redundancy, and simplicity differently.',
      technical: 'Physical topology is the actual cable/radio arrangement; logical topology describes how traffic and broadcast domains behave. Production networks often combine patterns, such as access stars connected by redundant routed links.',
      takeaway: 'Use the topology lab below to compare star, mesh, ring, bus, and tree arrangements.', command: 'show lldp neighbors', ref: refs.cisco, refLabel: 'Cisco networking learning resources',
      nodes: ['access', 'router', 'server'], route: 'M282 174L475 174L670 174L884 174',
      tips: ['A single central device can be a single point of failure.', 'Redundant paths need loop prevention or a routing design.', 'Wireless and switched Ethernet topologies are not identical.']
    },
    {
      title: 'Security: policy and protection', sub: 'Permit the intended flow; protect its contents', tag: 'NETWORK SECURITY',
      simple: 'Firewalls filter traffic using rules. TLS protects data while it travels. Good segmentation limits how far an incident can spread, and good troubleshooting tests one policy boundary at a time.',
      technical: 'Stateless ACLs evaluate packets independently; stateful filters track flows. TLS provides authentication and cryptographic protection for a connection. Security groups, network ACLs, VLANs, and host firewalls have different scopes and semantics.',
      takeaway: 'Least privilege means allowing only the needed source, destination, protocol, and port.', command: 'curl -Iv https://example.com', ref: 'https://www.rfc-editor.org/rfc/rfc8446', refLabel: 'The Transport Layer Security protocol · RFC 8446',
      nodes: ['client', 'router', 'firewall', 'server'], route: 'M196 174H475L670 174H884',
      tips: ['Encryption does not make an endpoint trustworthy.', 'A blocked connection may be caused by a route or a policy.', 'Do not expose administration ports broadly without a reason.']
    },
    {
      title: 'Cloud networking', sub: 'Compose routes, subnets, and controls', tag: 'CLOUD NETWORKS',
      simple: 'Cloud providers give you software-defined networks. You create subnets, attach routes and gateways, and decide which traffic resources may send or receive.',
      technical: 'A VPC/VNet is an isolated network construct. Subnet route tables, internet/NAT gateways, peering or transit services, security groups, network ACLs, load balancers, and DNS resolution form a multi-layer path.',
      takeaway: 'Trace the flow through subnet, route table, gateway, firewall rule, and destination listener.', command: 'curl -v https://service.example', ref: refs.rfc1122, refLabel: 'Internet architecture assumptions',
      nodes: ['client', 'router', 'firewall', 'server', 'data'], route: 'M196 174H475L670 174H884V286H948',
      tips: ['A public IP does not override a missing route or deny rule.', 'Security groups are commonly stateful; provider details differ.', 'A load balancer adds another hop and health-check path.']
    },
    {
      title: 'AI for network operations', sub: 'Correlate telemetry, keep the evidence visible', tag: 'NETWORK AIOPS',
      simple: 'AI can summarize large streams of logs and measurements, group related alerts, and suggest a place to investigate. Engineers still need to check the evidence before changing a network.',
      technical: 'AIOps systems combine telemetry, event correlation, anomaly detection, topology context, and change history. Useful workflows preserve provenance, uncertainty, access controls, and a human approval boundary for disruptive actions.',
      takeaway: 'Anomaly detection creates a hypothesis; packet captures, counters, and controlled tests verify it.', command: 'ping -c 5 gateway.example', ref: refs.rfc1122, refLabel: 'Host communications and layered protocols',
      nodes: ['client', 'access', 'router', 'firewall', 'server', 'dns', 'data'], route: 'M196 174H282L475 174H670L884 174',
      tips: ['Useful signals include latency, loss, retransmits, DNS time, and interface errors.', 'Correlated events are not automatically causal.', 'Keep a human in the loop for changes with broad impact.']
    },
    {
      title: 'Troubleshoot from evidence', sub: 'Start at the nearest known-good point', tag: 'FIELD TROUBLESHOOTING',
      simple: 'When something fails, describe the symptom precisely. Test from the device outward: address and route, name resolution, transport reachability, policy, service health, then the application.',
      technical: 'Compare a successful and failing flow. Record source, destination, protocol, port, time, route, DNS answer, and packet behavior. Use `ip`, `dig`, `ss`, `curl`, `ping`, or `traceroute` to isolate the layer without inferring more than the evidence supports.',
      takeaway: 'Timeout, refusal, DNS failure, and TLS error point to different tests. Do not change several variables at once.', command: 'dig example.com; ip route; curl -Iv https://example.com', ref: refs.rfc1122, refLabel: 'Internet host requirements',
      nodes: ['client', 'access', 'router', 'firewall', 'server', 'dns'], route: 'M196 174H282L475 174H670L884 174',
      tips: ['Timeout: test route, filtering, and return path.', 'Connection refused: the host responded, but no listener accepted that port.', 'Name errors: inspect resolver answer and delegation.']
    }
  ];

  const layers = [
    { n: 7, name: 'Application', short: 'USER SERVICES', osi: 'application', pdu: 'Data / message', role: 'Provides network services and message formats to applications. It defines how clients and services request and represent information.', examples: 'HTTP, DNS, DHCP, SMTP', addr: 'Names · ports', tcp: 'Application' },
    { n: 6, name: 'Presentation', short: 'REPRESENTATION', osi: 'presentation', pdu: 'Data', role: 'Describes how data is represented, encoded, compressed, or protected so the two endpoints can interpret it consistently.', examples: 'UTF-8, JSON, JPEG, TLS*', addr: 'Format · encoding', tcp: 'Application' },
    { n: 5, name: 'Session', short: 'DIALOG CONTROL', osi: 'session', pdu: 'Data', role: 'Organizes dialog between applications, including coordination and checkpoints in the conceptual OSI model.', examples: 'RPC, session services', addr: 'Dialog state', tcp: 'Application' },
    { n: 4, name: 'Transport', short: 'END-TO-END FLOW', osi: 'transport', pdu: 'Segment / datagram', role: 'Delivers data between processes and may provide reliability, ordering, flow control, or multiplexing depending on the protocol.', examples: 'TCP, UDP, SCTP', addr: 'Ports', tcp: 'Transport' },
    { n: 3, name: 'Network', short: 'LOGICAL ROUTING', osi: 'network', pdu: 'Packet', role: 'Carries packets across interconnected networks using logical addresses and route selection. IP is best-effort; it does not guarantee delivery.', examples: 'IPv4, IPv6, ICMP', addr: 'IP addresses', tcp: 'Internet' },
    { n: 2, name: 'Data Link', short: 'LOCAL DELIVERY', osi: 'data link', pdu: 'Frame', role: 'Moves frames across one local link and identifies interfaces on that link. Switches use link-layer information to forward frames.', examples: 'Ethernet, Wi-Fi, 802.1Q', addr: 'MAC addresses', tcp: 'Network access' },
    { n: 1, name: 'Physical', short: 'SIGNALS & MEDIA', osi: 'physical', pdu: 'Bits', role: 'Transmits a stream of bits as electrical, optical, or radio signals over a medium.', examples: 'Copper, fiber, radio', addr: 'Signal / medium', tcp: 'Network access' }
  ];
  const tcpGroups = [
    { name: 'Application', detail: 'OSI layers 5–7', layers: [5, 6, 7] },
    { name: 'Transport', detail: 'OSI layer 4', layers: [4] },
    { name: 'Internet', detail: 'OSI layer 3', layers: [3] },
    { name: 'Network access', detail: 'OSI layers 1–2', layers: [1, 2] }
  ];
  let selectedLayer = 7;

  const requestStages = [
    { layer: 'APPLICATION · NAME RESOLUTION', title: 'Resolve the name', text: 'The application asks a configured resolver for a record such as an A or AAAA address. The answer may come from cache or from an authoritative lookup.', data: 'DNS QUERY · example.com → address' },
    { layer: 'TRANSPORT · CONNECTION', title: 'Reach the service port', text: 'A client uses a transport protocol and destination port. TCP establishes a connection; other transports have their own setup and reliability behavior.', data: 'TCP · destination port 443' },
    { layer: 'INTERNET · ROUTING', title: 'Choose the next hop', text: 'The operating system compares the destination with local prefixes and its route table. A router forwards the IP packet toward the next network.', data: 'IP PACKET · source → destination' },
    { layer: 'LINK · LOCAL DELIVERY', title: 'Send over the local link', text: 'The sender wraps the IP packet in the frame format for this link. The frame is addressed to the local next hop, not usually to every distant router.', data: 'ETHERNET / WI-FI FRAME · next-hop MAC' },
    { layer: 'SERVICE · REQUEST HANDLING', title: 'Process and respond', text: 'The destination host delivers traffic to the listening service. The application handles the request and creates a response.', data: 'HTTP RESPONSE · status + content' },
    { layer: 'APPLICATION · RENDERING', title: 'Build the page', text: 'The browser interprets the response and can request additional assets. Replies return through a network path that may differ from the outbound path.', data: 'HTML · CSS · JAVASCRIPT · IMAGES' }
  ];
  let requestIndex = 0;

  const topologies = {
    star: { label: 'Star', type: 'CENTRALIZED', description: 'Each endpoint connects to a central switch or hub. This is a common access-layer arrangement in Ethernet LANs.', advantage: 'A failed edge link usually affects only its attached endpoint; central switching makes control straightforward.', caution: 'The central device and its uplink can be single points of failure unless they are designed redundantly.', points: [[108,88],[300,65],[492,88],[492,242],[300,270],[108,242]], central: [300,166], mode: 'star' },
    mesh: { label: 'Mesh', type: 'MULTI-PATH', description: 'Nodes have multiple interconnections. A full mesh links every node to every other node; partial meshes add selected redundant paths.', advantage: 'Alternative links can keep traffic moving after a link failure and offer multiple path choices.', caution: 'Full mesh grows quickly in link count and configuration complexity as nodes are added.', points: [[130,95],[300,65],[470,95],[470,235],[300,265],[130,235]], central: null, mode: 'mesh' },
    ring: { label: 'Ring', type: 'CLOSED LOOP', description: 'Each node connects to two neighbors to form a loop. A ring can be unidirectional or bidirectional, depending on the technology.', advantage: 'A predictable loop can use links efficiently and provide a known route around the ring.', caution: 'A single break can disrupt a simple ring unless protection or a second path is provided.', points: [[300,60],[470,110],[470,220],[300,270],[130,220],[130,110]], central: null, mode: 'ring' },
    bus: { label: 'Bus', type: 'SHARED BACKBONE', description: 'Endpoints attach to a shared backbone. This is useful as a teaching model and appeared in early shared Ethernet layouts.', advantage: 'The physical design can be simple and uses one main shared medium.', caution: 'A fault in the backbone can interrupt all attached devices; shared-medium designs scale poorly.', points: [[125,88],[225,88],[325,88],[425,88],[525,88]], central: null, mode: 'bus' },
    tree: { label: 'Tree', type: 'HIERARCHICAL', description: 'Branches connect in levels from a root or core through distribution points to access nodes. Many campus networks use a hierarchical shape.', advantage: 'The hierarchy supports aggregation and makes large networks easier to organize into layers.', caution: 'A failed higher-level link or device may disconnect a whole branch.', points: [[300,65],[205,160],[395,160],[120,262],[205,262],[395,262],[480,262]], central: [300,65], mode: 'tree' }
  };
  let selectedTopology = 'star';

  const scenarios = {
    latency: {
      label: 'One service is slow', heading: 'Likely area: beyond the local access link',
      summary: 'In this example, the LAN gateway is fast and local packet loss is absent, while the application path is slow. That makes the remote path or service a stronger lead than the Wi‑Fi link.',
      checks: ['Compare DNS lookup, TCP/TLS setup, and time-to-first-byte separately.', 'Run traceroute or an equivalent path test from both a working and failing client.', 'Check server-side latency and recent route, load-balancer, or application changes.'],
      note: 'Do not treat one traceroute as proof: intermediate devices may rate-limit or deprioritize probes.'
    },
    dns: {
      label: 'Name lookup fails', heading: 'Likely area: resolver or DNS delegation',
      summary: 'In this example, direct IP connectivity works but a resolver returns SERVFAIL. Start with resolver health and the authoritative lookup chain before changing routes.',
      checks: ['Query the configured resolver and compare with a second trusted resolver.', 'Use dig +trace to locate the zone or delegation where the answer stops.', 'Check DNSSEC validation, authoritative server health, and recent record changes.'],
      note: 'A successful lookup from another resolver does not prove every client has the same cache or policy.'
    },
    wifi: {
      label: 'Wireless disconnects', heading: 'Likely area: radio quality or client roaming',
      summary: 'In this example, the client reports a weak signal and retransmissions while wired devices remain healthy. Investigate the local radio path and client behavior first.',
      checks: ['Record RSSI, retry rate, band, channel, and access-point association over time.', 'Compare with another client at the same location and with the same client elsewhere.', 'Check channel interference, roaming events, AP load, and power-saving behavior.'],
      note: 'Change one wireless variable at a time, then repeat the same measurement.'
    }
  };

  const glossary = [
    { term: 'ACL', category: 'SECURITY', definition: 'Access control list: an ordered or structured set of rules that permits or denies selected traffic.' },
    { term: 'ARP', category: 'LINK', definition: 'Address Resolution Protocol maps an IPv4 address to a link-layer address on a local network.' },
    { term: 'CIDR', category: 'IP', definition: 'Classless Inter-Domain Routing notation represents an IP network and prefix length, such as 192.0.2.0/24.' },
    { term: 'DHCP', category: 'APPLICATION', definition: 'Dynamic Host Configuration Protocol automatically provides network settings such as an address, router, and DNS resolver.' },
    { term: 'DNS', category: 'APPLICATION', definition: 'Domain Name System: a distributed system for storing and retrieving records associated with names.' },
    { term: 'Default gateway', category: 'ROUTING', definition: 'The next-hop router a host uses when no more-specific route matches a destination.' },
    { term: 'Encapsulation', category: 'MODEL', definition: 'The process of adding protocol information around data as it passes down a network stack.' },
    { term: 'Ethernet', category: 'LINK', definition: 'A family of wired link technologies commonly used for local-area network frames.' },
    { term: 'Firewall', category: 'SECURITY', definition: 'A device or software function that applies traffic policy at a host or network boundary.' },
    { term: 'Gateway', category: 'ROUTING', definition: 'A system that connects networks or protocols; a default gateway is the local next hop for off-subnet traffic.' },
    { term: 'ICMP', category: 'INTERNET', definition: 'Internet Control Message Protocol carries control and diagnostic messages used with IP.' },
    { term: 'IP address', category: 'IP', definition: 'A logical address used by the Internet Protocol to identify a source or destination interface within a network context.' },
    { term: 'Latency', category: 'PERFORMANCE', definition: 'The time taken for data or a request to travel and be processed; the measurement depends on where timing begins and ends.' },
    { term: 'MAC address', category: 'LINK', definition: 'A link-layer address used to deliver frames on a local network segment.' },
    { term: 'NAT', category: 'ROUTING', definition: 'Network Address Translation changes selected address information as traffic crosses a boundary.' },
    { term: 'Packet', category: 'INTERNET', definition: 'A network-layer data unit, commonly an IP packet, that can be forwarded across network boundaries.' },
    { term: 'Port', category: 'TRANSPORT', definition: 'A transport-layer number used with an IP address and protocol to identify an application endpoint.' },
    { term: 'Router', category: 'ROUTING', definition: 'A device or software function that forwards packets between IP networks using routing information.' },
    { term: 'Subnet mask', category: 'IP', definition: 'A 32-bit IPv4 value that marks the network portion of an address; CIDR expresses the equivalent prefix length.' },
    { term: 'Switch', category: 'LINK', definition: 'A device that forwards frames within a layer-2 network using learned link-layer addresses.' },
    { term: 'TCP', category: 'TRANSPORT', definition: 'Transmission Control Protocol provides a reliable, ordered byte-stream service between endpoints.' },
    { term: 'TLS', category: 'SECURITY', definition: 'Transport Layer Security protects communications with cryptographic confidentiality and integrity, and can authenticate peers.' },
    { term: 'Topology', category: 'DESIGN', definition: 'The physical or logical arrangement of network nodes and links.' },
    { term: 'UDP', category: 'TRANSPORT', definition: 'User Datagram Protocol offers datagram transport with little delivery behavior beyond ports and checksum.' },
    { term: 'VLAN', category: 'LINK', definition: 'A virtual LAN logically separates layer-2 broadcast domains across supported network links.' },
    { term: 'VPC / VNet', category: 'CLOUD', definition: 'A cloud provider’s logically isolated network environment, composed of subnets, routes, gateways, and controls.' },
    { term: 'Traceroute', category: 'DIAGNOSTICS', definition: 'A diagnostic technique that sends probes with changing hop limits to infer parts of a routed path.' },
    { term: 'MTU', category: 'LINK', definition: 'Maximum Transmission Unit: the largest protocol data unit a link can carry without fragmentation at that layer.' }
  ];

  const questions = [
    { q: 'Which OSI layer is most directly responsible for logical IP addressing and routing between networks?', answers: ['Physical', 'Data Link', 'Network', 'Presentation'], correct: 2, explain: 'The OSI Network layer (Layer 3) covers logical addressing and routing. Ethernet switching is usually associated with Layer 2.' },
    { q: 'What does a /24 IPv4 prefix mean?', answers: ['24 host bits and 8 network bits', '24 network bits and 8 host bits', '24 total addresses', '24 separate subnets'], correct: 1, explain: 'An IPv4 address is 32 bits; /24 marks 24 as network bits, leaving 8 host bits.' },
    { q: 'What does DNS primarily help a client do?', answers: ['Encrypt every packet', 'Map names to records such as IP addresses', 'Choose a Wi-Fi channel', 'Assign Ethernet MAC addresses'], correct: 1, explain: 'DNS stores and retrieves records associated with names, including A and AAAA address records.' },
    { q: 'What does TCP itself provide that basic UDP does not?', answers: ['IP addressing', 'Local radio transmission', 'Reliable ordered byte-stream behavior', 'Domain name lookup'], correct: 2, explain: 'TCP provides reliable, ordered byte-stream behavior. UDP does not promise delivery or ordering by itself.' },
    { q: 'A host needs to reach a destination outside its local subnet. What is normally used next?', answers: ['The default gateway', 'The DNS suffix', 'The broadcast address', 'A presentation-layer encoder'], correct: 0, explain: 'The routing table normally directs off-subnet traffic to a default gateway when no more-specific route matches.' },
    { q: 'Which statement about IP is accurate?', answers: ['IP guarantees packet delivery and ordering', 'IP is a best-effort datagram service', 'IP replaces transport ports', 'IP only works on Ethernet'], correct: 1, explain: 'IP forwards datagrams on a best-effort basis. Reliability and ordering, when needed, are provided by other protocols or applications.' }
  ];
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let quizSelected = null;

  function buildSteps() {
    const list = $('#steps');
    list.innerHTML = lessons.map((lesson, index) => `<li><button class="stepButton${index === 0 ? ' active' : ''}" type="button" data-step="${index}" aria-label="Lesson ${index + 1}: ${escapeHTML(lesson.title)}"${index === 0 ? ' aria-current="step"' : ''}><span class="stepNumber">${String(index + 1).padStart(2, '0')}</span><span class="stepText"><b>${escapeHTML(lesson.title)}</b><small>${escapeHTML(lesson.sub)}</small></span><span class="stepMark" aria-hidden="true">●</span></button></li>`).join('');
    list.addEventListener('click', (event) => {
      const button = event.target.closest('[data-step]');
      if (button) setLesson(Number(button.dataset.step));
    });
  }

  let currentLesson = 0;
  let playing = !reducedMotion;
  let rafId = 0;
  let startedAt = 0;
  let pausedElapsed = 0;
  const playbackDuration = 5000;

  function stopFrame() {
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
  }
  function renderPlayState() {
    const button = $('#play');
    button.textContent = playing ? 'Pause' : 'Play';
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', playing ? 'Pause automatic lesson playback' : 'Play automatic lesson playback');
    button.title = playing ? 'Pause autoplay' : 'Play lessons every five seconds';
  }
  function animateProgress(now) {
    if (!playing) return;
    const elapsed = now - startedAt;
    $('#playbackFill').style.width = `${Math.min(100, (elapsed / playbackDuration) * 100)}%`;
    if (elapsed >= playbackDuration) {
      setLesson((currentLesson + 1) % lessons.length, true);
      return;
    }
    rafId = window.requestAnimationFrame(animateProgress);
  }
  function restartProgress() {
    stopFrame();
    pausedElapsed = 0;
    $('#playbackFill').style.width = '0%';
    if (playing) {
      startedAt = window.performance.now();
      rafId = window.requestAnimationFrame(animateProgress);
    }
  }
  function renderLesson() {
    const lesson = lessons[currentLesson];
    const list = $('#steps');
    $$('.stepButton', list).forEach((button, index) => {
      const active = index === currentLesson;
      button.classList.toggle('active', active);
      button.classList.toggle('done', index < currentLesson);
      if (active) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    $('#pathCount').textContent = `${String(currentLesson + 1).padStart(2, '0')} / ${String(lessons.length).padStart(2, '0')}`;
    $('#progressLabel').textContent = `${String(currentLesson + 1).padStart(2, '0')} of ${lessons.length}`;
    $('#lessonTag').textContent = lesson.tag;
    $('#lessonTakeaway').textContent = lesson.takeaway;
    $('#lessonCommand').textContent = lesson.command;
    const reference = $('#lessonReference');
    reference.href = lesson.ref;
    reference.innerHTML = `${escapeHTML(lesson.refLabel)} <span aria-hidden="true">↗</span>`;
    $('#diagramState').textContent = lesson.tag.replaceAll('-', ' ');
    $('#diagramCaption').textContent = lesson.takeaway;
    $('#networkDesc').textContent = `Lesson ${currentLesson + 1}: ${lesson.title}. The highlighted route follows the relevant network devices.`;
    $('#packetPath').setAttribute('d', lesson.route);
    $$('.networkNode').forEach((node) => {
      const active = lesson.nodes.includes(node.dataset.node);
      node.classList.toggle('active', active);
      node.classList.toggle('dimmed', !active);
    });
    $('#caption').innerHTML = `<span class="badge">LESSON ${String(currentLesson + 1).padStart(2, '0')} / ${lessons.length}</span><h3>${escapeHTML(lesson.title)}</h3><p class="lessonSub">${escapeHTML(lesson.sub)}</p><div class="lessonBlock"><b>In simple words</b><p>${escapeHTML(lesson.simple)}</p></div><div class="lessonBlock technical"><b>Technical view</b><p>${escapeHTML(lesson.technical)}</p></div><ul class="lessonTips">${lesson.tips.map((tip) => `<li>${escapeHTML(tip)}</li>`).join('')}</ul>`;
    renderPlayState();
  }
  function setLesson(index) {
    currentLesson = (index + lessons.length) % lessons.length;
    renderLesson();
    restartProgress();
  }
  function togglePlayback() {
    if (playing) {
      pausedElapsed = Math.max(0, window.performance.now() - startedAt);
      stopFrame();
      playing = false;
      renderPlayState();
      return;
    }
    playing = true;
    renderPlayState();
    startedAt = window.performance.now() - pausedElapsed;
    rafId = window.requestAnimationFrame(animateProgress);
  }
  $('#prev').addEventListener('click', () => setLesson(currentLesson - 1));
  $('#next').addEventListener('click', () => setLesson(currentLesson + 1));
  $('#play').addEventListener('click', togglePlayback);
  $('#reset').addEventListener('click', () => setLesson(0));

  function renderLayerDetail(layerNumber) {
    const layer = layers.find((item) => item.n === layerNumber);
    if (!layer) return;
    selectedLayer = layerNumber;
    $$('.layerButton').forEach((button) => {
      const selected = Number(button.dataset.layer) === selectedLayer;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    $('#layerDetail').innerHTML = `<div class="layerDetailNum">${layer.n}</div><div><h4>Layer ${layer.n} · ${escapeHTML(layer.name)}</h4><p>${escapeHTML(layer.role)}</p></div><div class="layerFacts"><div class="layerFact"><span>DATA UNIT</span><b>${escapeHTML(layer.pdu)}</b></div><div class="layerFact"><span>EXAMPLES</span><b>${escapeHTML(layer.examples)}</b></div><div class="layerFact"><span>ADDRESSING</span><b>${escapeHTML(layer.addr)}</b></div><div class="layerFact"><span>TCP/IP LAYER</span><b>${escapeHTML(layer.tcp)}</b></div></div>`;
    $$('.tcpMapRow').forEach((row) => row.classList.toggle('selected', row.dataset.layers.split(',').includes(String(layer.n))));
  }
  function buildLayerExplorer() {
    $('#layerButtons').innerHTML = layers.map((layer) => `<button class="layerButton" role="tab" type="button" id="layerTab${layer.n}" aria-controls="layerDetail" aria-selected="${layer.n === selectedLayer}" tabindex="${layer.n === selectedLayer ? 0 : -1}" data-layer="${layer.n}"><span class="layerN">L${layer.n}</span><b>${escapeHTML(layer.name)}</b><small>${escapeHTML(layer.short)}</small></button>`).join('');
    $('#layerButtons').addEventListener('click', (event) => {
      const button = event.target.closest('[data-layer]');
      if (button) renderLayerDetail(Number(button.dataset.layer));
    });
    $('#layerButtons').addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let index = layers.findIndex((layer) => layer.n === selectedLayer);
      if (event.key === 'ArrowLeft') index = (index + 1) % layers.length;
      if (event.key === 'ArrowRight') index = (index - 1 + layers.length) % layers.length;
      if (event.key === 'Home') index = 0;
      if (event.key === 'End') index = layers.length - 1;
      const number = layers[index].n;
      renderLayerDetail(number);
      $(`#layerTab${number}`).focus();
    });
    $('#tcpMapRows').innerHTML = tcpGroups.map((group) => `<div class="tcpMapRow" data-layers="${group.layers.join(',')}"><b>${escapeHTML(group.name)}</b><span>${escapeHTML(group.detail)}</span></div>`).join('');
    renderLayerDetail(selectedLayer);
  }

  function renderRequestJourney() {
    $('#journeyTrack').innerHTML = requestStages.map((stage, index) => `<button class="journeyStop" type="button" data-journey="${index}" aria-current="${index === requestIndex ? 'step' : 'false'}"><span>${String(index + 1).padStart(2, '0')} · ${escapeHTML(stage.layer.split(' · ')[0])}</span><b>${escapeHTML(stage.title)}</b></button>`).join('');
    const stage = requestStages[requestIndex];
    $('#journeyNumber').textContent = String(requestIndex + 1).padStart(2, '0');
    $('#journeyLayer').textContent = stage.layer;
    $('#journeyStepTitle').textContent = stage.title;
    $('#journeyText').textContent = stage.text;
    $('#journeyData').textContent = stage.data;
    $('#journeyProgress').innerHTML = requestStages.map((_, index) => `<i class="${index <= requestIndex ? 'active' : ''}" aria-hidden="true"></i>`).join('');
    $('#journeyPrev').disabled = requestIndex === 0;
    $('#journeyNext').disabled = requestIndex === requestStages.length - 1;
  }
  function setRequestStep(index) {
    requestIndex = Math.max(0, Math.min(requestStages.length - 1, index));
    renderRequestJourney();
  }
  $('#journeyTrack').addEventListener('click', (event) => {
    const button = event.target.closest('[data-journey]');
    if (button) setRequestStep(Number(button.dataset.journey));
  });
  $('#journeyPrev').addEventListener('click', () => setRequestStep(requestIndex - 1));
  $('#journeyNext').addEventListener('click', () => setRequestStep(requestIndex + 1));

  function parseIPv4(value) {
    const parts = value.trim().split('.');
    if (parts.length !== 4 || parts.some((part) => !/^\d{1,3}$/.test(part))) return null;
    const numbers = parts.map(Number);
    if (numbers.some((number) => number < 0 || number > 255)) return null;
    return numbers.reduce((total, number) => (total << 8n) | BigInt(number), 0n);
  }
  function formatIPv4(value) {
    return [24n, 16n, 8n, 0n].map((shift) => Number((value >> shift) & 255n)).join('.');
  }
  function subnetCell(label, value) {
    return `<div class="resultCell"><span>${escapeHTML(label)}</span><b>${escapeHTML(value)}</b></div>`;
  }
  function calculateSubnet(event) {
    if (event) event.preventDefault();
    const input = $('#cidrInput').value.trim();
    const match = input.match(/^([^/\s]+)\/(\d{1,2})$/);
    const error = $('#subnetError');
    error.textContent = '';
    if (!match) { error.textContent = 'Use IPv4/prefix format, for example 192.168.10.44/24.'; return; }
    const address = parseIPv4(match[1]);
    const prefix = Number(match[2]);
    if (address === null) { error.textContent = 'Enter four IPv4 octets from 0 to 255.'; return; }
    if (prefix < 0 || prefix > 32) { error.textContent = 'The IPv4 prefix must be between /0 and /32.'; return; }
    const allBits = 0xffffffffn;
    const mask = prefix === 0 ? 0n : (allBits << BigInt(32 - prefix)) & allBits;
    const hostMask = allBits ^ mask;
    const network = address & mask;
    const broadcast = network | hostMask;
    const total = 1n << BigInt(32 - prefix);
    let hostCount;
    let hostRange;
    let broadcastLabel;
    if (prefix <= 30) {
      hostCount = total - 2n;
      hostRange = `${formatIPv4(network + 1n)} – ${formatIPv4(broadcast - 1n)}`;
      broadcastLabel = formatIPv4(broadcast);
    } else if (prefix === 31) {
      hostCount = 2n;
      hostRange = `${formatIPv4(network)} – ${formatIPv4(broadcast)}`;
      broadcastLabel = 'not used as broadcast on /31 point-to-point';
    } else {
      hostCount = 1n;
      hostRange = formatIPv4(network);
      broadcastLabel = 'none for a single-host /32 route';
    }
    $('#subnetResults').innerHTML = [
      subnetCell('Network address', formatIPv4(network)),
      subnetCell('Subnet mask', formatIPv4(mask)),
      subnetCell('Broadcast address', broadcastLabel),
      subnetCell('Usable range', hostRange),
      subnetCell('Usable addresses', hostCount.toString()),
      subnetCell('Total addresses', total.toString())
    ].join('');
  }
  $('#subnetForm').addEventListener('submit', calculateSubnet);
  $('#cidrInput').addEventListener('input', () => { $('#subnetError').textContent = ''; });

  function makeEdges(topology) {
    if (topology.mode === 'star') return topology.points.map((_, index) => [topology.central, topology.points[index]]);
    if (topology.mode === 'ring') return topology.points.map((point, index) => [point, topology.points[(index + 1) % topology.points.length]]);
    if (topology.mode === 'mesh') {
      const edges = [];
      topology.points.forEach((point, index) => topology.points.slice(index + 1).forEach((other) => edges.push([point, other])));
      return edges;
    }
    if (topology.mode === 'bus') {
      const points = topology.points;
      const edges = [];
      for (let index = 0; index < points.length - 1; index += 1) edges.push([[points[index][0], 165], [points[index + 1][0], 165]]);
      points.forEach((point) => edges.push([[point[0], 165], point]));
      return edges;
    }
    return [
      [topology.points[0], topology.points[1]], [topology.points[0], topology.points[2]],
      [topology.points[1], topology.points[3]], [topology.points[1], topology.points[4]],
      [topology.points[2], topology.points[5]], [topology.points[2], topology.points[6]]
    ];
  }
  function drawTopology(key) {
    selectedTopology = key;
    const topology = topologies[key];
    $$('.topologyChoice').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.topology === key)));
    $('#topologyFigure').textContent = `TOPOLOGY / ${key.toUpperCase()}`;
    $('#topologyType').textContent = topology.type;
    $('#topologyName').textContent = topology.label;
    $('#topologyDescription').textContent = topology.description;
    $('#topologyAdvantage').textContent = topology.advantage;
    $('#topologyCaution').textContent = topology.caution;
    const svg = $('#topologySvg');
    svg.setAttribute('aria-label', `${topology.label} network topology diagram`);
    let edges = makeEdges(topology).map((edge) => `<line class="topoLink active" x1="${edge[0][0]}" y1="${edge[0][1]}" x2="${edge[1][0]}" y2="${edge[1][1]}"/>`).join('');
    let nodes = '';
    if (key === 'star') {
      nodes = topology.points.map((point, index) => `<g class="topoNode" transform="translate(${point[0] - 27} ${point[1] - 17})"><rect width="54" height="34" rx="7"/><text x="27" y="17">H${index + 1}</text></g>`).join('') + `<g class="topoNode central" transform="translate(273 149)"><rect width="54" height="34" rx="7"/><text x="27" y="17">SW</text></g>`;
    } else if (key === 'mesh' || key === 'ring') {
      nodes = topology.points.map((point, index) => `<g class="topoNode" transform="translate(${point[0] - 27} ${point[1] - 17})"><rect width="54" height="34" rx="7"/><text x="27" y="17">H${index + 1}</text></g>`).join('');
    } else if (key === 'bus') {
      nodes = `<line class="topoLink active" x1="100" y1="165" x2="550" y2="165"/>` + topology.points.map((point, index) => `<line class="topoLink active" x1="${point[0]}" y1="165" x2="${point[0]}" y2="${point[1]}"/><g class="topoNode" transform="translate(${point[0] - 27} ${point[1] - 17})"><rect width="54" height="34" rx="7"/><text x="27" y="17">H${index + 1}</text></g>`).join('');
      edges = '';
    } else {
      const labels = ['CORE', 'D1', 'D2', 'A1', 'A2', 'A3', 'A4'];
      nodes = topology.points.map((point, index) => `<g class="topoNode${index === 0 ? ' central' : ''}" transform="translate(${point[0] - 29} ${point[1] - 17})"><rect width="58" height="34" rx="7"/><text x="29" y="17">${labels[index]}</text></g>`).join('');
    }
    svg.innerHTML = `<g>${edges}</g><g>${nodes}</g>`;
  }
  $('#topologyChoices').innerHTML = Object.entries(topologies).map(([key, topology]) => `<button type="button" class="topologyChoice" data-topology="${key}" aria-pressed="${key === selectedTopology}">${escapeHTML(topology.label.toUpperCase())}</button>`).join('');
  $('#topologyChoices').addEventListener('click', (event) => {
    const button = event.target.closest('[data-topology]');
    if (button && Object.hasOwn(topologies, button.dataset.topology)) drawTopology(button.dataset.topology);
  });

  $('#scenarioSelect').innerHTML = Object.entries(scenarios).map(([key, scenario]) => `<option value="${key}">${escapeHTML(scenario.label)}</option>`).join('');
  function runScenario() {
    const scenario = scenarios[$('#scenarioSelect').value];
    if (!scenario) return;
    $('#diagnosisOutput').innerHTML = `<h4>${escapeHTML(scenario.heading)}</h4><p>${escapeHTML(scenario.summary)}</p><ol>${scenario.checks.map((check) => `<li>${escapeHTML(check)}</li>`).join('')}</ol><p class="simOutputNote">${escapeHTML(scenario.note)}</p>`;
  }
  function resetScenario() {
    $('#scenarioSelect').selectedIndex = 0;
    $('#diagnosisOutput').innerHTML = '<span class="diagnosisPlaceholder">Select a scenario and run the practice diagnosis.</span>';
  }
  $('#runScenario').addEventListener('click', runScenario);
  $('#resetScenario').addEventListener('click', resetScenario);

  function renderGlossary(filter = '') {
    const normalized = filter.trim().toLowerCase();
    const matching = glossary.filter((item) => `${item.term} ${item.category} ${item.definition}`.toLowerCase().includes(normalized));
    $('#glossaryCount').textContent = `${matching.length} / ${glossary.length} TERMS`;
    $('#glossaryTerms').innerHTML = matching.map((item) => `<details class="glossaryTerm"><summary><b>${escapeHTML(item.term)}</b><span>${escapeHTML(item.category)}</span></summary><p>${escapeHTML(item.definition)}</p></details>`).join('');
    $('#glossaryEmpty').hidden = matching.length !== 0;
  }
  $('#glossarySearch').addEventListener('input', (event) => renderGlossary(event.target.value));

  function renderQuiz() {
    const complete = quizIndex >= questions.length;
    const submit = $('#quizSubmit');
    const next = $('#quizNext');
    if (complete) {
      $('#quizCounter').textContent = 'QUIZ COMPLETE';
      $('#quizScore').textContent = `SCORE ${quizScore} / ${questions.length}`;
      $('#quizProgressFill').style.width = '100%';
      $('#quizQuestion').innerHTML = `<div class="quizFinish"><span class="miniLabel">FIELD CHECK COMPLETE</span><h3>${quizScore} of ${questions.length} correct</h3><p>${quizScore === questions.length ? 'Excellent — you are reasoning from the right layer and the evidence.' : 'Good practice. Review the explanations and try again to strengthen the mental model.'}</p></div>`;
      $('#quizFeedback').textContent = '';
      submit.hidden = true;
      next.hidden = true;
      return;
    }
    const question = questions[quizIndex];
    $('#quizCounter').textContent = `QUESTION ${quizIndex + 1} / ${questions.length}`;
    $('#quizScore').textContent = `SCORE ${quizScore}`;
    $('#quizProgressFill').style.width = `${((quizIndex + (quizAnswered ? 1 : 0)) / questions.length) * 100}%`;
    $('#quizQuestion').innerHTML = `<h3>${escapeHTML(question.q)}</h3><div class="quizAnswers">${question.answers.map((answer, index) => `<label class="quizOption${quizAnswered && index === question.correct ? ' correct' : (quizAnswered && index === quizSelected ? ' incorrect' : '')}"><input type="radio" name="quizAnswer" value="${index}"${quizAnswered ? ' disabled' : ''}${quizAnswered && index === quizSelected ? ' checked' : ''}><span>${escapeHTML(answer)}</span></label>`).join('')}</div>`;
    submit.hidden = quizAnswered;
    next.hidden = !quizAnswered;
    next.textContent = quizIndex === questions.length - 1 ? 'See results →' : 'Next question →';
  }
  $('#quizSubmit').addEventListener('click', () => {
    if (quizAnswered || quizIndex >= questions.length) return;
    const selection = $('input[name="quizAnswer"]:checked', $('#quizQuestion'));
    const feedback = $('#quizFeedback');
    if (!selection) { feedback.className = 'quizFeedback bad'; feedback.textContent = 'Choose an answer before checking.'; return; }
    const question = questions[quizIndex];
    const selected = Number(selection.value);
    quizSelected = selected;
    quizAnswered = true;
    const correct = selected === question.correct;
    if (correct) quizScore += 1;
    feedback.className = `quizFeedback ${correct ? 'good' : 'bad'}`;
    feedback.textContent = `${correct ? 'Correct. ' : 'Not quite. '}${question.explain}`;
    renderQuiz();
  });
  $('#quizNext').addEventListener('click', () => {
    if (!quizAnswered) return;
    quizIndex += 1;
    quizAnswered = false;
    quizSelected = null;
    $('#quizFeedback').textContent = '';
    $('#quizFeedback').className = 'quizFeedback';
    renderQuiz();
  });
  $('#quizReset').addEventListener('click', () => {
    quizIndex = 0; quizScore = 0; quizAnswered = false; quizSelected = null;
    $('#quizFeedback').textContent = ''; $('#quizFeedback').className = 'quizFeedback';
    renderQuiz();
  });

  function setTheme(theme) {
    const selected = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = selected;
    const button = $('#themeToggle');
    const light = selected === 'light';
    button.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    button.title = light ? 'Switch to dark theme' : 'Switch to light theme';
    $('span', button).textContent = light ? '☾' : '☼';
    try { window.localStorage.setItem('network-atlas-theme', selected); } catch (_) { /* Storage is optional. */ }
  }
  try {
    const savedTheme = window.localStorage.getItem('network-atlas-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
  } catch (_) { /* Storage is optional. */ }
  $('#themeToggle').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

  $('#copyCommand').addEventListener('click', async () => {
    const button = $('#copyCommand');
    const command = $('#lessonCommand').textContent;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(command);
      else {
        const area = document.createElement('textarea');
        area.value = command; area.style.position = 'fixed'; area.style.opacity = '0';
        document.body.append(area); area.select();
        const ok = document.execCommand('copy'); area.remove();
        if (!ok) throw new Error('Copy was not available');
      }
      button.textContent = 'COPIED';
    } catch (_) { button.textContent = 'SELECT TEXT'; }
    window.setTimeout(() => { button.textContent = 'COPY'; }, 1500);
  });

  const menuToggle = $('#menuToggle');
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    $('#topNav').classList.toggle('open', open);
  });
  $$('#topNav a').forEach((link) => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    $('#topNav').classList.remove('open');
  }));

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
    if (event.key === '/' && !['input', 'textarea', 'select'].includes(tag) && !target.isContentEditable) {
      event.preventDefault(); $('#glossarySearch').focus(); return;
    }
    if (['input', 'textarea', 'select'].includes(tag) || target.isContentEditable || event.altKey || event.ctrlKey || event.metaKey) return;
    if (target.closest && target.closest('[role="tablist"], #journeyTrack, #topologyChoices, #quizQuestion, #topNav')) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); setLesson(currentLesson - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); setLesson(currentLesson + 1); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) togglePlayback();
  });

  buildSteps();
  renderLesson();
  buildLayerExplorer();
  renderRequestJourney();
  drawTopology(selectedTopology);
  renderGlossary();
  renderQuiz();
  calculateSubnet();
  renderPlayState();
  if (playing) restartProgress();
})();
