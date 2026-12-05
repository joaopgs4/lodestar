import { Link } from 'react-router-dom'
import LifecycleStepper from '../components/diagrams/LifecycleStepper'
import TopologyDiagram from '../components/diagrams/TopologyDiagram'
import { Arrow, Icon } from '../components/Icon'
import { CtaBand, PageHero, usePageTitle } from '../components/Layout'
import SegmentedBar from '../components/SegmentedBar'
import { FACTS, compact } from '../data/facts'

const BLOCKS = [
  {
    icon: 'registry', title: 'The Registry', dns: 'root zone + NS records',
    text: 'A living map of who is authoritative for what: topics, entities, regions and languages, with signing keys and track records. Your model never needs a hard-coded list of sites again.',
  },
  {
    icon: 'edge', title: 'Edges & resolvers', dns: 'recursive resolvers + CDN',
    text: 'A hierarchy of caches. Edges sit inside carriers, a few milliseconds from the user. Regional resolvers plan queries and assemble packets. Each layer honors the packet’s TTL.',
  },
  {
    icon: 'packet', title: 'Knowledge packets', dns: 'resource records',
    text: 'Not web pages: compact, signed bundles of atomic claims with sources, confidence and attribution weights, sized for small context windows (median 190 tokens).',
  },
  {
    icon: 'bolt', title: 'The Packet Forge', dns: 'authoritative answer',
    text: 'When something is truly new, the Forge compiles it once: pulls from push feeds or fetches politely, extracts claims, cross-checks sources and keeps disagreements visible.',
  },
  {
    icon: 'patch', title: 'Cutoff Patches', dns: 'incremental zone transfer (IXFR)',
    text: 'A weekly diff of what changed in the world since your model was trained, for your region and language. It is why 52% of questions never leave the device, even offline.',
  },
  {
    icon: 'relay', title: 'Oblivious relays', dns: 'Oblivious DoH (RFC 9230)',
    text: 'Independent operators forward encrypted queries. The relay knows who but not what; Lodestar knows what but not who. Nobody holds both.',
  },
]

const TTL = [
  { cls: 'eternal', ex: 'history, geography, math, how-tos', ttl: '∞, lives in the weights', where: 'model weights' },
  { cls: 'slow', ex: 'laws, specs, biographies, rules', ttl: '30 days', where: 'Cutoff Patch' },
  { cls: 'daily', ex: 'prices, reviews, schedules', ttl: '6–24 hours', where: 'edge + patch' },
  { cls: 'fast', ex: 'news, weather, rankings', ttl: '5–15 minutes', where: 'edge' },
  { cls: 'live', ex: 'scores, transit, flights, markets', ttl: '1–60 seconds, push-invalidated', where: 'edge, via push' },
]

export default function HowItWorks() {
  usePageTitle('How it works')
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={
          <>
            Think DNS, but for <span className="mark">knowledge</span>.
          </>
        }
        lead="DNS made the internet usable by answering one question billions of times a day: where is this name? Lodestar answers the question every small model has: what is true right now, and who says so? It answers once, caches the answer everywhere, and signs it."
      />

      <section className="section section--tight">
        <div className="container grid grid-2">
          <div className="card">
            <div className="kicker">1985 · DNS</div>
            <h3>Name → address</h3>
            <pre className="code" style={{ marginTop: 14 }}>
              <code>
                <span className="tok-c">$ dig example.com</span>
                {'\n'}example.com. <span className="tok-n">300</span> IN A <span className="tok-s">192.0.2.10</span>
              </code>
            </pre>
            <p style={{ marginTop: 14 }}>A tiny, static answer cached in thousands of places for its TTL. Nobody re-asks the authority each time.</p>
          </div>
          <div className="card card--wash" style={{ borderColor: 'var(--sun-strong)' }}>
            <div className="kicker">2028 · KRP (Knowledge Resolution Protocol)</div>
            <h3>Intent → signed knowledge packet</h3>
            <pre className="code" style={{ marginTop: 14 }}>
              <code>
                <span className="tok-c">$ krp resolve "is starfall odyssey ii worth it?"</span>
                {'\n'}review.consensus game/starfall-odyssey-2 <span className="tok-n">6h</span> DIGEST
                {'\n'}  <span className="tok-s">"critics 87/100 (n=41) · co-op praised"</span>
                {'\n'}  sources=<span className="tok-n">7</span> sig=<span className="tok-s">ed25519:41d0…</span>
              </code>
            </pre>
            <p style={{ marginTop: 14 }}>The same idea, applied to facts: resolved by intent, cached for its TTL, attributed and verifiable.</p>
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Logical topology</div>
            <h2>
              Five layers between a question and the <span className="mark">source of truth</span>.
            </h2>
            <p className="lead">
              Requests travel right, signed packets travel back left, knowledge flows up from authoritative sources, and the
              weekly Cutoff Patch flows all the way down to the device. Click any component to inspect it.
            </p>
          </div>
          <TopologyDiagram />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Anatomy of a resolution</div>
            <h2>
              Follow one question <span className="mark">hop by hop</span>.
            </h2>
            <p className="lead">
              Most questions never leave the device. Many stop at the edge inside the carrier. A tiny fraction are new, and
              those are compiled once for everyone who asks next.
            </p>
          </div>
          <LifecycleStepper />
        </div>
      </section>

      <section className="section section--wash">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Building blocks</div>
            <h2>Six pieces, one network.</h2>
          </div>
          <div className="grid grid-3">
            {BLOCKS.map((b) => (
              <div className="card" key={b.title}>
                <div className="icon-chip">
                  <Icon name={b.icon} />
                </div>
                <div className="kicker">≈ {b.dns}</div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">Freshness, by design</div>
            <h2>
              Every fact has a <span className="mark">time to live</span>.
            </h2>
            <p className="lead">
              DNS taught the internet that caching is safe when every answer says how long it stays true. KRP gives every
              packet a freshness class. Live sources push invalidations, so a goal or a metro outage reaches every edge in
              seconds.
            </p>
            <div className="card" style={{ marginTop: 28 }}>
              <div className="kicker">Where {compact(FACTS.resolutionsPerDay)} daily resolutions are answered</div>
              <SegmentedBar label="Share of resolutions by layer" parts={FACTS.layers.map((l) => ({ ...l }))} />
            </div>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Examples</th>
                  <th>TTL</th>
                  <th>Usually served from</th>
                </tr>
              </thead>
              <tbody>
                {TTL.map((t) => (
                  <tr key={t.cls}>
                    <td>
                      <code>{t.cls}</code>
                    </td>
                    <td>{t.ex}</td>
                    <td>{t.ttl}</td>
                    <td>{t.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--night">
        <div className="container split">
          <div>
            <div className="eyebrow">The plateau, and why it matters</div>
            <p className="quote">
              Small models stopped needing to be big when they stopped needing to <span className="mark">memorize the world</span>.
            </p>
          </div>
          <div>
            <p className="lead">
              By the early 2030s, gains from ever-bigger models on everyday tasks had flattened: the LLM plateau. That plateau
              became the benchmark. Plateau-class models running on a phone deliver about 80% of the outcome for 5–10% of
              the cost.
            </p>
            <p className="lead">
              What they lacked wasn’t intelligence but <b style={{ color: 'var(--sun)' }}>fresh knowledge</b>. Lodestar
              supplies it, which lets device makers ship smaller models, use less RAM and keep batteries alive longer.
            </p>
            <Link to="/demo" className="btn btn--sun" style={{ marginTop: 8 }}>
              Watch a resolution <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
