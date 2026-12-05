// A star chart of the network: equirectangular projection, no coastlines.
// Live cities glow yellow; expansion markets are hollow rings.

const W = 1200
const LON0 = -112
const LON1 = 114
const LAT0 = 44
const LAT1 = -40
const H = Math.round(((LAT0 - LAT1) / (LON1 - LON0)) * W)

const px = (lon: number) => ((lon - LON0) / (LON1 - LON0)) * W
const py = (lat: number) => ((LAT0 - lat) / (LAT0 - LAT1)) * H

type City = { name: string; lat: number; lon: number; hub?: string; label?: 'l' | 'r' | 't' | 'b'; big?: boolean }

const LIVE: City[] = [
  { name: 'São Paulo · HQ', lat: -23.55, lon: -46.63, big: true, label: 'b' },
  { name: 'Rio de Janeiro', lat: -22.91, lon: -43.17, hub: 'São Paulo · HQ' },
  { name: 'Belo Horizonte', lat: -19.92, lon: -43.94, hub: 'São Paulo · HQ', label: 'r' },
  { name: 'Brasília', lat: -15.79, lon: -47.88, hub: 'Belo Horizonte' },
  { name: 'Salvador', lat: -12.97, lon: -38.5, hub: 'Brasília' },
  { name: 'Recife', lat: -8.05, lon: -34.88, hub: 'Salvador' },
  { name: 'Fortaleza', lat: -3.72, lon: -38.54, hub: 'Recife', label: 'r' },
  { name: 'Belém', lat: -1.46, lon: -48.49, hub: 'Fortaleza' },
  { name: 'Manaus', lat: -3.12, lon: -60.02, hub: 'Belém' },
  { name: 'Curitiba', lat: -25.43, lon: -49.27, hub: 'São Paulo · HQ' },
  { name: 'Porto Alegre', lat: -30.03, lon: -51.23, hub: 'Curitiba' },
  { name: 'Buenos Aires', lat: -34.6, lon: -58.38, big: true, label: 'b' },
  { name: 'Montevideo', lat: -34.9, lon: -56.16, hub: 'Buenos Aires' },
  { name: 'Córdoba', lat: -31.42, lon: -64.18, hub: 'Buenos Aires' },
  { name: 'Asunción', lat: -25.26, lon: -57.58, hub: 'Buenos Aires' },
  { name: 'Santiago', lat: -33.45, lon: -70.67, big: true, label: 'l' },
  { name: 'La Paz', lat: -16.5, lon: -68.15, hub: 'Lima' },
  { name: 'Lima', lat: -12.05, lon: -77.04, big: true, label: 'l' },
  { name: 'Quito', lat: -0.18, lon: -78.47, hub: 'Bogotá' },
  { name: 'Bogotá', lat: 4.71, lon: -74.07, big: true, label: 'r' },
  { name: 'Medellín', lat: 6.24, lon: -75.58, hub: 'Bogotá' },
  { name: 'Caracas', lat: 10.48, lon: -66.9, hub: 'Bogotá' },
  { name: 'Panama City', lat: 8.98, lon: -79.52, hub: 'Medellín' },
  { name: 'San José', lat: 9.93, lon: -84.08, hub: 'Panama City' },
  { name: 'Guatemala City', lat: 14.63, lon: -90.51, hub: 'San José' },
  { name: 'Mexico City', lat: 19.43, lon: -99.13, big: true, label: 'b' },
  { name: 'Guadalajara', lat: 20.67, lon: -103.35, hub: 'Mexico City' },
  { name: 'Monterrey', lat: 25.69, lon: -100.32, hub: 'Mexico City' },
  { name: 'Santo Domingo', lat: 18.49, lon: -69.93, hub: 'San Juan' },
  { name: 'San Juan', lat: 18.47, lon: -66.11, hub: 'Caracas' },
]

const NEXT: (City & { when: string })[] = [
  { name: 'Lisbon', lat: 38.72, lon: -9.14, when: '2035', label: 'l' },
  { name: 'Madrid', lat: 40.42, lon: -3.7, when: '2036', label: 'r' },
  { name: 'Luanda', lat: -8.84, lon: 13.23, when: '2036', label: 'r' },
  { name: 'Maputo', lat: -25.97, lon: 32.57, when: '2036', label: 'r' },
  { name: 'Lagos', lat: 6.52, lon: 3.38, when: '2036', label: 'r' },
  { name: 'Nairobi', lat: -1.29, lon: 36.82, when: '2037', label: 'r' },
  { name: 'Mumbai', lat: 19.08, lon: 72.88, when: '2037', label: 'r' },
  { name: 'Jakarta', lat: -6.21, lon: 106.85, when: '2037', label: 'l' },
]

const byName = (n: string) => LIVE.find((c) => c.name === n)!
const BACKBONE = ['Mexico City', 'Bogotá', 'Lima', 'Santiago', 'Buenos Aires']

// expansion routes follow real subsea cables: EllaLink (Fortaleza–Sines) and SACS (Fortaleza–Luanda)
function arc(a: { lat: number; lon: number }, b: { lat: number; lon: number }, lift = 0.25) {
  const x1 = px(a.lon), y1 = py(a.lat), x2 = px(b.lon), y2 = py(b.lat)
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const dx = x2 - x1, dy = y2 - y1
  const cx = mx - dy * lift, cy = my + dx * lift
  return `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`
}

function Star({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  const k = r * 0.28
  return <path d={`M${x} ${y - r}L${x + k} ${y - k}L${x + r} ${y}L${x + k} ${y + k}L${x} ${y + r}L${x - k} ${y + k}L${x - r} ${y}L${x - k} ${y - k}Z`} fill={fill} />
}

function Label({ c, text, fill, size = 12, weight = 500 }: { c: City; text: string; fill: string; size?: number; weight?: number }) {
  const x = px(c.lon), y = py(c.lat)
  const pos = c.label ?? 'r'
  const dx = pos === 'r' ? 12 : pos === 'l' ? -12 : 0
  const dy = pos === 't' ? -12 : pos === 'b' ? 20 : 4
  const anchor = pos === 'r' ? 'start' : pos === 'l' ? 'end' : 'middle'
  return (
    <text x={x + dx} y={y + dy} textAnchor={anchor} style={{ fill, fontSize: size, fontWeight: weight, fontFamily: 'var(--font-sans)' }}>
      {text}
    </text>
  )
}

export default function ConstellationMap() {
  const fortaleza = byName('Fortaleza')
  const sp = byName('São Paulo · HQ')
  const routes = [
    { to: NEXT[0], from: fortaleza, lift: -0.18 }, // EllaLink → Iberia
    { to: NEXT[2], from: fortaleza, lift: 0.12 }, // SACS → Angola
    { to: NEXT[3], from: sp, lift: 0.1 },
    { to: NEXT[4], from: fortaleza, lift: -0.12 },
  ]

  return (
    <div>
      <div className="map-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="map-title map-desc">
          <title id="map-title">Lodestar network, 2035</title>
          <desc id="map-desc">
            Live in {LIVE.length} metro regions across Latin America, with regional hubs in São Paulo, Mexico City, Bogotá,
            Lima, Santiago and Buenos Aires. Expanding to {NEXT.map((n) => `${n.name} (${n.when})`).join(', ')}.
          </desc>
          {/* graticule */}
          {Array.from({ length: 16 }, (_, i) => -105 + i * 15).map((lon) => (
            <line key={`lo${lon}`} x1={px(lon)} x2={px(lon)} y1={0} y2={H} stroke="#2a2617" strokeWidth={1} />
          ))}
          {[-30, -15, 0, 15, 30].map((lat) => (
            <line key={`la${lat}`} x1={0} x2={W} y1={py(lat)} y2={py(lat)} stroke={lat === 0 ? '#3a3524' : '#2a2617'} strokeWidth={1} />
          ))}
          <text x={8} y={py(0) - 6} style={{ fill: '#6b6449', fontSize: 10, fontFamily: 'var(--font-mono)', letterSpacing: '0.12em' }}>
            EQUATOR
          </text>

          {/* expansion routes */}
          {routes.map((r) => (
            <path key={r.to.name} d={arc(r.from, r.to, r.lift)} fill="none" stroke="#8f876c" strokeWidth={1.2} strokeDasharray="3 6" />
          ))}

          {/* constellation lines */}
          {LIVE.filter((c) => c.hub).map((c) => {
            const h = byName(c.hub!)
            return <line key={`l-${c.name}`} x1={px(c.lon)} y1={py(c.lat)} x2={px(h.lon)} y2={py(h.lat)} stroke="rgba(255,210,31,.35)" strokeWidth={1.2} />
          })}
          {BACKBONE.map((n) => {
            const c = byName(n)
            return <path key={`b-${n}`} d={arc(c, sp, 0.08)} fill="none" stroke="rgba(255,210,31,.55)" strokeWidth={1.6} />
          })}

          {/* live cities */}
          {LIVE.map((c) => (
            <g key={c.name}>
              {c.big && <circle cx={px(c.lon)} cy={py(c.lat)} r={16} fill="rgba(255,210,31,.12)" />}
              <Star x={px(c.lon)} y={py(c.lat)} r={c.big ? 10 : 5.5} fill="var(--sun)" />
            </g>
          ))}
          {LIVE.filter((c) => c.big || c.label).map((c) => (
            <Label key={`t-${c.name}`} c={c} text={c.name} fill={c.big ? '#fff' : '#cfc6a6'} size={c.big ? 13 : 11.5} weight={c.big ? 650 : 500} />
          ))}

          {/* next markets */}
          {NEXT.map((c) => (
            <g key={c.name}>
              <circle cx={px(c.lon)} cy={py(c.lat)} r={7} fill="none" stroke="var(--sun)" strokeWidth={1.6} />
              <circle cx={px(c.lon)} cy={py(c.lat)} r={7} fill="none" stroke="var(--sun)" strokeWidth={1.2} opacity={0.6}>
                <animate attributeName="r" values="7;18" dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values=".6;0" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <Label c={c} text={`${c.name} · ${c.when}`} fill="#e9e2c6" size={12} />
            </g>
          ))}

          <text x={px(-30)} y={py(-36)} style={{ fill: '#8f876c', fontSize: 10.5, fontFamily: 'var(--font-mono)' }}>
            expansion routes follow the EllaLink and SACS subsea cables out of Fortaleza
          </text>
        </svg>
      </div>
      <div className="map-legend">
        <span>
          <svg width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true">
            <Star x={0} y={0} r={7} fill="var(--sun)" />
          </svg>
          Live: {LIVE.length} metro regions, 19 countries
        </span>
        <span>
          <svg width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true">
            <circle r={6} fill="none" stroke="var(--sun)" strokeWidth={1.6} />
          </svg>
          Launching 2035–2037
        </span>
        <span>
          <svg width="26" height="8" aria-hidden="true">
            <line x1="0" y1="4" x2="26" y2="4" stroke="rgba(255,210,31,.55)" strokeWidth="2" />
          </svg>
          Regional backbone to São Paulo
        </span>
      </div>
    </div>
  )
}
