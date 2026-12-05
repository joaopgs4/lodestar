import { Link } from 'react-router-dom'
import { CodeBlock } from '../components/CodeBlock'
import { Arrow, Icon } from '../components/Icon'
import { CtaBand, PageHero, usePageTitle } from '../components/Layout'
import { FACTS, compact, money } from '../data/facts'
import { sourceById } from '../data/sources'

const CONTROLS = [
  { icon: 'layers', t: 'Granularity', d: 'Choose what packets may carry: atomic facts only, short summaries, or licensed excerpts. Defaults are set per section, so your investigations and your scores can follow different rules.' },
  { icon: 'clock', t: 'Embargoes & TTL hints', d: 'Hold a story until 06:00, or tell the network that your live blog changes every 30 seconds. The Forge respects both.' },
  { icon: 'lock', t: 'Subscriber entitlements', d: 'Premium packets resolve only on devices of your paying subscribers, verified with an anonymous entitlement token. Your paywall works inside assistants too.' },
  { icon: 'link', t: 'Attribution & link-backs', d: 'KRP clients must show your name next to the answer and offer a “read more” link. Attribution is part of the protocol, not a courtesy.' },
  { icon: 'eye', t: 'What machines ask', d: 'Anonymous, aggregated demand: the questions people asked about your beat that nobody answered well. Many newsrooms use it to plan coverage.' },
  { icon: 'x', t: 'Leave anytime', d: 'Opt out of any section or of everything. Your packets expire at their TTL and are never compiled again. No lock-in.' },
]

const FEED = `POST https://ingest.lodestar.net/krp/v3/feeds/jogatina-br
Authorization: KRP-Sig keyid="jogatina-br/2035-01", sig="…"
Content-Type: application/krp+json

{
  "entity": "game/starfall-odyssey-2",
  "intent": "review",
  "claims": [
    { "text": "Score: 9/10", "kind": "rating" },
    { "text": "Co-op campaign is the best in the series", "kind": "opinion" },
    { "text": "Runs at 40 fps on 2033 handhelds", "kind": "measurement" }
  ],
  "granularity": "facts+summary",
  "embargo_until": "2035-06-03T13:00:00-03:00",
  "ttl_hint": "24h",
  "canonical_url": "https://jogatina.example/reviews/starfall-odyssey-2"
}`

export default function Publishers() {
  usePageTitle('For publishers')
  const crawl = sourceById('crawl-to-click')!
  return (
    <>
      <PageHero
        eyebrow="For publishers"
        title={
          <>
            Get read by every AI in Latin America. <span className="mark">Get paid for it.</span>
          </>
        }
        lead="In 2026, AI bots read the web thousands of times for every visitor they sent back, and paid nothing. Lodestar replaces ten thousand crawlers with one polite reader, and sends you a royalty every time your work is part of an answer."
      >
        <p className="small muted" style={{ marginTop: 18 }}>
          Real signal: {crawl.detail}{' '}
          <a href={crawl.url} target="_blank" rel="noreferrer">
            {crawl.publisher}, {crawl.date} ↗
          </a>
        </p>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <div className="stats">
            <div className="stat">
              <div className="stat__value">{compact(FACTS.publishersPaid)}</div>
              <div className="stat__label">publishers paid every month</div>
            </div>
            <div className="stat">
              <div className="stat__value">{money(FACTS.paidToPublishers12m, 0)}</div>
              <div className="stat__label">in royalties over the last 12 months</div>
            </div>
            <div className="stat">
              <div className="stat__value">−{FACTS.crawlerLoadDrop}%</div>
              <div className="stat__label">median crawler load on partner sites since 2029</div>
            </div>
            <div className="stat">
              <div className="stat__value">$0</div>
              <div className="stat__label">fees publishers pay Lodestar, for anything, ever</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">The deal</div>
            <h2>
              Three steps from <span className="mark">scraped</span> to <span className="mark">paid</span>.
            </h2>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <span className="num-badge">1</span>
              <h3>Claim your authority</h3>
              <p>
                Verify your domain and legal entity, then declare what you are authoritative for: topics, entities, regions,
                languages. The Registry records it, along with your signing key.
              </p>
            </div>
            <div className="card">
              <span className="num-badge">2</span>
              <h3>Publish, or let us read once</h3>
              <p>
                Push updates through a KRP feed (most CMSs have a plugin), or let the Forge fetch politely: one IP range,
                your robots rules, once per TTL, however many people ask.
              </p>
            </div>
            <div className="card">
              <span className="num-badge">3</span>
              <h3>Get paid monthly</h3>
              <p>
                You earn {FACTS.split.publishers}% of the network rate for every attributed use of your content: on device,
                at the edge or freshly compiled. Statements are itemized by section and audited.
              </p>
            </div>
          </div>
          <div className="formula" style={{ marginTop: 28 }}>
            <span className="c">// your monthly royalty</span>
            <br />
            <b>payout</b> = 0.45 × RPR × Σ (resolutions that used your content × your attribution weight)
            <br />
            <span className="c">// e.g. 410M attributed units × $0.0344 per 1,000 = $14,100</span>
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>
            RPR is the network’s revenue per resolution, published monthly ($0.0765 per 1,000 in 2035).{' '}
            <Link to="/who-pays" className="link">
              Full billing mechanics <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Your rules</div>
            <h2>You stay in control of your journalism.</h2>
          </div>
          <div className="grid grid-3">
            {CONTROLS.map((c) => (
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

      <section className="section section--wash">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">Authority is earned</div>
            <h2>
              You can’t buy rank. <span className="mark">You can earn it.</span>
            </h2>
            <p className="lead">
              No money ever flows from publishers to Lodestar, so there is nothing to buy. Authority per topic comes from
              four signals, recalculated daily and audited every year:
            </p>
            <ul className="checks">
              <li>
                <b>Verification</b>: a real, accountable entity behind the source
              </li>
              <li>
                <b>Accuracy</b>: how often your claims hold up against later corroboration
              </li>
              <li>
                <b>Correction speed</b>: how fast you fix mistakes once they’re known
              </li>
              <li>
                <b>Peer citation</b>: how often other authorities rely on you
              </li>
            </ul>
          </div>
          <CodeBlock lang="http" wrap title="publishing through a KRP feed" code={FEED} />
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="section-head">
            <h2>Publisher FAQ</h2>
          </div>
          <div className="faq">
            <details open>
              <summary>Won’t assistants answering questions kill my human traffic?</summary>
              <p>
                Assistants were already answering without you in 2026, just without paying or crediting you. With KRP,
                attribution is mandatory and every answer offers a link back. Partners report that readers who arrive from
                an attributed answer are more engaged, and the royalty pays for the reads that never turn into visits.
              </p>
            </details>
            <details>
              <summary>Is this legal under Brazil’s AI rules?</summary>
              <p>
                It was designed for them. Brazil’s AI bill, PL 2338/2023, approved by the Senate in December 2024, tied the
                use of protected content to remuneration of rights holders, negotiated directly or collectively. Lodestar’s
                blanket license is a collective model in the tradition rights holders already know from music.
              </p>
            </details>
            <details>
              <summary>Small outlets can’t negotiate with big tech. Why is this different?</summary>
              <p>
                You don’t negotiate. Everyone gets the same published rate and the same formula, from a 3-person regional
                newsroom in Belém to the largest portal in Mexico. Your share depends only on how often your work is used.
              </p>
            </details>
            <details>
              <summary>What stops someone from scraping my site anyway?</summary>
              <p>
                Nothing technical, and that was never the point. Once the efficient, licensed path exists, crawling becomes the
                expensive and legally risky path. Since 2031, KRP-compliant devices can only use attributed packets for
                fresh facts, and that covers 9 in 10 devices sold in the region.
              </p>
            </details>
          </div>
        </div>
      </section>

      <CtaBand title={<>Claim your authority.</>}>
        Verification takes about a week. Your first royalty statement arrives the month after.
      </CtaBand>
    </>
  )
}
