import { Link } from 'react-router-dom'
import ConstellationMap from '../components/diagrams/ConstellationMap'
import { Arrow, Icon } from '../components/Icon'
import { CtaBand, PageHero, usePageTitle } from '../components/Layout'
import { FACTS, compact } from '../data/facts'
import { SOURCES, sourceById } from '../data/sources'

type Event = { year: string; title: string; text: string; real?: string; big?: boolean }

const TIMELINE: Event[] = [
  { year: '2024', title: 'Websites get a machine-facing front door', text: 'The /llms.txt proposal hints that the web will need a layer built for machines, not people.', real: 'llmstxt' },
  { year: '2024', title: 'Brazil links AI to remuneration', text: 'The Senate passes PL 2338/2023, tying the use of protected content for AI to payment to rights holders, negotiated directly or collectively.', real: 'brazil-ai-bill' },
  { year: '2025', title: 'The web starts to buckle', text: 'Wikimedia reports that bots drive most of its most expensive traffic. Cloudflare blocks AI crawlers by default and measures crawl-to-referral ratios in the tens of thousands.', real: 'wikimedia' },
  { year: '2025', title: 'Intelligence gets cheap, fast', text: 'The cost of a fixed level of model performance falls by roughly an order of magnitude a year. Open-weight models start running well on phones.', real: 'epoch' },
  { year: '2027', title: 'The Crawl Crisis', text: 'Agent traffic overtakes human traffic on major Latin American news sites. Publishers lock down. Local assistants start failing quietly: their hard-coded sources went behind walls or out of date, and the models guess instead.' },
  { year: '2028', title: 'Lodestar is founded in São Paulo', text: 'A small team of network engineers and journalists bets that small models need a resolver, not a search engine. The first edge goes live at IX.br São Paulo. KRP 0.1 is published openly. Twelve Brazilian outlets sign the first blanket license.', big: true },
  { year: '2030', title: 'The plateau', text: 'Frontier gains on everyday tasks flatten. Plateau-class models reach about 80% of the outcome for 5–10% of the cost, and every phone maker ships one. Lodestar Inside signs its first OEM. The Cutoff Patch launches.', big: true },
  { year: '2031', title: 'Spanish-speaking Americas', text: 'Mexico City, Bogotá, Lima, Santiago and Buenos Aires regions open. Packets become natively multilingual: one compile serves pt, es and en.' },
  { year: '2032', title: 'KRP goes to a foundation', text: 'We hand the protocol to the independent Open Resolution Foundation. Customers trust us more the moment we make it easy to leave.' },
  { year: '2033', title: 'Profitable', text: '1,000th edge. Publisher royalties pass $100M a year. Lodestar Commons makes resolution free for public schools and libraries.' },
  { year: '2035', title: 'Steady across Latin America, heading out', text: `${compact(FACTS.devicesMAD, 0)} devices, ${FACTS.countries} countries, ${compact(FACTS.resolutionsPerDay)} resolutions a day. Lisbon opens, the first step toward Iberia and Lusophone Africa along the subsea cables that leave Fortaleza.`, big: true },
]

export default function About() {
  usePageTitle('About us')
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            We’re building the <span className="mark">north star</span> for small models.
          </>
        }
        lead="A lodestar is the star sailors steer by. We started Lodestar in São Paulo in 2028 with a simple belief: if every device was going to have its own AI, those AIs would need a shared, honest, fair way to know what is true right now."
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Our thesis</div>
            <h2>Three bets we made in 2028, and why they paid off.</h2>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <div className="icon-chip">
                <Icon name="layers" />
              </div>
              <div className="kicker">Bet 1</div>
              <h3>The plateau</h3>
              <p>
                Training ever-bigger models would hit diminishing returns on everyday tasks. That plateau would become the
                benchmark, and research would make it reachable at a fraction of the compute and memory.
              </p>
            </div>
            <div className="card">
              <div className="icon-chip">
                <Icon name="device" />
              </div>
              <div className="kicker">Bet 2</div>
              <h3>Local by default</h3>
              <p>
                For cost, privacy, latency and offline use, the average AI would run on the device in your pocket, not in a
                data center. Frontier models remain, for the hard problems.
              </p>
            </div>
            <div className="card card--sun">
              <div className="icon-chip">
                <Icon name="compass" />
              </div>
              <div className="kicker" style={{ color: 'var(--ink)' }}>
                Bet 3
              </div>
              <h3>Weights for thinking, network for knowing</h3>
              <p>
                Reasoning fits in small weights; the world’s changing facts don’t. Knowledge would move into the network,
                and someone had to build that network responsibly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container split split--top">
          <div style={{ position: 'sticky', top: 100 }}>
            <div className="eyebrow">Founding story</div>
            <h2>
              From the <span className="mark">Crawl Crisis</span> to a quiet utility.
            </h2>
            <p className="lead">
              Entries marked <span className="tag tag--real">real</span> happened before this site was written (December
              2026) and link to their sources. Everything after is our imagined path to 2035.
            </p>
          </div>
          <ol className="timeline">
            {TIMELINE.map((e) => {
              const src = e.real ? sourceById(e.real) : undefined
              return (
                <li key={e.title} className={e.real ? 'real' : e.big ? 'big' : undefined}>
                  <span className="yr">{e.year}</span>
                  <div>
                    <h4>
                      {e.title}
                      {e.real && <span className="tag tag--real">real</span>}
                    </h4>
                    <p>{e.text}</p>
                    {src && (
                      <a href={src.url} target="_blank" rel="noreferrer">
                        {src.publisher} ↗
                      </a>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Where we are</div>
            <h2>
              Born at IX.br. <span className="mark">At home in 19 countries.</span>
            </h2>
            <p className="lead">
              {FACTS.people} people in six offices. Engineering is split between São Paulo and Belo Horizonte; regional teams
              in Mexico City, Bogotá, Buenos Aires and Santiago run carrier and publisher partnerships in their own languages.
            </p>
          </div>
          <ConstellationMap />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">How we work</div>
            <h2>Principles</h2>
          </div>
          <div className="grid grid-4">
            {[
              { t: 'Fetch once, serve millions', d: 'Being a good citizen of the web is the business model, not a cost of it.' },
              { t: 'Boring is a feature', d: 'Infrastructure should be invisible. If people notice us, something went wrong.' },
              { t: 'Pay the source', d: 'Knowledge has authors. Every answer pays them, from the biggest portal to a newsroom of three.' },
              { t: 'Make leaving easy', d: 'Open protocol, open formats, one-line switch. We keep customers by being the best, not the stickiest.' },
            ].map((p) => (
              <div className="card" key={p.t}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Sources</div>
            <h2>The real signals behind the story.</h2>
            <p className="lead">
              Lodestar is design fiction: a company imagined in 2026 for the year 2035. These documented events (2024–2026) are
              what the story extrapolates from.
            </p>
          </div>
          <div className="grid grid-2">
            {SOURCES.map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="card" style={{ textDecoration: 'none' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
                  <span className="tag tag--real">{s.date}</span>
                  <span className="muted small">{s.publisher} ↗</span>
                </div>
                <h3 style={{ fontSize: '1.12rem' }}>{s.title}</h3>
                <p className="small">{s.detail}</p>
              </a>
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link to="/how-it-works" className="link">
              Now see how it works <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
