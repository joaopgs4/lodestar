import { Link } from 'react-router-dom'
import MoneyFlow from '../components/diagrams/MoneyFlow'
import { Arrow, Icon } from '../components/Icon'
import { CtaBand, PageHero, usePageTitle } from '../components/Layout'
import RevenueCalculator from '../components/RevenueCalculator'
import { FACTS, TOTAL_REVENUE, money } from '../data/facts'

const ANALOGIES = [
  { kicker: 'DNS registries & managed DNS', they: 'charge per domain, per zone and per million queries for answering “where is this name?”', we: 'Lodestar charges per device or per thousand resolutions for answering “what is true now?”' },
  { kicker: 'CDNs', they: 'are paid to put content close to users so origins don’t melt.', we: 'We put knowledge close to models, so publishers don’t melt.' },
  { kicker: 'Card networks', they: 'take a small fee on every transaction and split it among the parties that made it possible.', we: 'Every resolution’s value is split: 45% publishers, 8% edge hosts, 47% Lodestar.' },
  { kicker: 'Music rights collectives', they: 'sell one blanket license to radios and venues, then pay artists by usage (ECAD in Brazil, ASCAP in the US).', we: 'Device makers get one machine-reading license; publishers get paid by attribution.' },
  { kicker: 'Netflix Open Connect', they: 'give ISPs free cache boxes, because the traffic they save pays for the hardware.', we: 'Lodestar Edge is free for carriers, and they also earn a share.' },
]

const BUILD_VS_BUY = [
  ['Time to market', '4–6 years of deals and engineering', 'One line of config'],
  ['Publisher licenses', 'Thousands of contracts, in three or more languages', '18,400 publishers under one blanket license'],
  ['Edge footprint', 'Your own deals with 200+ carriers', '1,420 edges already inside 236 networks'],
  ['Cache efficiency', 'Only your users share the cache', '310M devices share it; every miss is paid for once'],
  ['Trust & safety', 'Your own anti-poisoning team, seeing your traffic only', 'Network-wide reputation signals, 24/7 review desk'],
  ['Privacy liability', 'You see what your users ask', 'Oblivious by design: nothing to leak, subpoena or sell'],
  ['Neutrality', 'Rival device makers will never use your index', 'A neutral layer every competitor can trust'],
  ['Cost per device (est.)', '$0.40–$1.10 / month', 'from $0.05 / month'],
]

export default function WhoPays() {
  usePageTitle('Who pays')
  return (
    <>
      <PageHero
        eyebrow="Who pays · business model"
        title={
          <>
            Infrastructure everyone uses, <span className="mark">paid for by those who profit</span>.
          </>
        }
        lead="Lodestar is a component of the web, like DNS, CDNs or card networks. People never see it and never pay for it. The companies that turn its answers into products pay to use it, and every dollar of resolution revenue is shared with the publishers and carriers that make the answers possible."
      >
        <div className="btn-row" style={{ marginTop: 28 }}>
          <button className="btn btn--ink" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>
            Jump to pricing
          </button>
          <button className="btn btn--ghost" onClick={() => document.getElementById('billing')?.scrollIntoView({ behavior: 'smooth' })}>
            How billing works
          </button>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container grid grid-3">
          <div className="card card--sun">
            <div className="icon-chip">
              <Icon name="coin" />
            </div>
            <h3>Who pays</h3>
            <ul>
              <li>
                <b>Device makers & OS vendors</b>, per active device
              </li>
              <li>
                <b>Model & agent platforms</b>, per 1,000 resolutions
              </li>
              <li>
                <b>Enterprises & governments</b>, per private zone
              </li>
            </ul>
          </div>
          <div className="card">
            <div className="icon-chip">
              <Icon name="scale" />
            </div>
            <h3>Who gets paid</h3>
            <ul>
              <li>
                <b>Publishers</b>: {FACTS.split.publishers}% of resolution revenue, by attribution
              </li>
              <li>
                <b>Carriers & IXPs</b>: {FACTS.split.edgeHosts}% of the resolutions their edges serve
              </li>
              <li>
                <b>Lodestar</b>: {FACTS.split.lodestar}%, to run and grow the network
              </li>
            </ul>
          </div>
          <div className="card">
            <div className="icon-chip">
              <Icon name="shield" />
            </div>
            <h3>Who never pays</h3>
            <ul>
              <li>
                <b>People.</b> It comes with the device, like DNS does.
              </li>
              <li>
                <b>Publishers.</b> No fees for inclusion, ranking or tools.
              </li>
              <li>
                <b>Public schools & libraries</b>, through Lodestar Commons.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">A DNS-like business</div>
            <h2>
              How do you make money from a <span className="mark">protocol</span>?
            </h2>
            <p className="lead">
              The protocol itself, KRP, is open and free: anyone can run a resolver, and some universities and carriers do.
              Lodestar doesn’t sell the protocol. It sells the best-run network that speaks it, the way DNS is free but
              registries, managed DNS and CDNs are multi-billion-dollar businesses.
            </p>
          </div>
          <div className="grid grid-3 analogy-grid">
            {ANALOGIES.map((a) => (
              <div className="card" key={a.kicker}>
                <div className="kicker">{a.kicker}</div>
                <p style={{ color: 'var(--ink-2)' }}>They {a.they}</p>
                <p style={{ color: 'var(--ink)', fontWeight: 600 }}>{a.we}</p>
              </div>
            ))}
            <div className="card card--night">
              <div className="kicker" style={{ color: 'var(--sun)' }}>
                So why not free, like 1.1.1.1?
              </div>
              <p>
                A DNS answer costs almost nothing to produce. A knowledge answer has three real costs: <b style={{ color: '#fff' }}>compute</b> to
                compile it, <b style={{ color: '#fff' }}>licensing</b> to make it lawful and fair, and <b style={{ color: '#fff' }}>edge capacity</b> to make it
                fast. Someone has to pay those three bills, and the fairest payer is whoever turns the answer into a product.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Follow the money</div>
            <h2>
              {money(TOTAL_REVENUE, 0)} in, <span className="mark">shared three ways</span>.
            </h2>
            <p className="lead">2035 run-rate. Band widths are proportional to dollars per year. Hover any flow for details.</p>
          </div>
          <MoneyFlow />
        </div>
      </section>

      <section className="section section--wash" id="pricing">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Pricing (2035, USD)</div>
            <h2>Three ways to plug in.</h2>
            <p className="lead">
              Device makers want a predictable cost per unit, platforms want to pay as they go, and organizations want
              their own walls. We take the cache-miss risk in every case: a cold compile costs you the same as an edge hit.
            </p>
          </div>
          <div className="grid grid-3">
            <div className="card price-card card--sun">
              <div className="kicker" style={{ color: 'var(--ink)' }}>
                Lodestar Inside
              </div>
              <h3>For device makers & OS vendors</h3>
              <div className="price">from $0.05</div>
              <div className="unit">per monthly active device, priced by region</div>
              <ul className="checks">
                <li>2,000 resolutions / device / month</li>
                <li>Weekly Cutoff Patch for every model you ship</li>
                <li>Oblivious relays, all languages, attribution UI kit</li>
                <li>Overage: $0.03 per 1,000</li>
              </ul>
              <div className="for">310M devices · 11 manufacturers · 2035</div>
            </div>
            <div className="card price-card">
              <div className="kicker">Platform API</div>
              <h3>For model & agent platforms, app developers</h3>
              <div className="price">$0.08</div>
              <div className="unit">per 1,000 standard resolutions</div>
              <ul className="checks">
                <li>Live class (TTL ≤ 60 s): $0.30 / 1,000</li>
                <li>Deep digests (multi-source, up to 2k tokens): $2.40 / 1,000</li>
                <li>Free tier: 1M resolutions / month</li>
                <li>Volume commits from 10B / month</li>
              </ul>
              <div className="for">≈ 1.2 trillion resolutions a year</div>
            </div>
            <div className="card price-card">
              <div className="kicker">Private Zones</div>
              <h3>For enterprises & governments</h3>
              <div className="price">$2,400</div>
              <div className="unit">per month per zone cluster, + $0.02 / 1,000</div>
              <ul className="checks">
                <li>Your documents become resolvable by your devices only</li>
                <li>On-premises appliances or dedicated cloud</li>
                <li>Split-horizon: public + private knowledge in one call</li>
                <li>Public sector: 40% off</li>
              </ul>
              <div className="for">≈ 1,900 organizations</div>
            </div>
          </div>
          <div className="grid grid-2" style={{ marginTop: 22 }}>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
                <h3>Publishers</h3>
                <span className="tag tag--ink">$0, always</span>
              </div>
              <p>
                Free to register authority, publish feeds and see analytics. You earn {FACTS.split.publishers}% of resolution
                revenue, pro rata to attribution. <Link to="/publishers" className="link">How royalties work <Arrow /></Link>
              </p>
            </div>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
                <h3>Edge hosts</h3>
                <span className="tag tag--ink">we pay you</span>
              </div>
              <p>
                Carriers, ISPs and IXPs get Lodestar Edge appliances for free, save on international transit, and earn{' '}
                {FACTS.split.edgeHosts}% of the value of every resolution served from their racks.
              </p>
            </div>
          </div>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Lodestar Inside tier</th>
                  <th>Regions</th>
                  <th className="num">Per active device / month</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Tier A</td>
                  <td>North America, Western Europe, Japan, Korea, Oceania</td>
                  <td className="num">$0.18</td>
                </tr>
                <tr className="hl">
                  <td>Tier B</td>
                  <td>Latin America, Iberia, Central & Eastern Europe, Middle East</td>
                  <td className="num">$0.09</td>
                </tr>
                <tr>
                  <td>Tier C</td>
                  <td>Africa, South & Southeast Asia</td>
                  <td className="num">$0.05</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="billing">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Billing, in depth</div>
            <h2>
              How a resolution becomes a <span className="mark">payout</span>.
            </h2>
            <p className="lead">
              DNS-style infrastructure has a billing problem: the network must count usage without watching users. We solved
              it the way the IETF’s privacy-preserving measurement work suggested: count everything, know no one.
            </p>
          </div>
          <div className="grid grid-4">
            {[
              { n: '1', t: 'Meter', d: 'Devices and edges keep encrypted counters: which packets were used and how often. They are aggregated across millions of devices before anyone can read them. There are no per-person logs.' },
              { n: '2', t: 'Price', d: 'Device plans are flat per device; API calls are priced per 1,000 by class. Each month, total resolution revenue ÷ total resolutions = the network rate (RPR).' },
              { n: '3', t: 'Attribute', d: 'Every packet carries attribution weights that sum to 1.0: who contributed which claims. A packet built from the official feed and two outlets might be 0.70 / 0.20 / 0.10.' },
              { n: '4', t: 'Settle', d: 'Monthly: 45% of RPR × attributed units to publishers, 8% of RPR × resolutions served to edge hosts, 47% to Lodestar. Statements are auditable by an independent firm.' },
            ].map((s) => (
              <div className="card" key={s.n}>
                <span className="num-badge">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>

          <div className="split split--top" style={{ marginTop: 40 }}>
            <div className="stack">
              <h3>The settlement formula</h3>
              <div className="formula" aria-label="Settlement formula">
                <span className="c">// network rate, computed monthly</span>
                <br />
                <b>RPR</b> = resolution revenue ÷ resolutions
                <br />
                <span className="c">// 2035: $455M ÷ 5.95T ≈ $0.0765 per 1,000</span>
                <br />
                <br />
                <b>publisher payout</b> = 0.45 × RPR × Σ(resolutions × weight)
                <br />
                <b>edge-host payout</b> = 0.08 × RPR × resolutions served
                <br />
                <b>Lodestar</b> = 0.47 × resolution revenue + Private Zones
              </div>
              <p className="muted small">
                On-device answers count too: the counter is reported in aggregate, the publisher is paid, and the 8% goes to
                the carrier whose edge delivered that week’s Cutoff Patch.
              </p>
            </div>
            <div className="card card--wash">
              <div className="kicker">Worked example · May 2035</div>
              <h3>Jogatina BR, a mid-sized games outlet in São Paulo</h3>
              <ul>
                <li>Part of 1.1B resolutions this month (reviews, release dates, prices)</li>
                <li>Average attribution weight: 0.37 → 410M attributed units</li>
                <li>Publisher rate: 0.45 × $0.0765 / 1,000 = $0.0344 per 1,000 units</li>
              </ul>
              <div className="stat__value" style={{ marginTop: 8 }}>
                $14,100
              </div>
              <p>
                paid for May, from questions that in 2026 would have been answered by scraping the site for free. Their
                crawler load is down 96% since joining.
              </p>
            </div>
          </div>

          <div className="grid grid-3" style={{ marginTop: 40 }}>
            <div className="card">
              <h3>Why a flat fee per device?</h3>
              <p>
                Device makers budget per unit, like any other component. A flat fee makes Lodestar a line on the bill of
                materials, not a variable cost that grows when users get curious. Fair-use limits (2,000 per device per
                month) cover 99% of devices.
              </p>
            </div>
            <div className="card">
              <h3>What is never billed</h3>
              <p>
                NXKNOWLEDGE answers (“nobody knows yet”), failed resolutions, Cutoff Patch delivery bytes, Lodestar Commons
                traffic, and anything a publisher marks as public-interest, such as civil defense alerts.
              </p>
            </div>
            <div className="card">
              <h3>Who funds the relays?</h3>
              <p>
                Relay operators are independent by design. Carriers run relays alongside their edges; universities and NGOs
                receive a flat stipend from the Open Resolution Foundation, which Lodestar and other members fund.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Build vs. buy</div>
            <h2>
              Why pay us instead of <span className="mark">building it yourself</span>?
            </h2>
            <p className="lead">
              Big device makers asked themselves this in 2030. Most built a prototype. All of them signed with us. The reason
              is structural: a shared cache gets cheaper with every device that joins, and no single company can be
              everyone.
            </p>
          </div>
          <div className="split split--top">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th />
                    <th>Build your own</th>
                    <th>Use Lodestar</th>
                  </tr>
                </thead>
                <tbody>
                  {BUILD_VS_BUY.map(([k, a, b]) => (
                    <tr key={k}>
                      <th scope="row" style={{ fontWeight: 600 }}>
                        {k}
                      </th>
                      <td className="muted">{a}</td>
                      <td className="hl" style={{ fontWeight: 600 }}>
                        {b}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="stack">
              <div className="card">
                <div className="kicker">The math of a shared cache</div>
                <h3>Fixed costs, shared by everyone</h3>
                <p>
                  Compiling a fact and licensing it costs the same whether 1 device or 100 million ask. Those costs are fixed
                  per fact, so cost per device falls with the number of devices sharing the cache.
                </p>
                <div className="table-wrap" style={{ marginTop: 14 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Your share of devices</th>
                        <th className="num">Relative cost per device</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>5%, building alone</td>
                        <td className="num">≈ 20×</td>
                      </tr>
                      <tr>
                        <td>10%, building alone</td>
                        <td className="num">≈ 10×</td>
                      </tr>
                      <tr>
                        <td>25%, building alone</td>
                        <td className="num">≈ 4×</td>
                      </tr>
                      <tr className="hl">
                        <td>
                          <b>100%, through Lodestar</b>
                        </td>
                        <td className="num">
                          <b>1×</b>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card card--night">
                <div className="kicker" style={{ color: 'var(--sun)' }}>
                  The open-protocol paradox
                </div>
                <p>
                  Because KRP is open, any customer can leave by changing one line of config. That is exactly why they trust
                  us enough to stay. It’s the same reason companies pay for email and DNS hosting even though anyone can run
                  a server.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Unit economics</div>
            <h2>
              Run the numbers <span className="mark">yourself</span>.
            </h2>
            <p className="lead">Move the sliders to see what a device plan earns, what it pays the web, and how much traffic it saves.</p>
          </div>
          <RevenueCalculator />
        </div>
      </section>

      <section className="section section--wash">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Market</div>
            <h2>How big can this get?</h2>
            <p className="lead">
              Every AI-capable device on Earth will need a knowledge resolver, just as every connected device needs DNS. Our
              2035 view, with the assumptions shown:
            </p>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <div className="kicker">TAM · global, 2035</div>
              <div className="stat__value">≈ $18B / yr</div>
              <p>
                9.1B AI-capable devices × ~$0.10 per month ≈ $10.9B, plus ≈ $4.5B Platform API and ≈ $2.6B Private Zones.
                About 45% of resolution revenue flows back to publishers.
              </p>
            </div>
            <div className="card">
              <div className="kicker">SAM · Latin America</div>
              <div className="stat__value">≈ $1.0B / yr</div>
              <p>680M AI-capable devices at Tier B ($0.09) ≈ $734M, plus ≈ $170M API and ≈ $100M Private Zones.</p>
            </div>
            <div className="card card--sun">
              <div className="kicker" style={{ color: 'var(--ink)' }}>
                Lodestar today · 2035
              </div>
              <div className="stat__value">{money(TOTAL_REVENUE, 0)} / yr</div>
              <p>
                Run-rate: {money(FACTS.revenue.device, 0)} devices · {money(FACTS.revenue.platform, 0)} API ·{' '}
                {money(FACTS.revenue.zones, 0)} zones. About 53% of the Latin American market, ~70% gross margin, profitable
                since 2033.
              </p>
            </div>
          </div>
          <p className="muted small" style={{ marginTop: 18 }}>
            Next: ≈ 1.7B more devices in markets that look like ours (Iberia, Lusophone Africa, Nigeria, Kenya, India,
            Indonesia), where Tier B and C pricing applies.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="section-head">
            <div className="eyebrow">Questions we get</div>
            <h2>Billing FAQ</h2>
          </div>
          <div className="faq">
            <details open>
              <summary>Isn’t this just a search API with a cache?</summary>
              <p>
                A search API returns links for a model to go crawl. Lodestar returns the answer itself: a signed, licensed,
                attributed packet with a TTL. It is built so the model never has to crawl. The difference shows up in the
                bill: 2026-era search APIs charged dollars per thousand queries, and Lodestar charges cents, because one
                compile serves millions.
              </p>
            </details>
            <details>
              <summary>What if a big tech company copies the model?</summary>
              <p>
                Some tried. A resolver run by one platform is a resolver its competitors won’t use, and publishers won’t
                license it on the same terms. Neutrality, the licensing network and the edge footprint take years to build
                and can’t be bought. Being open and boring, like DNS, is our moat.
              </p>
            </details>
            <details>
              <summary>Why would carriers host hardware for free?</summary>
              <p>
                Because it saves them money. Every answer served from an edge inside their network is international transit
                they don’t buy, and they earn 8% of the value of every resolution served. In prepaid markets, many carriers
                also zero-rate Lodestar traffic to advertise “your assistant works even without data balance”.
              </p>
            </details>
            <details>
              <summary>Do people ever pay?</summary>
              <p>
                No. Lodestar is infrastructure, like DNS: it comes with the device and the plan. People pay for phones,
                assistants and apps; those companies pay us.
              </p>
            </details>
            <details>
              <summary>Can publishers pay to rank higher?</summary>
              <p>
                No, and this is the line we never cross. No money flows from publishers to Lodestar, so ranking can’t be
                bought. Authority comes from verification, accuracy and correction speed, and it is audited every year.
              </p>
            </details>
          </div>
        </div>
      </section>

      <CtaBand title={<>Make Lodestar part of your device.</>}>
        Lodestar Inside ships as a system service for Android, Linux and RTOS builds. Most OEMs integrate in under a quarter.
      </CtaBand>
    </>
  )
}
