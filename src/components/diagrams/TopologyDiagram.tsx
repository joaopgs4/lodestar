import { useState, type KeyboardEvent } from 'react'

type NodeDef = {
  id: string
  x: number
  y: number
  w: number
  h: number
  title: string
  subs: string[]
  stack?: boolean
  what: string
  analogy: string
  stat: string
}

// Geometry is in the SVG's 1200×660 coordinate space.
const NODES: NodeDef[] = [
  {
    id: 'model', x: 30, y: 62, w: 172, h: 68, title: 'Local model', subs: ['3–8B, plateau-class', 'reasons · plans · writes'],
    what: 'The small model on the device. Its weights hold reasoning and stable knowledge. When it hits something it cannot know (anything after its training cutoff), it hands the gap to the KRP client instead of guessing.',
    analogy: 'The application that wants to open a website.',
    stat: 'Weights for thinking, Lodestar for knowing',
  },
  {
    id: 'client', x: 30, y: 146, w: 172, h: 76, title: 'KRP client', subs: ['gap → intent + entity', 'verifies signatures'],
    what: 'A tiny library built into the model runtime. It turns a knowledge gap into a structured intent (“review.consensus · Starfall Odyssey II · pt-BR”), checks the local cache first, and verifies every packet’s signature chain before the model uses it.',
    analogy: 'The stub resolver in your operating system.',
    stat: '< 200 KB library',
  },
  {
    id: 'cache', x: 30, y: 238, w: 172, h: 80, title: 'Knowledge cache', subs: ['+ weekly Cutoff Patch', 'answers 52% offline'],
    what: 'Holds recent packets and the weekly Cutoff Patch: a compressed diff of what changed in the world since the model was trained, tuned to the region and language. Most questions never leave the device.',
    analogy: 'The local DNS cache plus a preloaded zone file.',
    stat: '52% of resolutions answered on device',
  },
  {
    id: 'relay', x: 286, y: 118, w: 150, h: 132, title: 'Oblivious relay', subs: ['run by carriers,', 'universities & NGOs', 'sees who, never what'],
    what: 'Every query is encrypted to the resolver’s key and sent through an independent relay. The relay knows your IP but cannot read the query; Lodestar can read the query but never learns your IP. No single party can link a person to a question.',
    analogy: 'Oblivious DNS-over-HTTPS (RFC 9230) and Oblivious HTTP (RFC 9458).',
    stat: '31 independent relay operators',
  },
  {
    id: 'edge', x: 506, y: 104, w: 170, h: 160, stack: true, title: 'Lodestar Edge', subs: ['inside 236 networks', 'hot packets, TTL-aware', 'answers 38%', 'median 16 ms'],
    what: 'Appliances installed for free inside carriers, ISPs and internet exchange points, like Netflix Open Connect boxes. They hold the hottest packets for their region and serve them in milliseconds without the request ever crossing an international link.',
    analogy: 'A CDN edge, or your ISP’s recursive resolver cache.',
    stat: '1,420 edges in 19 countries',
  },
  {
    id: 'resolver', x: 746, y: 104, w: 170, h: 160, title: 'Regional resolver', subs: ['query planning', 'entity aliasing', 'packet assembly', 'answers 8.5%'],
    what: 'Handles what the edge does not have. It normalizes the intent (“GTA6”, “gta vi”, “o novo GTA” → one entity), splits complex questions, assembles packets from warm fragments, and only asks the core to compile when something is truly new.',
    analogy: 'A recursive resolver walking the hierarchy on your behalf.',
    stat: '9 regions: GRU · GIG · CNF · EZE · SCL · LIM · BOG · MEX · QRO',
  },
  {
    id: 'registry', x: 1010, y: 62, w: 166, h: 76, title: 'Registry', subs: ['who is authoritative', 'for which topic'],
    what: 'The authority map of the network: which sources are authoritative for which topics, entities, regions and languages, with their signing keys and track record. Authority is earned through verification and accuracy, never bought.',
    analogy: 'The root zone and NS records: who is authoritative for this name?',
    stat: '41M authority records',
  },
  {
    id: 'forge', x: 1010, y: 148, w: 166, h: 76, title: 'Packet Forge', subs: ['fetch · extract', 'cross-check · sign'],
    what: 'Compiles a knowledge packet once: it pulls from authoritative push feeds (or fetches politely, once per TTL), extracts atomic claims, cross-checks them across sources, attaches attribution weights and signs the result.',
    analogy: 'The authoritative server generating a signed answer.',
    stat: 'Only 1.5% of resolutions need a compile',
  },
  {
    id: 'trust', x: 1010, y: 234, w: 166, h: 76, title: 'Trust engine', subs: ['source reputation', 'anti-poisoning'],
    what: 'Defends the cache. It scores source reputation per topic, requires corroboration for high-impact claims, catches sudden “fact flips” and coordinated manipulation, and sends health, elections and finance to a human review desk.',
    analogy: 'DNSSEC validation plus a spam filter that learns from the whole network.',
    stat: '24/7 review desk in PT · ES · EN',
  },
  {
    id: 'patch', x: 1010, y: 320, w: 166, h: 76, title: 'Patch builder', subs: ['weekly “since your', 'cutoff” diffs'],
    what: 'Builds the weekly Cutoff Patch for each model family, region and language: the facts that changed since the model was trained, ranked by how likely people in that region are to ask about them.',
    analogy: 'An incremental zone transfer (IXFR), but for world knowledge.',
    stat: '≈ 18 MB per week, delivered on Wi-Fi',
  },
  {
    id: 'ledger', x: 1010, y: 406, w: 166, h: 76, title: 'Settlement ledger', subs: ['anonymous metering', 'royalties · rev-share'],
    what: 'Counts resolutions and source attributions using privacy-preserving aggregation (no per-person logs), then pays out monthly: 45% of resolution revenue to publishers and 8% to the carriers hosting edges.',
    analogy: 'A card network’s clearing house, or a music rights collective like ECAD.',
    stat: '$205M paid to publishers in the last 12 months',
  },
  {
    id: 'web', x: 522, y: 438, w: 186, h: 72, title: 'Open web', subs: ['polite fallback fetch,', 'once per TTL'],
    what: 'For sources without a KRP feed, the Forge fetches politely from a single published IP range, honoring robots rules and rate limits, and only once per TTL however many people ask.',
    analogy: 'An origin server behind a CDN.',
    stat: '−94% crawler load on partner sites',
  },
  {
    id: 'live', x: 718, y: 438, w: 182, h: 72, title: 'Live feeds', subs: ['scores · transit ·', 'markets · weather'],
    what: 'Sub-minute sources push updates straight to the edges, so a score or a metro outage invalidates the cached packet within seconds.',
    analogy: 'DNS NOTIFY: the authority tells caches to refresh now.',
    stat: 'TTL 1–60 s, push-invalidated',
  },
  {
    id: 'publishers', x: 522, y: 520, w: 186, h: 72, title: 'Publishers', subs: ['KRP push feeds', '18,400 paid monthly'],
    what: 'News outlets, reviewers, reference works and public bodies publish structured updates through a KRP feed. They set packet granularity, embargoes and TTL hints, and they earn royalties every time their content is part of an answer.',
    analogy: 'The authoritative name servers that own each zone.',
    stat: 'Publishers never pay Lodestar',
  },
  {
    id: 'zones', x: 718, y: 520, w: 182, h: 72, title: 'Private zones', subs: ['enterprise & government', 'split-horizon knowledge'],
    what: 'Companies and governments run Lodestar resolvers inside their own networks. Their internal documents become authoritative zones that only their own devices can resolve.',
    analogy: 'Split-horizon DNS: internal names that resolve only inside the company.',
    stat: '≈ 1,900 organizations',
  },
]

const ZONES = [
  { x: 16, y: 44, w: 200, h: 308, label: 'YOUR DEVICE', core: false },
  { x: 272, y: 44, w: 178, h: 308, label: 'PRIVACY LAYER', core: false },
  { x: 492, y: 44, w: 438, h: 308, label: 'LODESTAR NETWORK', core: false },
  { x: 980, y: 44, w: 208, h: 460, label: 'LODESTAR CORE', core: true },
  { x: 508, y: 400, w: 408, h: 206, label: 'AUTHORITATIVE SOURCES', core: false },
]

const REQ_Y = 176
const RES_Y = 193

function FlowPair({ x1, x2, top, bottom }: { x1: number; x2: number; top: string[]; bottom?: string[] }) {
  const mid = (x1 + x2) / 2
  return (
    <g>
      <path className="flow flow--req flow--anim" d={`M${x1} ${REQ_Y} H${x2 - 4}`} markerEnd="url(#ah-ink)" />
      <path className="flow flow--res flow--anim" d={`M${x2} ${RES_Y} H${x1 + 4}`} markerEnd="url(#ah-amber)" />
      {top.map((t, i) => (
        <text key={t} className="t-flow" x={mid} y={REQ_Y - 22 + i * 12} textAnchor="middle">
          {t}
        </text>
      ))}
      {bottom?.map((t, i) => (
        <text key={t} className="t-flow" x={mid} y={RES_Y + 18 + i * 12} textAnchor="middle">
          {t}
        </text>
      ))}
    </g>
  )
}

export default function TopologyDiagram() {
  const [active, setActive] = useState('edge')
  const node = NODES.find((n) => n.id === active)!

  const onKey = (e: KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setActive(id)
    }
  }

  return (
    <figure className="diagram" style={{ margin: 0 }}>
      <div className="diagram__scroll">
        <svg className="dg" viewBox="0 0 1200 660" role="group" aria-label="Lodestar logical topology. Select a component to inspect it.">
          <defs>
            {[
              ['ah-ink', 'var(--ink)'],
              ['ah-amber', 'var(--sun-deep)'],
              ['ah-blue', 'var(--c-publisher)'],
              ['ah-violet', 'var(--c-device)'],
            ].map(([id, color]) => (
              <marker key={id} id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill={color} />
              </marker>
            ))}
          </defs>

          {/* zones */}
          {ZONES.map((z) => (
            <g key={z.label}>
              <rect className={`zone${z.core ? ' zone--core' : ''}`} x={z.x} y={z.y} width={z.w} height={z.h} rx={16} />
              <text className="t-zone" x={z.x + 14} y={z.y + (z.label === 'AUTHORITATIVE SOURCES' ? 24 : -12)}>
                {z.label}
              </text>
            </g>
          ))}
          <text className="t-sub" x={30} y={341}>
            phones · PCs · cars · TVs
          </text>

          {/* intra-device links */}
          <path className="flow flow--req" d="M116 130 V146" />
          <path className="flow flow--req" d="M116 222 V238" />

          {/* core bus */}
          <path d="M996 82 V503" stroke="var(--sun-deep)" strokeWidth="3" strokeLinecap="round" />
          {[100, 186, 272, 358, 444].map((y) => (
            <path key={y} d={`M996 ${y} H1010`} stroke="var(--sun-deep)" strokeWidth="2" />
          ))}

          {/* request / response pairs along the top band */}
          <FlowPair x1={202} x2={286} top={['encrypted', 'intent']} bottom={['signed', 'packet']} />
          <FlowPair x1={436} x2={506} top={['anonymous', 'query']} />
          <FlowPair x1={686} x2={746} top={['on edge', 'miss']} />
          <FlowPair x1={916} x2={996} top={['compile', 'once']} />

          {/* knowledge supply: sources → core */}
          <path className="flow flow--supply flow--anim" d="M916 503 H990" markerEnd="url(#ah-blue)" />
          <text className="t-flow" x={948} y={480} textAnchor="middle">pull or</text>
          <text className="t-flow" x={948} y={492} textAnchor="middle">push</text>

          {/* Cutoff Patch channel: core → device */}
          <path className="flow flow--patch flow--dotted" d="M996 376 H186 V322" markerEnd="url(#ah-violet)" strokeWidth="2.4" />
          <text className="t-flow" x={560} y={369} textAnchor="middle" style={{ fill: 'var(--c-device)', fontWeight: 600 }}>
            CUTOFF PATCH · weekly “since your cutoff” diff, broadcast through edges
          </text>

          {/* royalties: ledger → publishers */}
          <path className="flow flow--res flow--dotted" d="M1093 482 V628 H615 V596" markerEnd="url(#ah-amber)" strokeWidth="2.4" />
          <text className="t-flow" x={860} y={648} textAnchor="middle" style={{ fill: 'var(--sun-deep)', fontWeight: 600 }}>
            ROYALTIES · 45% of resolution revenue, paid monthly
          </text>

          {/* nodes */}
          {NODES.map((n) => (
            <g
              key={n.id}
              className={`node${active === n.id ? ' is-active' : ''}`}
              tabIndex={0}
              role="button"
              aria-pressed={active === n.id}
              aria-label={`${n.title}: ${n.subs.join(', ')}`}
              onClick={() => setActive(n.id)}
              onKeyDown={(e) => onKey(e, n.id)}
            >
              {n.stack && (
                <>
                  <rect x={n.x + 10} y={n.y + 10} width={n.w} height={n.h} rx={12} fill="#fff" stroke="var(--line)" />
                  <rect x={n.x + 5} y={n.y + 5} width={n.w} height={n.h} rx={12} fill="#fff" stroke="var(--line-strong)" />
                </>
              )}
              <rect className="box" x={n.x} y={n.y} width={n.w} height={n.h} rx={12} />
              <text className="t-title" x={n.x + 14} y={n.y + 25}>
                {n.title}
              </text>
              {n.subs.map((s, i) => (
                <text key={s} className="t-sub" x={n.x + 14} y={n.y + 44 + i * 16}>
                  {s}
                </text>
              ))}
            </g>
          ))}
        </svg>
      </div>
      <p className="diagram__hint">Scroll sideways to see the whole network. Tap any box to inspect it.</p>
      <div className="dg-legend" aria-hidden="true">
        <span>
          <i /> request (intent)
        </span>
        <span>
          <i style={{ borderColor: 'var(--sun-deep)' }} /> response (signed packet)
        </span>
        <span>
          <i style={{ borderColor: 'var(--c-publisher)' }} /> knowledge supply
        </span>
        <span>
          <i style={{ borderColor: 'var(--c-device)', borderTopStyle: 'dotted' }} /> Cutoff Patch
        </span>
        <span>
          <i style={{ borderColor: 'var(--sun-deep)', borderTopStyle: 'dotted' }} /> money (royalties)
        </span>
      </div>
      <figcaption className="inspector" aria-live="polite">
        <div>
          <div className="kicker">Selected component</div>
          <h3>{node.title}</h3>
          <p>{node.what}</p>
        </div>
        <div className="stack">
          <div className="analogy">
            <b>DNS analogy</b>
            {node.analogy}
          </div>
          <div className="analogy">
            <b>In numbers (2035)</b>
            {node.stat}
          </div>
        </div>
      </figcaption>
    </figure>
  )
}
