import { useState } from 'react'
import { FACTS, RESOLUTION_REVENUE, TOTAL_REVENUE, money } from '../../data/facts'

const SCALE = 0.6 / 1_000_000 // px per USD
const GAP = 40
const TOP = 100 // where bands start on the ledger
const H = 520

type Party = { id: string; title: string; sub: string; value: number; color: string; fill: string; note: string }

const { split, revenue } = FACTS

const PAYERS: Party[] = [
  {
    id: 'device', title: 'Device makers & OS vendors', sub: 'Lodestar Inside · per active device', value: revenue.device,
    color: 'var(--ink)', fill: 'rgba(24,21,10,.13)',
    note: 'Phone, PC, car and TV makers pay a flat monthly fee per active device so their built-in assistant knows what happened today, without paying for cloud inference.',
  },
  {
    id: 'platform', title: 'Model & agent platforms', sub: 'Platform API · per 1,000 resolutions', value: revenue.platform,
    color: 'var(--ink)', fill: 'rgba(24,21,10,.13)',
    note: 'Model distributors, agent platforms and app developers pay per resolution: metered, self-serve and with a free tier.',
  },
  {
    id: 'zones', title: 'Enterprises & governments', sub: 'Private Zones · per zone + usage', value: revenue.zones,
    color: 'var(--ink)', fill: 'rgba(24,21,10,.13)',
    note: 'Organizations run private resolvers so their own documents become authoritative zones for their own devices. This revenue is not shared, because the content is theirs.',
  },
]

const publishersValue = (RESOLUTION_REVENUE * split.publishers) / 100
const edgeValue = (RESOLUTION_REVENUE * split.edgeHosts) / 100
const lodestarValue = TOTAL_REVENUE - publishersValue - edgeValue

const PAYEES: Party[] = [
  {
    id: 'publishers', title: 'Publishers', sub: `${split.publishers}% of resolution revenue`, value: publishersValue,
    color: 'var(--c-publisher)', fill: 'rgba(47,111,214,.32)',
    note: 'Paid monthly, pro rata to how often each source is part of an answer (attribution units). This is the machine-reading license the web never had.',
  },
  {
    id: 'edge', title: 'Edge hosts', sub: `${split.edgeHosts}% of resolution revenue`, value: edgeValue,
    color: 'var(--c-edge)', fill: 'rgba(14,159,126,.32)',
    note: 'Carriers, ISPs and IXPs hosting Lodestar Edge earn a share of every resolution served from their racks, on top of the transit costs they save.',
  },
  {
    id: 'lodestar', title: 'Lodestar', sub: `${split.lodestar}% + Private Zones`, value: lodestarValue,
    color: 'var(--c-lodestar)', fill: 'rgba(242,166,0,.42)',
    note: 'Funds the network: compile compute, relays, the Registry, trust & safety, R&D and margin. Roughly 70% gross margin, because most answers are cache hits that cost almost nothing to serve.',
  },
]

function layout(parties: Party[]) {
  const total = parties.reduce((a, p) => a + p.value * SCALE, 0) + GAP * (parties.length - 1)
  let y = (H - total) / 2
  let ly = TOP
  return parties.map((p) => {
    const h = p.value * SCALE
    const r = { ...p, y, h, ly }
    y += h + GAP
    ly += h
    return r
  })
}

function band(x0: number, y0: number, x1: number, y1: number, h: number) {
  const xm = (x0 + x1) / 2
  return `M${x0} ${y0} C${xm} ${y0} ${xm} ${y1} ${x1} ${y1} L${x1} ${y1 + h} C${xm} ${y1 + h} ${xm} ${y0 + h} ${x0} ${y0 + h} Z`
}

export default function MoneyFlow() {
  const [hover, setHover] = useState<string | null>(null)
  const left = layout(PAYERS)
  const right = layout(PAYEES)
  const all = [...PAYERS, ...PAYEES]
  const focused = all.find((p) => p.id === hover)

  const LX = 300 // left node bar x
  const RX = 900 // right node bar x
  const BX0 = 520
  const BX1 = 700

  return (
    <figure className="diagram" style={{ margin: 0 }}>
      <div className="diagram__scroll">
        <svg className="dg" viewBox={`0 0 1200 ${H}`} role="img" aria-labelledby="mf-title mf-desc">
          <title id="mf-title">Where the money comes from and where it goes (2035 run-rate)</title>
          <desc id="mf-desc">
            {PAYERS.map((p) => `${p.title} pay ${money(p.value, 0)}. `).join('')}
            {PAYEES.map((p) => `${p.title} receive ${money(p.value, 0)}. `).join('')}
          </desc>

          {/* inbound bands */}
          {left.map((p) => (
            <path
              key={p.id}
              d={band(LX + 12, p.y, BX0, p.ly, p.h)}
              fill={p.fill}
              opacity={hover && hover !== p.id ? 0.45 : 1}
              onMouseEnter={() => setHover(p.id)}
              onMouseLeave={() => setHover(null)}
              style={{ transition: 'opacity .15s' }}
            />
          ))}
          {/* outbound bands */}
          {right.map((p) => (
            <path
              key={p.id}
              d={band(BX1, p.ly, RX, p.y, p.h)}
              fill={p.fill}
              opacity={hover && hover !== p.id ? 0.45 : 1}
              onMouseEnter={() => setHover(p.id)}
              onMouseLeave={() => setHover(null)}
              style={{ transition: 'opacity .15s' }}
            />
          ))}

          {/* ledger */}
          <rect x={BX0} y={TOP - 22} width={BX1 - BX0} height={TOTAL_REVENUE * SCALE + 44} rx={16} fill="var(--sun)" />
          <text className="t-zone" x={(BX0 + BX1) / 2} y={TOP + 70} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 12 }}>
            SETTLEMENT LEDGER
          </text>
          <text x={(BX0 + BX1) / 2} y={TOP + 128} textAnchor="middle" style={{ fontSize: 40, fontWeight: 650, letterSpacing: '-0.03em' }}>
            {money(TOTAL_REVENUE, 0)}
          </text>
          <text className="t-sub" x={(BX0 + BX1) / 2} y={TOP + 152} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 13.5 }}>
            a year · 2035 run-rate
          </text>
          <text className="t-sub" x={(BX0 + BX1) / 2} y={TOP + 210} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 13.5 }}>
            metered anonymously,
          </text>
          <text className="t-sub" x={(BX0 + BX1) / 2} y={TOP + 228} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 13.5 }}>
            settled every month
          </text>

          {/* left nodes + labels */}
          {left.map((p) => (
            <g key={p.id} onMouseEnter={() => setHover(p.id)} onMouseLeave={() => setHover(null)}>
              <rect x={LX} y={p.y} width={12} height={p.h} rx={4} fill={p.color} />
              <text className="t-title" x={LX - 14} y={p.y + p.h / 2 - 12} textAnchor="end" style={{ fontSize: 18 }}>
                {p.title}
              </text>
              <text className="t-sub" x={LX - 14} y={p.y + p.h / 2 + 8} textAnchor="end" style={{ fontSize: 13.5 }}>
                {p.sub}
              </text>
              <text x={LX - 14} y={p.y + p.h / 2 + 30} textAnchor="end" style={{ fontWeight: 700, fontSize: 17 }}>
                {money(p.value, 0)}
              </text>
            </g>
          ))}

          {/* right nodes + labels */}
          {right.map((p) => (
            <g key={p.id} onMouseEnter={() => setHover(p.id)} onMouseLeave={() => setHover(null)}>
              <rect x={RX} y={p.y} width={12} height={Math.max(p.h, 3)} rx={4} fill={p.color} />
              <text className="t-title" x={RX + 26} y={p.y + p.h / 2 - 12} style={{ fontSize: 18 }}>
                {p.title}
              </text>
              <text className="t-sub" x={RX + 26} y={p.y + p.h / 2 + 8} style={{ fontSize: 13.5 }}>
                {p.sub}
              </text>
              <text x={RX + 26} y={p.y + p.h / 2 + 30} style={{ fontWeight: 700, fontSize: 17 }}>
                {money(p.value, 0)}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <p className="diagram__hint">Scroll sideways to see the whole flow.</p>
      <figcaption className="inspector" aria-live="polite" style={{ gridTemplateColumns: '1fr' }}>
        {focused ? (
          <div>
            <div className="kicker">
              {focused.title} · {money(focused.value, 0)} / year
            </div>
            <p>{focused.note}</p>
          </div>
        ) : (
          <div>
            <div className="kicker">Hover a flow</div>
            <p>
              Three kinds of customers pay in. Every dollar of resolution revenue is split the same way: {split.publishers}%
              to the publishers whose knowledge was used, {split.edgeHosts}% to the carriers whose edges served it, and{' '}
              {split.lodestar}% to run the network.
            </p>
          </div>
        )}
      </figcaption>
      <table className="sr-only">
        <caption>Revenue flows, USD per year (2035 run-rate)</caption>
        <tbody>
          {all.map((p) => (
            <tr key={p.id}>
              <th scope="row">{p.title}</th>
              <td>{p.sub}</td>
              <td>{money(p.value, 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
