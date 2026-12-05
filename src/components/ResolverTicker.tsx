import { useEffect, useState } from 'react'

type Row = { loc: string; q: string; intent: string; layer: 'device' | 'edge' | 'resolver' | 'origin'; where: string; ms: number }

const LAYER_COLOR: Record<Row['layer'], string> = {
  device: 'var(--c-device)',
  edge: 'var(--c-edge)',
  resolver: 'var(--c-lodestar)',
  origin: 'var(--c-publisher)',
}

const ROWS: Row[] = [
  { loc: 'pt-BR', q: 'quem ganhou o carnaval do rio?', intent: 'event.result', layer: 'edge', where: 'GIG-04', ms: 11 },
  { loc: 'es-MX', q: '¿hay paro en el metro hoy?', intent: 'transit.status', layer: 'edge', where: 'MEX-11', ms: 9 },
  { loc: 'pt-BR', q: 'prazo do imposto de renda 2035', intent: 'deadline', layer: 'device', where: 'patch W11', ms: 2 },
  { loc: 'en', q: 'is starfall odyssey ii worth it?', intent: 'review.consensus', layer: 'edge', where: 'GRU-07', ms: 14 },
  { loc: 'es-CO', q: 'precio del dólar hoy', intent: 'fx.rate', layer: 'edge', where: 'BOG-02', ms: 8 },
  { loc: 'pt-BR', q: 'o ipê x3 tem bateria removível?', intent: 'product.spec', layer: 'origin', where: 'compile', ms: 540 },
  { loc: 'es-AR', q: '¿a qué hora juega boca?', intent: 'event.schedule', layer: 'edge', where: 'EZE-05', ms: 12 },
  { loc: 'es-PE', q: '¿lloverá mañana en lima?', intent: 'weather.forecast', layer: 'edge', where: 'LIM-01', ms: 10 },
  { loc: 'pt-BR', q: 'voo LA3312 está atrasado?', intent: 'flight.status', layer: 'edge', where: 'GRU-02', ms: 7 },
  { loc: 'es-UY', q: '¿abren los bancos el lunes?', intent: 'calendar.holiday', layer: 'device', where: 'cache', ms: 1 },
  { loc: 'es-CL', q: 'horario línea 7 este domingo', intent: 'transit.schedule', layer: 'resolver', where: 'SCL', ms: 31 },
  { loc: 'en', q: 'new rules for pix limits?', intent: 'policy.change', layer: 'resolver', where: 'GRU', ms: 36 },
  { loc: 'pt-BR', q: 'quanto custa o starfall 2?', intent: 'product.price', layer: 'device', where: 'patch W11', ms: 2 },
  { loc: 'es-MX', q: 'resultado américa vs chivas', intent: 'event.result', layer: 'edge', where: 'GDL-03', ms: 13 },
]

const LAYER_LABEL: Record<Row['layer'], string> = { device: 'DEVICE', edge: 'EDGE', resolver: 'RESOLVER', origin: 'COMPILE' }

function clock(offset: number) {
  const base = 9 * 3600 + 41 * 60 + 7 + offset
  const h = Math.floor(base / 3600) % 24
  const m = Math.floor(base / 60) % 60
  const s = base % 60
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':')
}

export default function ResolverTicker() {
  const [tick, setTick] = useState(8)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const t = setInterval(() => setTick((v) => v + 1), 1700)
    return () => clearInterval(t)
  }, [])

  const visible = Array.from({ length: 8 }, (_, k) => {
    const n = tick - k
    return { n, row: ROWS[((n % ROWS.length) + ROWS.length) % ROWS.length] }
  })
  const today = 6_214_000_000 + tick * 9_581

  return (
    <div className="console" aria-label="Sample of live resolutions on the Lodestar network">
      <div className="console__bar">
        <span className="lights" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        resolver log · krp://north.lodestar.net
        <span className="console__live">LIVE</span>
      </div>
      <div className="console__body" aria-hidden="true">
        {visible.map(({ n, row }) => (
          <div className="log-row" key={n}>
            <span className="t">{clock(n * 2)}</span>
            <span className="loc">{row.loc}</span>
            <span className="q">
              {row.q}
              <small>{row.intent}</small>
            </span>
            <span className="layer">
              <i className="dot" style={{ background: LAYER_COLOR[row.layer], width: 8, height: 8, marginRight: 6 }} />
              {LAYER_LABEL[row.layer]}
              <small style={{ display: 'block', color: '#8f876c', fontWeight: 500 }}>
                {row.where} · {row.ms} ms
              </small>
            </span>
          </div>
        ))}
      </div>
      <div className="console__foot">
        <span>
          today: <b>{(today / 1e9).toFixed(3)}B</b> resolutions
        </span>
        <span>
          <b>98.5%</b> never touched a source
        </span>
      </div>
    </div>
  )
}
