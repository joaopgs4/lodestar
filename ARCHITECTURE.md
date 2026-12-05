# Lodestar: logical topology and workings

Lodestar is the knowledge resolution network for local AI. Small models on phones, PCs, cars and TVs resolve what they can't know (anything after their training cutoff) through a shared, signed, licensed cache. They don't crawl the web themselves. It works like DNS, but it resolves **intents to knowledge packets** instead of **names to addresses**.

The diagrams below are the source of truth for the website's diagrams (`src/components/diagrams/`). Numbers are the 2035 design-fiction figures used across the site (`src/data/facts.ts`).

| DNS concept | Lodestar equivalent |
|---|---|
| Stub resolver in the OS | **KRP client** inside the model runtime |
| Local DNS cache + preloaded zone | **Knowledge cache + weekly Cutoff Patch** (52% of answers) |
| Oblivious DoH (RFC 9230) / OHTTP (RFC 9458) | **Oblivious relays** run by third parties |
| ISP recursive resolver / CDN edge | **Lodestar Edge** inside carriers and IXPs (38% of answers) |
| Recursive resolver walking the hierarchy | **Regional resolver** (8.5% of answers) |
| Root zone + NS records | **Registry**: who is authoritative for which topic |
| Authoritative server | **Packet Forge** compiling from authoritative sources (1.5%) |
| DNSSEC chain of trust | Registry key → publisher key → packet signature |
| TTL | Freshness class: eternal / slow / daily / fast / live |
| NXDOMAIN | **NXKNOWLEDGE** ("nobody knows yet", so don't guess) |
| IXFR (incremental zone transfer) | **Cutoff Patch** (weekly world-knowledge diff) |
| Split-horizon DNS | **Private Zones** for enterprises and governments |

---

## 1. Logical topology

Requests flow left to right and signed packets flow back. Knowledge flows from authoritative sources into the core, where it is compiled once and then cached at every layer on its way to devices.

```mermaid
flowchart LR
  subgraph DEV["Your device: phone, PC, car, TV"]
    direction TB
    M["Local model<br/>3–8B, plateau-class"]
    C["KRP client<br/>gap to intent<br/>verifies signatures"]
    K[("Knowledge cache<br/>+ weekly Cutoff Patch<br/>52% answered here")]
    M <--> C
    C <--> K
  end

  subgraph PRIV["Privacy layer"]
    R["Oblivious relay<br/>sees who, never what"]
  end

  subgraph NET["Lodestar network"]
    E[("Lodestar Edge<br/>inside 236 ISPs and IXPs<br/>38% answered here")]
    RR["Regional resolver<br/>planning, aliasing, assembly<br/>8.5% answered here"]
  end

  subgraph CORE["Lodestar core"]
    REG["Registry<br/>who is authoritative for what"]
    F["Packet Forge<br/>compile once, sign<br/>1.5% of resolutions"]
    T["Trust engine<br/>anti-poisoning"]
    P["Patch builder"]
    L[("Settlement ledger")]
  end

  subgraph SRC["Authoritative sources"]
    PUB["Publishers<br/>KRP push feeds"]
    LIVE["Live feeds"]
    WEB["Open web<br/>polite fetch, once per TTL"]
  end

  C <-->|"encrypted intent / signed packet"| R
  R <-->|"anonymous query / signed packet"| E
  E <-->|"on miss / packet + TTL"| RR
  RR <-->|"authority lookup"| REG
  RR <-->|"compile / packet"| F
  F <--> T
  F --> P
  PUB -->|"push"| F
  WEB -->|"pull once per TTL"| F
  LIVE -->|"push / invalidate"| F
  P -.->|"Cutoff Patch, weekly (see section 4)"| E
  F -.->|"attribution weights"| L

  classDef sun fill:#FFD21F,stroke:#18150A,color:#18150A
  classDef wash fill:#FFFAE8,stroke:#C98F00,color:#18150A
  classDef plain fill:#FFFFFF,stroke:#DCD2B0,color:#18150A
  class E,RR sun
  class REG,F,T,P,L wash
  class M,C,K,R,PUB,LIVE,WEB plain
```

Private Zones (enterprise and government sources) attach to regional resolvers as split-horizon zones. The Cutoff Patch path is detailed in section 4, and the money path (ledger → publishers and edge hosts) in sections 5–6.

---

## 2. Anatomy of a resolution (hit and miss paths)

Shares of the 16.3B resolutions a day: on device 52%, edge 38%, regional resolver 8.5%, cold compile 1.5%.

```mermaid
sequenceDiagram
  autonumber
  participant M as Local model
  participant C as KRP client + cache
  participant R as Oblivious relay
  participant E as Lodestar Edge
  participant RR as Regional resolver
  participant REG as Registry
  participant F as Packet Forge
  participant S as Authoritative sources

  M->>C: knowledge gap as intent, e.g. review.consensus · Starfall Odyssey II · en
  alt On device (52%)
    C-->>M: packet from cache or Cutoff Patch, still within TTL (about 2 ms, 0 bytes)
  else Leaves the device
    C->>R: query encrypted to the resolver key
    Note over R: relay knows the IP, not the question
    R->>E: anonymous query
    alt Edge hit (38%)
      E-->>R: signed packet (about 9 ms)
    else Edge miss
      E->>RR: forward
      alt Warm at resolver (8.5%)
        RR-->>E: assemble packet from cached fragments
      else Cold compile (1.5%)
        RR->>RR: alias entity and plan sub-intents
        RR->>REG: who is authoritative for games.reviews in en, es, pt?
        REG-->>RR: 7 sources with keys and reputation
        RR->>F: compile
        F->>S: pull via KRP feeds, or one polite fetch
        S-->>F: claims
        F->>F: extract, cross-check, keep disagreements, weight attribution, sign
        F-->>RR: signed packet, TTL 6h
        RR-->>E: packet, now cached for everyone in the region
      end
      E-->>R: signed packet
    end
    R-->>C: signed packet
    C->>C: verify chain: Registry key, publisher key, Forge signature
    C-->>M: claims + sources
  end
  M->>M: answer in its own words, with credits
  C--)C: +1 to encrypted aggregate counter (for settlement)
```

---

## 3. Packet lifecycle and freshness (TTL)

```mermaid
flowchart LR
  N(("new fact")) -->|"first request"| C["Compiled<br/>by the Forge, signed"]
  C --> FR["Fresh<br/>cached at resolver and edges,<br/>served to millions"]
  FR -->|"top question in its region"| IP["In the Cutoff Patch<br/>lives on devices until TTL"]
  FR -->|"TTL expires"| ST["Stale"]
  FR -->|"live source pushes update"| IV["Invalidated"]
  FR -->|"fact-flip or manipulation"| Q["Quarantined"]
  ST -->|"next request"| C
  IV -->|"recompile"| C
  Q -->|"re-verified"| C
  Q -->|"rejected"| X(("dropped"))

  classDef sun fill:#FFD21F,stroke:#18150A,color:#18150A
  classDef wash fill:#FFFAE8,stroke:#C98F00,color:#18150A
  class FR sun
  class C,IP,ST,IV,Q wash
```

If a source is unreachable when a stale packet is requested, the resolver serves the last good answer with status `STALE` and its age, like DNS serve-stale (RFC 8767).

| Freshness class | Examples | TTL | Usually served from |
|---|---|---|---|
| `eternal` | history, geography, math | ∞ (in the weights) | model weights |
| `slow` | laws, specs, biographies | 30 days | Cutoff Patch |
| `daily` | prices, reviews, schedules | 6–24 h | edge + patch |
| `fast` | news, weather, rankings | 5–15 min | edge |
| `live` | scores, transit, flights, markets | 1–60 s, push-invalidated | edge, via push |

---

## 4. Cutoff Patch pipeline

```mermaid
flowchart LR
  A["Aggregate demand signals<br/>(privacy-preserving counts)"] --> B["Rank new facts per<br/>region, language, model family"]
  REGS["Registry: model families<br/>and their training cutoffs"] --> B
  B --> C["Select packets changed since<br/>each model's cutoff"]
  C --> D["Compress and sign<br/>(about 18 MB a week)"]
  D --> E[("Lodestar Edges")]
  E -- "Wi-Fi or zero-rated download" --> F[("Device knowledge cache")]
  F --> G["52% of questions answered<br/>on device, even offline"]
```

---

## 5. Who pays: money flow (2035 run-rate)

Lodestar is web infrastructure. People never pay, and publishers never pay either (so ranking can't be bought). The companies that turn answers into products pay. Every dollar of **resolution revenue** is split 45% publishers, 8% edge hosts and 47% Lodestar. Private Zones revenue is not shared, because the content belongs to the customer.

```mermaid
flowchart LR
  OEM["Device makers and OS vendors<br/>Lodestar Inside<br/>$0.05–$0.18 per active device per month<br/>$335M"]
  API["Model and agent platforms<br/>Platform API<br/>$0.08 per 1,000 standard resolutions<br/>$120M"]
  ENT["Enterprises and governments<br/>Private Zones<br/>from $2,400 per zone per month<br/>$76M"]

  LED[("Lodestar settlement ledger<br/>$531M a year<br/>metered anonymously, settled monthly")]

  PUBS["Publishers<br/>45% of resolution revenue<br/>$205M"]
  EDGE["Edge hosts: carriers, ISPs, IXPs<br/>8% of resolution revenue<br/>$36M + transit savings"]
  LOD["Lodestar<br/>47% + Private Zones<br/>$290M: network, compute,<br/>trust and safety, R&D, margin"]

  OEM -- "$335M" --> LED
  API -- "$120M" --> LED
  ENT -- "$76M" --> LED
  LED -- "$205M" --> PUBS
  LED -- "$36M" --> EDGE
  LED -- "$290M" --> LOD

  PEOPLE["People"] -. "never pay: it comes with the device" .-> OEM

  classDef sun fill:#FFD21F,stroke:#18150A,color:#18150A
  classDef blue fill:#E3ECFB,stroke:#2F6FD6,color:#18150A
  classDef teal fill:#DDF3EC,stroke:#0E9F7E,color:#18150A
  classDef amber fill:#FFF1C7,stroke:#F2A600,color:#18150A
  class LED sun
  class PUBS blue
  class EDGE teal
  class LOD amber
```

---

## 6. Billing and settlement (monthly)

**RPR** (revenue per resolution) is the network rate. In 2035 it is $455M ÷ 5.95T resolutions ≈ **$0.0765 per 1,000**.

- `publisher payout = 0.45 × RPR × Σ(resolutions × attribution weight)`
- `edge-host payout = 0.08 × RPR × resolutions served from that edge` (for on-device answers, the edge that delivered the patch)
- `Lodestar = 0.47 × resolution revenue + Private Zones revenue`

```mermaid
sequenceDiagram
  autonumber
  participant D as Devices (millions)
  participant E as Edges
  participant A as Aggregation service (DAP-style)
  participant L as Settlement ledger
  participant B as Billing
  participant P as Publishers
  participant H as Edge hosts

  loop every resolution
    D->>D: +1 to encrypted counter (packet id, attribution weights)
    E->>E: +1 to served counter per edge
  end
  D->>A: encrypted counter shares (no identity, no per-person logs)
  E->>A: signed served-counts
  A->>L: totals per packet, per source, per edge (only aggregates)
  B->>L: revenue: device plans (flat), API (per 1,000 by class), Private Zones
  L->>L: RPR = resolution revenue ÷ resolutions
  L->>P: 45% × RPR × attributed units (itemized by section)
  L->>H: 8% × RPR × resolutions served
  Note over L: NXKNOWLEDGE answers, failed resolutions and Commons traffic are never billed
  Note over L,P: Statements audited yearly by an independent firm
```

Worked example (May 2035): a games outlet is part of 1.1B resolutions with an average attribution weight of 0.37, which gives 410M attributed units. 410M × 0.45 × $0.0765 / 1,000 ≈ **$14,100**.

---

## 7. Why customers pay instead of building it

```mermaid
flowchart TD
  Q{"Build our own resolver?"} --> A["Licenses: negotiate with thousands<br/>of publishers in 3+ languages"]
  Q --> B["Footprint: deals with 200+ carriers<br/>to place edges"]
  Q --> C["Cache economics: compile and license costs<br/>are fixed per fact, so cost per device ~ 1 / devices sharing"]
  Q --> D["Trust: anti-poisoning needs<br/>network-wide signals"]
  Q --> N["Neutrality: rivals won't use<br/>a competitor's index"]
  A & B & C & D & N --> R["Building alone at 10% market share<br/>costs about 10× more per device"]
  R --> S["Buy Lodestar: one config line,<br/>open protocol, leave anytime"]
```

---

## 8. Publisher onboarding

```mermaid
sequenceDiagram
  autonumber
  participant Pub as Publisher
  participant REG as Registry
  participant T as Trust engine
  participant F as Packet Forge
  participant L as Settlement ledger

  Pub->>REG: claim authority (domain, legal entity, topics, regions, languages)
  REG->>T: verify identity and track record
  T-->>REG: authority score per topic (earned, never bought)
  REG-->>Pub: signing key bound to topics
  Pub->>F: publish via KRP feed (granularity, embargo, TTL hint)
  F->>F: compile packets with attribution weights
  L-->>Pub: monthly royalty statement (45% × RPR × attributed units)
```
