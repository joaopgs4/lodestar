import { Link } from 'react-router-dom'
import { CodeBlock } from '../components/CodeBlock'
import { Arrow } from '../components/Icon'
import { PageHero, usePageTitle } from '../components/Layout'

const CONFIG = `# model-runtime.toml (any KRP-aware runtime)
[knowledge]
resolver = "krp://north.lodestar.net"  # public anycast
discover_edge = true                    # use carrier edge
patch_channel = "weekly"                # Cutoff Patch
max_packet_tokens = 600
on_nxknowledge = "say_so"               # never guess`

const TS = `import { resolve } from "@lodestar/krp"

const packet = await resolve({
  intent: "review.consensus",
  subject: "Starfall Odyssey II",
  locale: "pt-BR",
  budget: { tokens: 400 },
})

if (packet.status === "NXKNOWLEDGE") {
  return "Ainda não há avaliações publicadas."
}
// packet.claims → feed straight into the model's context
// packet.sources → render as credits (required by KRP)`

const PY = `from lodestar import krp

packet = krp.resolve(
    intent="transit.status",
    subject="cdmx-metro",
    locale="es-MX",
    live=True,          # stream push updates
)

for claim in packet.claims:
    print(claim.text, claim.confidence)`

const PACKET = `{
  "krp": "3.1",
  "type": "DIGEST",
  "status": "NOERROR",
  "intent": "review.consensus",
  "entity": "game/starfall-odyssey-2",
  "aliases_matched": ["starfall 2", "so2"],
  "locale": "en",
  "claims": [
    { "text": "Critic average 87/100 (n=41)", "confidence": 0.97, "sources": ["pixeltribune", "jogatina-br"] },
    { "text": "Performance on 2033 handhelds", "status": "CONTESTED",
      "views": [ { "text": "smooth at 40 fps", "sources": ["jogatina-br"] },
                 { "text": "frequent drops", "sources": ["arcade-abierto"] } ] }
  ],
  "attribution": { "pixeltribune": 0.24, "jogatina-br": 0.2, "arcade-abierto": 0.18, "…": 0.38 },
  "ttl": 21600,
  "freshness": "daily",
  "license": "LBL-2035 (blanket, attribution required)",
  "served_by": "edge/MEX-11",
  "tokens": 342,
  "sig": "ed25519:41d0…7c9e"
}`

const RECORDS = [
  ['FACT', 'A / AAAA', 'One atomic claim with sources and confidence'],
  ['AUTH', 'NS', 'Who is authoritative for a topic, entity or region'],
  ['ALIAS', 'CNAME', 'Maps names to one canonical entity (“GTA6” → game/gta-6)'],
  ['DIGEST', 'TXT (sort of)', 'Multi-source synthesis with attribution weights'],
  ['LIVE', 'NOTIFY', 'Pointer to a push stream; TTL ≤ 60 s'],
  ['DISPUTE', 'n/a', 'Contested claim, with each view and its sources'],
  ['PATCH', 'IXFR', 'Weekly delta of world knowledge since a model’s cutoff'],
]

const STATUS = [
  ['NOERROR', 'NOERROR', 'Answer found and verified'],
  ['NXKNOWLEDGE', 'NXDOMAIN', 'No authoritative answer exists (yet). Say so, don’t guess'],
  ['CONTESTED', 'n/a', 'Credible sources disagree; all views returned'],
  ['EMBARGOED', 'n/a', 'Known, but the publisher’s embargo hasn’t lifted'],
  ['STALE', 'serve-stale (RFC 8767)', 'Source unreachable; last good answer with its age'],
  ['REFUSED', 'REFUSED', 'Policy refusal, e.g. personal data about private individuals'],
]

export default function Developers() {
  usePageTitle('Developers')
  return (
    <>
      <PageHero
        eyebrow="Developers · KRP 3.1"
        title={
          <>
            Point your model <span className="mark">north</span>.
          </>
        }
        lead="KRP, the Knowledge Resolution Protocol, is an open standard. Any model runtime can speak it, and any organization can run a resolver. Lodestar runs the largest network in Latin America, with a free tier of 1M resolutions a month."
      >
        <div className="btn-row" style={{ marginTop: 28 }}>
          <Link to="/demo" className="btn btn--ink">
            Try it live <Arrow />
          </Link>
          <Link to="/who-pays" className="btn btn--ghost">
            API pricing
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Quickstart</div>
            <h2>One line of config, or three lines of code.</h2>
          </div>
          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            <div className="stack">
              <CodeBlock lang="toml" title="configure a runtime" code={CONFIG} />
              <CodeBlock lang="py" title="python" code={PY} />
            </div>
            <CodeBlock lang="ts" title="typescript" code={TS} />
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">Packet anatomy</div>
            <h2>
              Built for small <span className="mark">context windows</span>.
            </h2>
            <p className="lead">
              A packet is what the model reads: atomic claims, confidence, sources and attribution weights, signed. The median
              packet is 190 tokens, so a 4B model can use five of them without losing the thread.
            </p>
            <ul className="checks">
              <li>Claims are atomic, so models can quote them without paraphrasing errors</li>
              <li>Disagreements are explicit (CONTESTED), never averaged away</li>
              <li>Attribution weights drive both credits on screen and royalties</li>
              <li>TTL and freshness class tell every cache how long it stays true</li>
            </ul>
          </div>
          <CodeBlock lang="json" wrap title="application/krp+json" code={PACKET} />
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start' }}>
          <div>
            <div className="eyebrow">Record types</div>
            <h3 style={{ fontSize: '1.7rem' }}>If you know DNS, you know KRP.</h3>
            <div className="table-wrap" style={{ marginTop: 18 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>KRP</th>
                    <th>DNS cousin</th>
                    <th>Carries</th>
                  </tr>
                </thead>
                <tbody>
                  {RECORDS.map(([k, d, c]) => (
                    <tr key={k}>
                      <td>
                        <code>{k}</code>
                      </td>
                      <td className="muted">{d}</td>
                      <td>{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <div className="eyebrow">Status codes</div>
            <h3 style={{ fontSize: '1.7rem' }}>Honest answers, including “nobody knows”.</h3>
            <div className="table-wrap" style={{ marginTop: 18 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>DNS cousin</th>
                    <th>Meaning</th>
                  </tr>
                </thead>
                <tbody>
                  {STATUS.map(([k, d, c]) => (
                    <tr key={k}>
                      <td>
                        <code>{k}</code>
                      </td>
                      <td className="muted">{d}</td>
                      <td>{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Resolvers</div>
            <h2>
              Where to point it.
            </h2>
          </div>
          <div className="grid grid-3">
            <div className="card card--night" style={{ border: '1px solid var(--night-line)' }}>
              <div className="kicker" style={{ color: 'var(--sun)' }}>
                Public anycast
              </div>
              <code style={{ background: 'none', border: 0, color: '#fff', fontSize: '1rem', padding: 0 }}>krp://north.lodestar.net</code>
              <p style={{ marginTop: 10 }}>Nearest healthy region, automatically. Edge discovery on by default.</p>
            </div>
            <div className="card card--night" style={{ border: '1px solid var(--night-line)' }}>
              <div className="kicker" style={{ color: 'var(--sun)' }}>
                Regional
              </div>
              <code style={{ background: 'none', border: 0, color: '#fff', fontSize: '1rem', padding: 0 }}>krp://gru.lodestar.net</code>
              <p style={{ marginTop: 10 }}>GRU · GIG · CNF · EZE · SCL · LIM · BOG · MEX · QRO, for data-residency needs.</p>
            </div>
            <div className="card card--night" style={{ border: '1px solid var(--night-line)' }}>
              <div className="kicker" style={{ color: 'var(--sun)' }}>
                Private zones
              </div>
              <code style={{ background: 'none', border: 0, color: '#fff', fontSize: '1rem', padding: 0 }}>krp://acme.zone.lodestar.net</code>
              <p style={{ marginTop: 10 }}>Split-horizon: your internal knowledge plus the public network, in one call.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
