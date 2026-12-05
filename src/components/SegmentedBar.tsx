import { useEffect, useRef, useState } from 'react'

export type Part = { key: string; name: string; detail?: string; share: number; color: string; ink: string; value?: string }

// Tall segmented bar (one whole split into parts). Labels print inside a block
// only when they fit; hover/focus shows a tooltip; a table view is one click away.
export default function SegmentedBar({ parts, label, valueHeader = 'Value' }: { parts: Part[]; label: string; valueHeader?: string }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [hover, setHover] = useState<string | null>(null)
  const [showTable, setShowTable] = useState(false)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const total = parts.reduce((a, p) => a + p.share, 0)
  const usable = Math.max(0, width - 2 * (parts.length - 1))
  const pxOf = (p: Part) => (p.share / total) * usable
  const text = (p: Part) => `${+p.share.toFixed(1)}%`
  const fits = (p: Part) => width > 0 && pxOf(p) >= text(p).length * 7.6 + 16

  let acc = 0
  const centers: Record<string, number> = {}
  parts.forEach((p) => {
    const w = pxOf(p)
    centers[p.key] = acc + w / 2
    acc += w + 2
  })
  const hovered = parts.find((p) => p.key === hover)

  return (
    <div className="segbar">
      <div className="segbar__track" ref={trackRef} role="list" aria-label={label}>
        {parts.map((p) => (
          <div
            key={p.key}
            role="listitem"
            tabIndex={0}
            className="segbar__part"
            aria-label={`${p.name}: ${text(p)}${p.value ? `, ${p.value}` : ''}`}
            style={{ flex: `${p.share} 1 0`, background: p.color, color: p.ink }}
            onMouseEnter={() => setHover(p.key)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(p.key)}
            onBlur={() => setHover(null)}
          >
            {fits(p) ? text(p) : null}
          </div>
        ))}
      </div>
      {hovered && (
        <div className="tooltip" style={{ left: Math.min(Math.max(centers[hovered.key], 90), Math.max(width - 90, 90)), top: -8, bottom: 'auto', transform: 'translate(-50%, -100%)' }}>
          <b>{hovered.name}</b> · {text(hovered)}
          {hovered.value && <div>{hovered.value}</div>}
          {hovered.detail && <div style={{ opacity: 0.75 }}>{hovered.detail}</div>}
        </div>
      )}
      <div className="segbar__legend">
        {parts.map((p) => (
          <span key={p.key}>
            <i className="dot" style={{ background: p.color }} />
            {p.name}
            {!fits(p) && <b style={{ color: 'var(--ink)' }}> · {text(p)}</b>}
          </span>
        ))}
      </div>
      <button className="table-toggle" onClick={() => setShowTable((s) => !s)} aria-expanded={showTable}>
        {showTable ? 'Hide table' : 'Show as table'}
      </button>
      {showTable && (
        <div className="table-wrap" style={{ marginTop: 12 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Part</th>
                <th className="num">Share</th>
                {parts.some((p) => p.value) && <th className="num">{valueHeader}</th>}
              </tr>
            </thead>
            <tbody>
              {parts.map((p) => (
                <tr key={p.key}>
                  <td>
                    {p.name}
                    {p.detail && <div className="muted small">{p.detail}</div>}
                  </td>
                  <td className="num">{text(p)}</td>
                  {parts.some((q) => q.value) && <td className="num">{p.value}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
