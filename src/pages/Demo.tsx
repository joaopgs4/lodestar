import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CodeBlock } from '../components/CodeBlock'
import { Arrow, Icon } from '../components/Icon'
import { PageHero, usePageTitle } from '../components/Layout'
import { DEMO_QUERIES } from '../data/demo'
import { FACTS } from '../data/facts'

function Rich({ html }: { html: string }) {
  // only <em> is used in hop descriptions
  const parts = html.split(/<\/?em>/)
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : <span key={i}>{p}</span>))}
    </>
  )
}

const usd = (n: number) => `$${n.toFixed(7)}`

const LAYER_TAG: Record<string, { color: string; label: string }> = {
  device: { color: 'var(--c-device)', label: 'On device' },
  edge: { color: 'var(--c-edge)', label: 'Edge' },
  cold: { color: 'var(--c-publisher)', label: 'Cold compile' },
  nx: { color: 'var(--ink-3)', label: 'Negative answer' },
}

export default function Demo() {
  usePageTitle('Live resolver demo')
  const [id, setId] = useState(DEMO_QUERIES[0].id)
  const [shown, setShown] = useState(0)
  const [run, setRun] = useState(0)
  const q = DEMO_QUERIES.find((d) => d.id === id)!
  const done = shown >= q.hops.length

  useEffect(() => {
    setShown(0)
    const timers = q.hops.map((h, k) =>
      // visual pacing: real milliseconds are tiny, so stretch them for the eye
      setTimeout(() => setShown(k + 1), 350 + k * 420 + Math.min(h.ms, 600) * 0.9),
    )
    return () => timers.forEach(clearTimeout)
  }, [id, run, q.hops])

  const { publishers, edgeHosts, lodestar } = FACTS.split
  const price = q.billing.price

  return (
    <>
      <PageHero
        eyebrow="Live resolver demo"
        title={
          <>
            Ask what a small model <span className="mark">can’t know</span>.
          </>
        }
        lead="Pick a question asked somewhere in Latin America in 2035. Watch it resolve hop by hop, read the signed packet the model receives, and see the receipt: who paid, and who got paid."
      />
      <section className="section section--tight">
        <div className="container demo">
          <div className="q-list" role="group" aria-label="Example questions">
            {DEMO_QUERIES.map((d) => (
              <button key={d.id} className="q-item" aria-pressed={d.id === id} onClick={() => { setId(d.id); setRun((r) => r + 1) }}>
                <span className="q">{d.question}</span>
                {d.translation && <span className="muted small">{d.translation}</span>}
                <span className="meta">
                  <span className="tag tag--line">{d.locale}</span>
                  <span className="tag tag--line">
                    <i className="dot" style={{ background: LAYER_TAG[d.layer].color, width: 8, height: 8 }} /> {d.layerLabel}
                  </span>
                </span>
              </button>
            ))}
            <p className="small muted" style={{ marginTop: 8 }}>
              Questions, publishers and companies in this demo are fictional. The mechanics are the point.
            </p>
          </div>

          <div className="demo__out">
            <div className="card" style={{ padding: '18px 20px' }}>
              <div className="kicker">Context</div>
              <div style={{ fontWeight: 600 }}>{q.context}</div>
            </div>

            <ol className="hops" aria-live="polite" aria-label="Resolution hops">
              {q.hops.slice(0, shown).map((h, k) => (
                <li key={`${run}-${k}`}>
                  <span className="ms">{h.ms} ms</span>
                  <span className="where">{h.where}</span>
                  <span className="what">
                    <Rich html={h.what} />
                  </span>
                </li>
              ))}
              {!done && (
                <li style={{ color: '#8f876c' }}>
                  <span className="ms">…</span>
                  <span className="where">resolving</span>
                  <span className="what" />
                </li>
              )}
            </ol>

            {done && (
              <>
                <div className="answer-card">
                  <div className="kicker" style={{ color: 'var(--ink)' }}>
                    What the model says
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '1.08rem', lineHeight: 1.45 }}>{q.answer}</div>
                  {q.answerEn && <div className="small" style={{ marginTop: 6 }}>{q.answerEn}</div>}
                  <div className="src">
                    {q.sources.map((s) => (
                      <span key={s.name}>
                        {s.name} · {Math.round(s.weight * 100)}%
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-2" style={{ alignItems: 'start' }}>
                  <CodeBlock lang="json" wrap title="knowledge packet (what the model receives)" code={JSON.stringify(q.packet, null, 2)} />
                  <div className="stack">
                    <div className="receipt">
                      <h4>Receipt</h4>
                      <div style={{ paddingBottom: 8, borderBottom: '1px dotted var(--line-strong)', marginBottom: 2 }}>
                        <div className="muted small">Billed to</div>
                        <div style={{ fontWeight: 600 }}>{q.billing.billedTo}</div>
                      </div>
                      {price !== null ? (
                        <>
                          <div className="row">
                            <span>Value of this resolution</span>
                            <span>{usd(price)}</span>
                          </div>
                          <div className="row">
                            <span>→ Publishers ({publishers}%, split by attribution weight)</span>
                            <span>{usd((price * publishers) / 100)}</span>
                          </div>
                          <div className="row">
                            <span>
                              → Edge host ({edgeHosts}%): {q.billing.edgeHost}
                            </span>
                            <span>{usd((price * edgeHosts) / 100)}</span>
                          </div>
                          <div className="row">
                            <span>→ Lodestar ({lodestar}%)</span>
                            <span>{usd((price * lodestar) / 100)}</span>
                          </div>
                        </>
                      ) : null}
                      {q.billing.extra?.map((e) => (
                        <div className="row" key={e}>
                          <span>{e}</span>
                          <span />
                        </div>
                      ))}
                    </div>
                    <div className="card card--wash" style={{ padding: 18 }}>
                      <div className="kicker">At network scale</div>
                      <p style={{ marginBottom: 10 }}>{q.volume}</p>
                      <div className="kicker" style={{ marginTop: 12 }}>
                        Without Lodestar
                      </div>
                      <p className="small">{q.without}</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="btn-row">
              <button className="btn btn--ink btn--sm" onClick={() => setRun((r) => r + 1)}>
                <Icon name="reset" size={16} /> Resolve again
              </button>
              <Link to="/how-it-works" className="btn btn--ghost btn--sm">
                How the network works <Arrow />
              </Link>
              <Link to="/who-pays" className="btn btn--ghost btn--sm">
                How the money moves <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
