import { Icon } from '../components/Icon'
import { CtaBand, PageHero, usePageTitle } from '../components/Layout'
import { sourceById } from '../data/sources'

const DEFENSES = [
  { t: 'Corroboration thresholds', d: 'High-impact claims need agreement from independent authorities before they are cached. One source alone can’t flip a fact.' },
  { t: 'Fact-flip detection', d: 'A sudden change to a stable fact (a death, a price, a result) triggers quarantine and re-verification before it propagates.' },
  { t: 'Coordinated-manipulation signals', d: 'Waves of new sources saying the same thing, link farms and “generative engine optimization” are detected network-wide, not per customer.' },
  { t: 'Human review desk', d: 'Health, elections, finance and public safety go to a 24/7 desk in Portuguese, Spanish and English, with published guidelines.' },
  { t: 'CONTESTED, not averaged', d: 'When credible sources disagree, the packet carries both views, each with its sources. Small models get honesty instead of false certainty.' },
]

export default function Trust() {
  usePageTitle('Trust & privacy')
  const ohttp = sourceById('ohttp')!
  return (
    <>
      <PageHero
        eyebrow="Trust & privacy"
        title={
          <>
            We never know who asked. <span className="mark">Everyone knows who answered.</span>
          </>
        }
        lead="People run AI locally partly so their questions stay theirs. A knowledge resolver that watched every question would break that promise. Lodestar is built so it can’t."
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Privacy architecture</div>
            <h2>
              Split knowledge: <span className="mark">nobody holds both halves</span>.
            </h2>
            <p className="lead">
              Every query that leaves a device is encrypted to Lodestar’s key and sent through an independent oblivious relay.
              It is the same separation the IETF standardized for DNS and HTTP.
            </p>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <div className="icon-chip">
                <Icon name="device" />
              </div>
              <div className="kicker">Your device knows</div>
              <h3>Who and what</h3>
              <p>Only your device ever holds both. And 52% of the time, the question never leaves it at all.</p>
            </div>
            <div className="card card--wash">
              <div className="icon-chip">
                <Icon name="relay" />
              </div>
              <div className="kicker">The relay knows</div>
              <h3>Who, never what</h3>
              <p>Run by carriers, universities and NGOs. It sees an IP address and an encrypted blob it cannot open.</p>
            </div>
            <div className="card card--sun">
              <div className="icon-chip">
                <Icon name="compass" />
              </div>
              <div className="kicker" style={{ color: 'var(--ink)' }}>
                Lodestar knows
              </div>
              <h3>What, never who</h3>
              <p>We see “review.consensus · Starfall Odyssey II”, arriving from a relay. No IP, no account, no device ID.</p>
            </div>
          </div>
          <div className="grid grid-2" style={{ marginTop: 22 }}>
            <ul className="checks">
              <li>
                <b>No user accounts, no ad profiles.</b> There’s nothing to sell, because we don’t know who anyone is.
              </li>
              <li>
                <b>Aggregate-only metering.</b> Usage counts are combined across millions of devices before anyone can read
                them, so billing works without logs.
              </li>
              <li>
                <b>Popular answers ship to you.</b> The weekly Cutoff Patch means the most-asked questions are answered
                locally, which leaves fewer queries to protect.
              </li>
            </ul>
            <div className="card">
              <div className="kicker">Built on open standards</div>
              <p>
                Our relays implement {ohttp.title.toLowerCase()}: {ohttp.detail}{' '}
                <a href={ohttp.url} target="_blank" rel="noreferrer">
                  RFC 9458 ↗
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">Provenance</div>
            <h2>
              Every claim is <span className="mark">signed</span>, every signature is checkable.
            </h2>
            <p className="lead">
              Like DNSSEC, KRP has a chain of authority. Clients verify it before the model reads a single word, and attribution
              is shown to the user.
            </p>
          </div>
          <ol className="timeline" style={{ marginTop: 8 }}>
            <li className="big">
              <span className="yr">root</span>
              <div>
                <h4>Registry key</h4>
                <p>Published by the Open Resolution Foundation, rotated yearly in a public ceremony.</p>
              </div>
            </li>
            <li>
              <span className="yr">source</span>
              <div>
                <h4>Publisher key</h4>
                <p>Bound to a verified entity and to the topics it is authoritative for.</p>
              </div>
            </li>
            <li>
              <span className="yr">packet</span>
              <div>
                <h4>Forge signature</h4>
                <p>Covers claims, sources, attribution weights and TTL. Tampering anywhere breaks it.</p>
              </div>
            </li>
            <li>
              <span className="yr">device</span>
              <div>
                <h4>Client verification</h4>
                <p>Unverifiable packets are dropped, and the model says it couldn’t confirm the answer instead of using it.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Anti-poisoning</div>
            <h2>
              The most valuable cache on Earth is <span className="mark">a target</span>.
            </h2>
            <p className="lead">
              If a single answer reaches 300 million devices, someone will try to poison it. Our defenses learn from the whole
              network, which no single company’s index can do.
            </p>
          </div>
          <div className="grid grid-3">
            {DEFENSES.map((d, i) => (
              <div className="card" key={d.t}>
                <span className="num-badge">{i + 1}</span>
                <h3>{d.t}</h3>
                <p>{d.d}</p>
              </div>
            ))}
            <div className="card card--night">
              <div className="kicker" style={{ color: 'var(--sun)' }}>
                NXKNOWLEDGE
              </div>
              <h3 style={{ color: '#fff' }}>Saying “nobody knows yet” is a feature.</h3>
              <p>
                When there is no authoritative answer, such as a match that hasn’t been played, we say so explicitly. It is the
                status code that keeps small models from inventing things.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Neutrality & governance</div>
            <h2>Neutral by structure, not by promise.</h2>
          </div>
          <div className="grid grid-4">
            {[
              { icon: 'scale', t: 'No pay-for-rank', d: 'Publishers never pay Lodestar. There is no product to sell them, so there is no ranking to buy.' },
              { icon: 'code', t: 'Open protocol', d: 'KRP is stewarded by the Open Resolution Foundation. Its board includes device makers, publishers, carriers, academia and civil society.' },
              { icon: 'eye', t: 'Transparency', d: 'Quarterly reports on removals, government requests (we can only hand over what we have: aggregates) and review-desk decisions.' },
              { icon: 'shield', t: 'Compliance', d: 'Built for Brazil’s LGPD and the data protection laws of every country we serve, with independent annual privacy audits.' },
            ].map((c) => (
              <div className="card" key={c.t}>
                <div className="icon-chip">
                  <Icon name={c.icon} />
                </div>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
