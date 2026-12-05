// Scripted resolutions for the interactive demo. Every amount is derived from
// the network rate (RPR) in facts.ts so receipts agree with the business model.
import { FACTS } from './facts'

export type Hop = { ms: number; where: string; what: string }
export type DemoQuery = {
  id: string
  locale: string
  question: string
  translation?: string
  context: string
  layer: 'device' | 'edge' | 'cold' | 'nx'
  layerLabel: string
  hops: Hop[]
  answer: string
  answerEn?: string
  sources: { name: string; weight: number }[]
  packet: object
  billing: { billedTo: string; price: number | null; edgeHost?: string; extra?: string[] }
  volume: string
  without: string
}

const RPR = FACTS.rprPer1k / 1000

export const DEMO_QUERIES: DemoQuery[] = [
  {
    id: 'carnaval',
    locale: 'pt-BR',
    question: 'Quem ganhou o Carnaval do Rio este ano?',
    translation: 'Who won Rio’s Carnival this year?',
    context: 'Ash Wednesday 2035, 17:42 · phone in Rio de Janeiro · 4B model trained Oct 2034',
    layer: 'edge',
    layerLabel: 'Edge hit',
    hops: [
      { ms: 0, where: 'device', what: 'intent event.result · local miss (result is 4 min old)' },
      { ms: 3, where: 'relay', what: 'encrypted to resolver key · <em>relay sees who, not what</em>' },
      { ms: 9, where: 'edge GIG-04', what: 'HIT · pushed by the official results feed 3m51s ago' },
      { ms: 14, where: 'device', what: 'signature chain verified · answer rendered with credits' },
    ],
    answer: 'A Acadêmicos da Estrela do Norte é a campeã do Carnaval 2035, com 269,9 pontos, um décimo à frente da vice.',
    answerEn: 'Acadêmicos da Estrela do Norte won Carnival 2035 with 269.9 points, a tenth ahead of the runner-up.',
    sources: [
      { name: 'Official league results feed', weight: 0.7 },
      { name: 'Portal Folia', weight: 0.2 },
      { name: 'Rádio Maré', weight: 0.1 },
    ],
    packet: {
      krp: '3.1',
      type: 'FACT',
      status: 'NOERROR',
      intent: 'event.result',
      entity: 'carnaval-rio-2035/grupo-especial',
      locale: 'pt-BR',
      claims: [
        { text: 'Champion: Acadêmicos da Estrela do Norte, 269.9 pts', confidence: 0.99 },
        { text: 'Margin over runner-up: 0.1 pts', confidence: 0.99 },
      ],
      ttl: '30d (settled result)',
      sources: [
        { id: 'liga.results', authority: 0.99, weight: 0.7 },
        { id: 'portalfolia', authority: 0.86, weight: 0.2 },
        { id: 'radiomare', authority: 0.81, weight: 0.1 },
      ],
      served_by: 'edge/GIG-04',
      tokens: 188,
      sig: 'ed25519:9f2c…a41b',
    },
    billing: { billedTo: 'Ipê Mobile · Lodestar Inside (flat per device)', price: RPR, edgeHost: 'Maré Telecom · GIG-04' },
    volume: '1.9M people in Rio asked this in the last 10 minutes: one push from the source, zero crawls.',
    without: '~7 page fetches · 2.9 MB · 3.8 s per person, and 1.9M bots hitting the league’s site at once',
  },
  {
    id: 'starfall',
    locale: 'en',
    question: 'Is Starfall Odyssey II worth buying? It launched today.',
    context: 'Launch day, 10:03 · laptop in Mexico City · 7B model trained Mar 2034',
    layer: 'cold',
    layerLabel: 'Cold compile',
    hops: [
      { ms: 0, where: 'device', what: 'intent review.consensus · local miss' },
      { ms: 4, where: 'relay', what: 'encrypted · forwarded' },
      { ms: 11, where: 'edge MEX-11', what: 'MISS · forwarded to regional resolver' },
      { ms: 24, where: 'resolver QRO', what: 'alias → game/starfall-odyssey-2 · plan: critics + players + price' },
      { ms: 61, where: 'registry', what: '7 authoritative sources for games.reviews (en · es · pt)' },
      { ms: 540, where: 'forge', what: '5 pushed via KRP feeds, 2 fetched politely · 1 disagreement kept' },
      { ms: 598, where: 'edge MEX-11', what: 'packet cached · TTL 6h' },
      { ms: 612, where: 'device', what: 'verified · rendered with 7 credits' },
    ],
    answer:
      'Mostly yes. Critics average 87/100 across 41 reviews, praising the co-op campaign and the art direction. Reviewers disagree about performance on 2033-era handhelds, so check your device first. It costs US$ 59 (R$ 249).',
    sources: [
      { name: 'Pixel Tribune', weight: 0.24 },
      { name: 'Jogatina BR', weight: 0.2 },
      { name: 'Arcade Abierto', weight: 0.18 },
      { name: '+4 more', weight: 0.38 },
    ],
    packet: {
      krp: '3.1',
      type: 'DIGEST',
      status: 'NOERROR',
      intent: 'review.consensus',
      entity: 'game/starfall-odyssey-2',
      locale: 'en',
      claims: [
        { text: 'Critic average 87/100 (n=41)', confidence: 0.97 },
        { text: 'Praised: co-op campaign, art direction', confidence: 0.93 },
        { text: 'Performance on 2033 handhelds', status: 'CONTESTED', views: 2 },
        { text: 'Price: US$ 59 / R$ 249', confidence: 0.99 },
      ],
      ttl: '6h',
      sources: '7 (weights sum to 1.0)',
      served_by: 'compile → edge/MEX-11',
      tokens: 342,
      sig: 'ed25519:41d0…7c9e',
    },
    billing: {
      billedTo: 'Colibrí Agents · Platform API, standard class ($0.08 per 1,000)',
      price: 0.08 / 1000,
      edgeHost: 'Nopal Telecom · MEX-11',
      extra: ['Compile cost: ≈ $0.0004, absorbed by Lodestar once and shared by everyone who asks next'],
    },
    volume: 'You were the first to ask. The next 2.3M people who ask today will be edge hits.',
    without: '~9 page fetches · 3.6 MB · 6.2 s · 2 retries, repeated by every model that asks',
  },
  {
    id: 'metro',
    locale: 'es-MX',
    question: '¿Hay paro en el Metro de la Ciudad de México hoy?',
    translation: 'Is there a Metro stoppage in Mexico City today?',
    context: 'Tuesday 07:58 · phone in Mexico City · 3B model trained Jun 2034',
    layer: 'edge',
    layerLabel: 'Live · edge hit',
    hops: [
      { ms: 0, where: 'device', what: 'intent transit.status · live class, never cached > 60 s on device' },
      { ms: 3, where: 'relay', what: 'encrypted · forwarded' },
      { ms: 7, where: 'edge MEX-11', what: 'HIT · live packet refreshed 41 s ago by the operator’s push feed' },
      { ms: 9, where: 'device', what: 'verified · rendered' },
    ],
    answer:
      'No hay paro. La Línea 3 opera con retrasos de unos 12 minutos por una falla de señalización cerca de Hidalgo; las demás líneas funcionan con normalidad.',
    answerEn: 'No stoppage. Line 3 is running about 12 minutes late because of a signal fault near Hidalgo; the other lines are running normally.',
    sources: [
      { name: 'City transit authority · official feed', weight: 0.85 },
      { name: 'Radio Capital Tráfico', weight: 0.15 },
    ],
    packet: {
      krp: '3.1',
      type: 'LIVE',
      status: 'NOERROR',
      intent: 'transit.status',
      entity: 'transit/cdmx-metro',
      locale: 'es-MX',
      claims: [
        { text: 'No strike or stoppage reported', confidence: 0.98 },
        { text: 'Line 3: ~12 min delays, signal fault near Hidalgo', confidence: 0.95 },
      ],
      ttl: '60s (push-invalidated)',
      served_by: 'edge/MEX-11',
      tokens: 121,
      sig: 'ed25519:c7a3…02fd',
    },
    billing: { billedTo: 'Quetzal Devices · Lodestar Inside (flat per device)', price: RPR, edgeHost: 'Nopal Telecom · MEX-11' },
    volume: '312K riders asked in the last hour. The operator pushed 61 updates. Zero crawls.',
    without: '~5 page fetches · 1.8 MB · 2.9 s, often landing on stale social posts',
  },
  {
    id: 'irpf',
    locale: 'pt-BR',
    question: 'Qual o prazo para declarar o imposto de renda 2035?',
    translation: 'What’s the deadline to file 2035 income tax?',
    context: 'Sunday 21:10 · phone in Belo Horizonte, offline · 4B model trained Oct 2034',
    layer: 'device',
    layerLabel: 'On device',
    hops: [
      { ms: 0, where: 'device', what: 'intent deadline · program irpf-2035' },
      { ms: 1, where: 'device', what: 'HIT in Cutoff Patch 2035-W11 · TTL 30d · <em>no network needed</em>' },
      { ms: 2, where: 'device', what: 'rendered offline · +1 to encrypted aggregate counter' },
    ],
    answer: 'O prazo de entrega da declaração vai até 29 de maio de 2035.',
    answerEn: 'The filing deadline is May 29, 2035.',
    sources: [
      { name: 'Federal revenue service · official notice', weight: 0.9 },
      { name: 'Contábil Hoje', weight: 0.1 },
    ],
    packet: {
      krp: '3.1',
      type: 'FACT',
      status: 'NOERROR',
      intent: 'deadline',
      entity: 'gov/br/irpf-2035',
      locale: 'pt-BR',
      claims: [{ text: 'Filing deadline: 2035-05-29', confidence: 0.99 }],
      ttl: '30d',
      served_by: 'device/patch-2035-W11',
      tokens: 64,
      sig: 'ed25519:5be1…9a02',
    },
    billing: {
      billedTo: 'Ipê Mobile · Lodestar Inside (flat per device)',
      price: RPR,
      edgeHost: 'Maré Telecom (delivered this week’s patch)',
      extra: ['Bytes on the network for this answer: 0'],
    },
    volume: 'Shipped in this week’s patch to 41M devices in Brazil because it is a top-50 question.',
    without: '~6 page fetches · 2.2 MB, and impossible offline',
  },
  {
    id: 'nx',
    locale: 'en',
    question: 'What was the final score of Brazil vs Argentina tonight?',
    context: '18:30 BRT · TV in São Paulo · kickoff is at 21:45',
    layer: 'nx',
    layerLabel: 'NXKNOWLEDGE',
    hops: [
      { ms: 0, where: 'device', what: 'intent event.result · local miss' },
      { ms: 3, where: 'relay', what: 'encrypted · forwarded' },
      { ms: 8, where: 'edge GRU-07', what: 'HIT · authoritative negative answer: event has not happened' },
      { ms: 10, where: 'device', what: 'the model says so instead of inventing a score' },
    ],
    answer: 'That match hasn’t been played yet. Kickoff is at 21:45 BRT. Want a live update when it starts?',
    sources: [{ name: 'Official competition schedule', weight: 1 }],
    packet: {
      krp: '3.1',
      type: 'FACT',
      status: 'NXKNOWLEDGE',
      intent: 'event.result',
      entity: 'match/bra-arg-2035-06-12',
      reason: 'event_not_started',
      next_check: '21:45-03:00',
      subscribe: 'live://match/bra-arg-2035-06-12',
      ttl: 'until kickoff',
      served_by: 'edge/GRU-07',
      tokens: 52,
      sig: 'ed25519:e01a…6b3c',
    },
    billing: { billedTo: 'Sabiá TV · Lodestar Inside', price: null, extra: ['Negative answers are free: we never charge for “nobody knows yet”.'] },
    volume: 'NXKNOWLEDGE is the most important answer we give: it is what keeps small models honest.',
    without: '~6 page fetches to find nothing, or a confidently invented score',
  },
]
