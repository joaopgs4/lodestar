// Real, documented events (2024–2026) that the 2035 story extrapolates from.
// Everything else on the site is design fiction.

export type Source = { id: string; date: string; title: string; detail: string; url: string; publisher: string }

export const SOURCES: Source[] = [
  {
    id: 'llmstxt',
    date: 'Sep 2024',
    title: '/llms.txt is proposed',
    detail: 'A file at a site’s root to help language models use it: the first sign that websites would need a machine-facing front door.',
    url: 'https://www.answer.ai/posts/2024-09-03-llmstxt',
    publisher: 'Answer.AI',
  },
  {
    id: 'brazil-ai-bill',
    date: 'Dec 2024',
    title: 'Brazil’s Senate passes PL 2338/2023',
    detail: 'The AI bill ties the use of copyrighted content for AI to remuneration of rights holders, negotiated directly or collectively. It was still pending in the Chamber in 2026.',
    url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/157233',
    publisher: 'Senado Federal',
  },
  {
    id: 'wikimedia',
    date: 'Apr 2025',
    title: 'Wikimedia: bots drive the most expensive traffic',
    detail: 'Bandwidth for multimedia downloads grew about 50% since January 2024. Bots generated about 65% of the most resource-intensive traffic while accounting for about 35% of pageviews.',
    url: 'https://www.theregister.com/2025/04/03/wikimedia_foundation_bemoans_bot_bandwidth/',
    publisher: 'The Register',
  },
  {
    id: 'cloudflare-block',
    date: 'Jul 2025',
    title: 'Cloudflare blocks AI crawlers by default',
    detail: 'Cloudflare also launched “Pay Per Crawl” in private beta, letting publishers charge AI companies per page crawled.',
    url: 'https://www.niemanlab.org/2025/07/cloudflare-will-block-ai-scraping-by-default-and-launches-new-pay-per-crawl-marketplace/',
    publisher: 'Nieman Lab',
  },
  {
    id: 'crawl-to-click',
    date: 'Aug 2025',
    title: 'The crawl-to-click gap',
    detail: 'Cloudflare measured AI platforms crawling from hundreds to tens of thousands of pages for every visitor they referred back.',
    url: 'https://blog.cloudflare.com/crawlers-click-ai-bots-training/',
    publisher: 'Cloudflare',
  },
  {
    id: 'bing-api',
    date: 'Aug 2025',
    title: 'Bing Search APIs retired',
    detail: 'Microsoft shut down its public web-search APIs on 11 Aug 2025, a reminder that the web’s machine access layer was fragile and centralized.',
    url: 'https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement',
    publisher: 'Microsoft Learn',
  },
  {
    id: 'epoch',
    date: '2025',
    title: 'The price of a fixed level of AI performance collapses',
    detail: 'Epoch AI estimated that the cost of reaching a given level of LLM performance has fallen roughly 13× per year since 2023.',
    url: 'https://epoch.ai/publications/the-plunging-price-of-thought',
    publisher: 'Epoch AI',
  },
  {
    id: 'ohttp',
    date: '2022–2024',
    title: 'Oblivious DNS & Oblivious HTTP standardized',
    detail: 'RFC 9230 (ODoH) and RFC 9458 (OHTTP) split who is asking from what is asked across two independent parties. Lodestar’s relays build on them.',
    url: 'https://www.rfc-editor.org/rfc/rfc9458',
    publisher: 'IETF',
  },
]

export const sourceById = (id: string) => SOURCES.find((s) => s.id === id)
