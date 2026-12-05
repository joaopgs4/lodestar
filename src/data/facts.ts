// Single source of truth for every 2035 number on the site, so pages never
// disagree with each other. All figures are design fiction for the year 2035
// unless they appear in `sources.ts` (real, dated ≤ 2026).

export const FACTS = {
  founded: 2028,
  hq: 'São Paulo',
  people: 640,
  countries: 19,

  devicesMAD: 310_000_000, // monthly active devices using Lodestar Inside
  resolutionsPerDeviceDay: 42,
  resolutionsPerDay: 16_300_000_000, // devices (13.0B) + Platform API (3.3B)
  edges: 1_420,
  edgeNetworks: 236, // carriers, ISPs and IXPs hosting Lodestar Edge
  publishersPaid: 18_400,
  paidToPublishers12m: 205_000_000, // USD, trailing 12 months
  medianEdgeLatencyMs: 16,
  crawlerLoadDrop: 94, // % less crawler load on partner publishers vs 2029

  // where resolutions are answered (share of all resolutions, network-wide)
  layers: [
    { key: 'device', name: 'On device', detail: 'Cutoff Patch + local cache', share: 52, color: 'var(--c-device)', ink: '#fff' },
    { key: 'edge', name: 'Lodestar Edge', detail: 'inside the user’s carrier or IXP', share: 38, color: 'var(--c-edge)', ink: '#18150A' },
    { key: 'resolver', name: 'Regional resolver', detail: 'warm cache, packet assembly', share: 8.5, color: 'var(--c-lodestar)', ink: '#18150A' },
    { key: 'origin', name: 'Cold compile from source', detail: 'fetched once, then cached for everyone', share: 1.5, color: 'var(--c-publisher)', ink: '#fff' },
  ],

  // 2035 run-rate revenue (USD)
  revenue: {
    device: 335_000_000, // Lodestar Inside: 310M MAD × $0.09 × 12
    platform: 120_000_000, // Platform API: ~1.2T resolutions/yr at ~$0.10 / 1k blended
    zones: 76_000_000, // Private Zones: ~1,900 orgs × ~$40k / yr
  },

  // how every dollar of resolution revenue is split ("knowledge interchange")
  split: { publishers: 45, edgeHosts: 8, lodestar: 47 },

  // blended revenue per resolution across the network
  rprPer1k: 0.0765, // USD per 1,000 resolutions
} as const

export const RESOLUTION_REVENUE = FACTS.revenue.device + FACTS.revenue.platform
export const TOTAL_REVENUE = RESOLUTION_REVENUE + FACTS.revenue.zones

// ---------- formatting helpers ----------
export function compact(n: number, digits = 1): string {
  const abs = Math.abs(n)
  const fmt = (v: number, s: string) => `${(+v.toFixed(digits)).toLocaleString('en-US')}${s}`
  if (abs >= 1e12) return fmt(n / 1e12, 'T')
  if (abs >= 1e9) return fmt(n / 1e9, 'B')
  if (abs >= 1e6) return fmt(n / 1e6, 'M')
  if (abs >= 1e3) return fmt(n / 1e3, 'K')
  return (+n.toFixed(digits)).toLocaleString('en-US')
}

export function money(n: number, digits = 1): string {
  return `$${compact(n, digits)}`
}

export function bytes(n: number): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB']
  let i = 0
  let v = n
  while (v >= 1000 && i < units.length - 1) {
    v /= 1000
    i++
  }
  return `${(+v.toFixed(v < 10 ? 1 : 0)).toLocaleString('en-US')} ${units[i]}`
}
