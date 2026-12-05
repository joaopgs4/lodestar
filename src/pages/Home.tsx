import { Link } from 'react-router-dom'
import ConstellationMap from '../components/diagrams/ConstellationMap'
import { Arrow, Icon } from '../components/Icon'
import { CtaBand, usePageTitle } from '../components/Layout'
import ResolverTicker from '../components/ResolverTicker'
import SegmentedBar from '../components/SegmentedBar'
import { FACTS, compact, money } from '../data/facts'
import { sourceById } from '../data/sources'

const SIGNALS = [
  { id: 'wikimedia', stat: '65%', text: 'of Wikimedia’s most expensive traffic came from bots, although bots made only about 35% of pageviews.' },
  { id: 'crawl-to-click', stat: '1 : 10,000+', text: 'Some AI platforms crawled tens of thousands of pages for every visitor they sent back.' },
  { id: 'cloudflare-block', stat: 'Default: block', text: 'Cloudflare began blocking AI crawlers by default for the sites it protects, and launched “Pay Per Crawl”.' },
]

const AUDIENCES = [
  { icon: 'device', title: 'Device makers & OS vendors', text: 'Ship a local assistant that knows today’s news, scores and prices, without paying for cloud inference on every question.', to: '/who-pays' },
  { icon: 'chip', title: 'Model & agent platforms', text: 'Give any open-weight model fresh, cited, licensed knowledge with one config line and a metered API.', to: '/developers' },
  { icon: 'news', title: 'Publishers', text: 'One polite reader instead of ten thousand bots, and a royalty every time your work is part of an answer.', to: '/publishers' },
  { icon: 'tower', title: 'Carriers & ISPs', text: 'Free edge appliances that cut transit costs and earn a share of every resolution served from your racks.', to: '/who-pays' },
  { icon: 'building', title: 'Enterprises & governments', text: 'Private Zones make your own documents resolvable by your own devices, and by no one else.', to: '/who-pays' },
  { icon: 'globe', title: 'Schools & libraries', text: 'Lodestar Commons: free resolution for public education across Latin America, funded by the network.', to: '/about' },
]

export default function Home() {
  usePageTitle('')
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <div className="eyebrow">Knowledge resolution for local AI · since 2028</div>
            <h1>
              Small models.
              <br />
              <span className="mark">Smart web.</span>
            </h1>
            <p className="lead">
              Lodestar is the <b>DNS of knowledge</b>. The AI on your phone, laptop, car and TV resolves what it doesn’t
              know through our network instead of crawling the internet on its own. One fetch serves millions,
              publishers get paid, and the web can breathe again.
            </p>
            <div className="btn-row">
              <Link to="/how-it-works" className="btn btn--ink">
                See how it works <Arrow />
              </Link>
              <Link to="/demo" className="btn btn--sun">
                Try the resolver
              </Link>
            </div>
          </div>
          <ResolverTicker />
        </div>
      </section>

      <section style={{ marginTop: -36, position: 'relative' }}>
        <div className="container">
          <div className="stats" style={{ boxShadow: 'var(--shadow)' }}>
            <div className="stat">
              <div className="stat__value">{compact(FACTS.devicesMAD, 0)}</div>
              <div className="stat__label">devices resolve through Lodestar every month</div>
            </div>
            <div className="stat">
              <div className="stat__value">{compact(FACTS.resolutionsPerDay)}</div>
              <div className="stat__label">resolutions a day, median {FACTS.medianEdgeLatencyMs} ms at the edge</div>
            </div>
            <div className="stat">
              <div className="stat__value">98.5%</div>
              <div className="stat__label">answered without touching a publisher’s server</div>
            </div>
            <div className="stat">
              <div className="stat__value">{money(FACTS.paidToPublishers12m, 0)}</div>
              <div className="stat__label">paid to {compact(FACTS.publishersPaid)} publishers in the last 12 months</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Why we exist</div>
            <h2>
              In 2026 the web started to <span className="mark">buckle</span>.
            </h2>
            <p className="lead">
              AI bots were already reading the web far more than people were, and sending almost nobody back. Then models got
              small enough to run on every device. Billions of them, each crawling alone, each with a hard-coded list of
              sources that went stale.
            </p>
          </div>
          <div className="grid grid-3">
            {SIGNALS.map((s) => {
              const src = sourceById(s.id)!
              return (
                <div className="card" key={s.id}>
                  <span className="tag tag--real">{src.date} · real</span>
                  <div className="stat__value" style={{ marginTop: 16 }}>
                    {s.stat}
                  </div>
                  <p>{s.text}</p>
                  <a className="small muted" href={src.url} target="_blank" rel="noreferrer">
                    Source: {src.publisher} ↗
                  </a>
                </div>
              )
            })}
          </div>

          <div style={{ marginTop: 56 }}>
            <div className="section-head" style={{ marginBottom: 28 }}>
              <h3 style={{ fontSize: '1.6rem' }}>One question, two worlds</h3>
              <p className="muted" style={{ margin: 0 }}>
                “Quem ganhou o Carnaval do Rio?”, asked by 1.9 million phones in the ten minutes after the result.
              </p>
            </div>
            <div className="worlds">
              <div className="world world--before">
                <h3>
                  <Icon name="x" /> Every model for itself
                </h3>
                <p className="muted">Each assistant searches, opens pages, retries, and parses HTML meant for humans.</p>
                <dl>
                  <dt>Requests hitting the source</dt>
                  <dd>≈ 13,300,000</dd>
                  <dt>Data moved</dt>
                  <dd>≈ 5.5 TB</dd>
                  <dt>Time to answer</dt>
                  <dd>≈ 3.8 s</dd>
                  <dt>Publisher paid</dt>
                  <dd>$0</dd>
                </dl>
              </div>
              <div className="world world--after">
                <h3>
                  <Icon name="check" /> Resolved through Lodestar
                </h3>
                <p className="muted">The official feed pushes once; every edge in Brazil serves a 3 KB signed packet.</p>
                <dl>
                  <dt>Requests hitting the source</dt>
                  <dd>1 push</dd>
                  <dt>Data moved</dt>
                  <dd>≈ 5.9 GB</dd>
                  <dt>Time to answer</dt>
                  <dd>≈ 14 ms</dd>
                  <dt>Publishers paid</dt>
                  <dd>3, by attribution</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container">
          <div className="split split--top">
            <div>
              <div className="eyebrow">How it works</div>
              <h2>
                Weights for thinking.
                <br />
                <span className="mark">Lodestar for knowing.</span>
              </h2>
              <p className="lead">
                A small model’s weights are great at reasoning and terrible at news. Lodestar splits the job: the model
                reasons on device, and anything it can’t know is resolved through a shared, signed, licensed cache, the way
                DNS resolves names.
              </p>
              <Link to="/how-it-works" className="link">
                Explore the architecture <Arrow />
              </Link>
            </div>
            <div className="grid" style={{ gap: 14 }}>
              {[
                { n: '1', t: 'Ask', d: 'The model turns a gap into an intent and sends it, encrypted, through an independent relay. Nobody can link you to your question.' },
                { n: '2', t: 'Resolve', d: 'Most answers are already on your device (weekly Cutoff Patch) or in an edge inside your carrier. Anything new is compiled once from authoritative sources.' },
                { n: '3', t: 'Pay it forward', d: 'Every resolution is metered anonymously. 45% of the revenue goes to the publishers whose knowledge was used, 8% to the carriers that served it.' },
              ].map((s) => (
                <div key={s.n} className="card" style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 14, padding: 22 }}>
                  <span className="num-badge" style={{ margin: 0 }}>
                    {s.n}
                  </span>
                  <div>
                    <h3 style={{ marginBottom: 4 }}>{s.t}</h3>
                    <p style={{ margin: 0 }}>{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ marginTop: 40 }}>
            <div className="kicker">Where 16.3 billion daily resolutions are answered</div>
            <SegmentedBar label="Share of resolutions by layer" parts={FACTS.layers.map((l) => ({ ...l, value: `${compact((FACTS.resolutionsPerDay * l.share) / 100)} per day` }))} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Who it’s for</div>
            <h2>
              Infrastructure for <span className="mark">everyone in the chain</span>.
            </h2>
            <p className="lead">
              Lodestar sits between billions of models and the people who write what those models need to know. Every
              party gets something it can’t build alone.
            </p>
          </div>
          <div className="grid grid-3">
            {AUDIENCES.map((a) => (
              <Link key={a.title} to={a.to} className="card" style={{ textDecoration: 'none' }}>
                <div className="icon-chip">
                  <Icon name={a.icon} />
                </div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">The network</div>
            <h2>
              Steady across Latin America.
              <br />
              Next: <span className="mark">the markets that look like us.</span>
            </h2>
            <p className="lead">
              {FACTS.edges.toLocaleString('en-US')} edges inside {FACTS.edgeNetworks} carriers and exchanges, in{' '}
              {FACTS.countries} countries. We grew where mobile data is expensive and Portuguese and Spanish come first.
              We’re expanding the same way: to Lusophone Africa and Iberia along the subsea cables that already leave
              Fortaleza, then to Nigeria, Kenya, India and Indonesia.
            </p>
          </div>
          <ConstellationMap />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <div className="eyebrow">Our pledges</div>
              <h2>Trust is the product.</h2>
              <p className="lead">
                A resolver that billions of models depend on has to be neutral, private and honest by design, not by
                promise.
              </p>
              <Link to="/trust" className="link">
                Read how we keep them <Arrow />
              </Link>
            </div>
            <ul className="checks" style={{ fontSize: '1.08rem' }}>
              <li>
                <b>We never know who asked.</b> Oblivious relays split identity from intent.
              </li>
              <li>
                <b>Everyone knows who answered.</b> Every claim carries signed sources.
              </li>
              <li>
                <b>Publishers never pay us.</b> Ranking can’t be bought, at any price.
              </li>
              <li>
                <b>The protocol is open.</b> Switching resolvers takes one line of config.
              </li>
              <li>
                <b>“Nobody knows yet” is an answer.</b> NXKNOWLEDGE keeps small models honest.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
