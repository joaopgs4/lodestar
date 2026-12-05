import { useEffect, useState } from 'react'
import { Icon } from '../Icon'

const CHAIN = [
  { id: 'device', label: 'Device', icon: 'device' },
  { id: 'relay', label: 'Oblivious relay', icon: 'relay' },
  { id: 'edge', label: 'Lodestar Edge', icon: 'edge' },
  { id: 'resolver', label: 'Regional resolver', icon: 'compass' },
  { id: 'core', label: 'Registry + Forge', icon: 'registry' },
  { id: 'origin', label: 'Authoritative source', icon: 'news' },
]

type Step = { at: string; title: string; body: string; ms: number; bytes: string; origin: number }
type Scenario = { id: string; label: string; share: string; question: string; steps: Step[] }

const SCENARIOS: Scenario[] = [
  {
    id: 'device',
    label: 'Answered on device',
    share: '52% of resolutions',
    question: '“When does Starfall Odyssey II come out?” (asked in pt-BR, from a phone in Recife)',
    steps: [
      {
        at: 'device', ms: 0, bytes: '0 B', origin: 0,
        title: 'The model notices a gap',
        body: 'The local model knows the franchise but not the release date. It was trained before the announcement. Instead of guessing, it emits an intent: game.release_date · Starfall Odyssey II · pt-BR.',
      },
      {
        at: 'device', ms: 2, bytes: '0 B', origin: 0,
        title: 'The Cutoff Patch already knows',
        body: 'This week’s Cutoff Patch shipped the release date to every device in Brazil, because it was among the most-asked new facts in the region. The packet is still inside its TTL, so no network is used.',
      },
      {
        at: 'device', ms: 3, bytes: '0 B', origin: 0,
        title: 'Answer with attribution, count anonymously',
        body: 'The assistant answers and shows the source. The device adds +1 to an encrypted aggregate counter; publishers get paid from these counts without anyone learning who asked what.',
      },
    ],
  },
  {
    id: 'edge',
    label: 'Edge hit',
    share: '38% of resolutions',
    question: '“Quem ganhou o Carnaval do Rio?” (Ash Wednesday, 17:42, Rio de Janeiro)',
    steps: [
      {
        at: 'device', ms: 0, bytes: '0 B', origin: 0,
        title: 'Intent formed, local miss',
        body: 'event.result · carnaval-rio-2035 · pt-BR. The result was announced 4 minutes ago, too fresh for any patch, so the local cache misses.',
      },
      {
        at: 'relay', ms: 4, bytes: '0.4 KB', origin: 0,
        title: 'Through the oblivious relay',
        body: 'The query is encrypted to the resolver’s public key and sent through an independent relay run by the carrier. The relay sees the phone’s address but not the question.',
      },
      {
        at: 'edge', ms: 9, bytes: '0.4 KB', origin: 0,
        title: 'The edge inside the carrier has it',
        body: 'The official results feed pushed the final scores to every edge seconds after they were announced. 1.9 million people in Rio are asking the same thing; all of them are served from this box.',
      },
      {
        at: 'device', ms: 14, bytes: '3.1 KB', origin: 0,
        title: 'Signed packet comes back',
        body: 'The client verifies the signature chain (source key → Registry → Forge), the model writes the answer in its own words, and the official league is credited on screen.',
      },
    ],
  },
  {
    id: 'cold',
    label: 'Cold compile',
    share: '1.5% of resolutions',
    question: '“Is Starfall Odyssey II worth buying?” (launch day, the first person in the region to ask)',
    steps: [
      {
        at: 'device', ms: 0, bytes: '0 B', origin: 0,
        title: 'A genuinely new question',
        body: 'review.consensus · Starfall Odyssey II · en. Reviews were published this morning. No device, edge or resolver has a packet for it yet.',
      },
      {
        at: 'edge', ms: 11, bytes: '0.4 KB', origin: 0,
        title: 'Relay → edge: miss',
        body: 'The query crosses the relay and reaches the nearest edge. Nothing is cached, so the edge forwards the query to the regional resolver.',
      },
      {
        at: 'resolver', ms: 24, bytes: '0.4 KB', origin: 0,
        title: 'The resolver plans the query',
        body: 'Entity aliasing (“Starfall 2”, “SO2”, “Starfall Odyssey II” → one id) and planning: this needs critic reviews, player sentiment and price, so it becomes three sub-intents.',
      },
      {
        at: 'core', ms: 61, bytes: '0.4 KB', origin: 0,
        title: 'Registry: who is authoritative?',
        body: 'The Registry returns seven sources that are authoritative for game reviews in en/pt/es, with their keys and reputation scores. It is the equivalent of following the NS records for a domain.',
      },
      {
        at: 'origin', ms: 540, bytes: '0.4 KB', origin: 7,
        title: 'The Forge compiles once',
        body: 'Five sources push via KRP feeds; two are fetched politely. Claims are extracted, cross-checked and weighted for attribution. One disagreement about performance on older handhelds is kept and flagged rather than averaged away.',
      },
      {
        at: 'device', ms: 612, bytes: '3.4 KB', origin: 7,
        title: 'Signed, cached everywhere, served to millions',
        body: 'The packet is signed, given a 6-hour TTL and cached at the resolver and edges on its way back. The next 2.3 million people who ask today are edge hits. Those 7 origin fetches are all the web will see.',
      },
    ],
  },
]

export default function LifecycleStepper() {
  const [sid, setSid] = useState('edge')
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  const sc = SCENARIOS.find((s) => s.id === sid)!
  const step = sc.steps[i]

  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => setI((v) => (v + 1) % sc.steps.length), 3600)
    return () => clearTimeout(t)
  }, [auto, i, sc.steps.length])

  const pick = (id: string) => {
    setSid(id)
    setI(0)
    setAuto(true)
  }

  // nodes touched so far (for the "visited" state) and the furthest node reached
  const furthest = Math.max(...sc.steps.slice(0, i + 1).map((s) => CHAIN.findIndex((c) => c.id === s.at)))
  const visited = new Set(CHAIN.slice(0, furthest + 1).map((c) => c.id))
  const fillPct = furthest <= 0 ? 0 : (furthest / (CHAIN.length - 1)) * 84

  return (
    <div className="lifecycle">
      <div className="seg" role="tablist" aria-label="Resolution scenario">
        {SCENARIOS.map((s) => (
          <button key={s.id} role="tab" aria-selected={s.id === sid} onClick={() => pick(s.id)}>
            {s.label} · {s.share}
          </button>
        ))}
      </div>
      <p className="muted" style={{ margin: 0 }}>
        {sc.question}
      </p>
      <div className="card" style={{ padding: '10px 10px 18px' }}>
        <div className="chain">
          <div className="chain__rail" />
          <div className="chain__fill" style={{ width: `${fillPct}%` }} />
          {CHAIN.map((c) => (
            <div key={c.id} className={`chain__node${step.at === c.id ? ' on' : visited.has(c.id) ? ' visited' : ''}`}>
              <div className="bubble">
                <Icon name={c.icon} size={22} />
              </div>
              <div className="lbl">{c.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="step-panel" aria-live="polite">
        <div>
          <div className="kicker">
            Step {i + 1} of {sc.steps.length}
          </div>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </div>
        <div className="step-meter">
          <div>
            <span>elapsed</span>
            <b>{step.ms} ms</b>
          </div>
          <div>
            <span>bytes to device</span>
            <b>{step.bytes}</b>
          </div>
          <div>
            <span>origin fetches</span>
            <b>{step.origin}</b>
          </div>
        </div>
      </div>
      <div className="step-controls">
        <div className="step-dots">
          {sc.steps.map((_, k) => (
            <button
              key={k}
              aria-label={`Go to step ${k + 1}`}
              aria-current={k === i ? 'step' : undefined}
              onClick={() => {
                setI(k)
                setAuto(false)
              }}
            />
          ))}
        </div>
        <div className="btn-row">
          <button className="btn btn--ghost btn--sm" onClick={() => { setI((v) => Math.max(0, v - 1)); setAuto(false) }} disabled={i === 0}>
            ← Back
          </button>
          <button className="btn btn--ink btn--sm" onClick={() => { setI((v) => (v + 1) % sc.steps.length); setAuto(false) }}>
            {i === sc.steps.length - 1 ? 'Restart' : 'Next step →'}
          </button>
          <button className="btn btn--ghost btn--sm" onClick={() => setAuto((a) => !a)} aria-pressed={auto}>
            {auto ? 'Pause' : 'Autoplay'}
          </button>
        </div>
      </div>
    </div>
  )
}
