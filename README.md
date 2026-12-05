# Lodestar: the knowledge resolution network for local AI

A company imagined for **2035**, built for the Norte Compass case ("Invent a company for 2035. Show us how it would work.").

> **Small models. Smart web.** Lodestar is the DNS of knowledge. The AI on every phone, laptop, car and TV resolves what it doesn't know through a shared, signed, licensed cache, so it never has to crawl the internet itself. One fetch serves millions, publishers get paid, and the web stops drowning in bot traffic.

- **Live site**: [joaopgs4.github.io/lodestar](https://joaopgs4.github.io/lodestar/)
- **Website**: React + Vite static site (this repo), deployed to GitHub Pages.
- **Architecture**: [`ARCHITECTURE.md`](ARCHITECTURE.md) holds the logical topology, resolution sequence, packet lifecycle, Cutoff Patch pipeline, money flow, billing/settlement and build-vs-buy diagrams, all in Mermaid.

## Pages

| Route | What it answers |
| --- | --- |
| `/` | The pitch, the 2026 evidence (real, sourced), the network, our pledges |
| `/how-it-works` | DNS vs. KRP, an interactive logical topology, a step-by-step resolution lifecycle, TTL classes |
| `/who-pays` | Business model: who pays and who gets paid, pricing, billing mechanics, build vs. buy, unit-economics calculator, market size |
| `/publishers` | Supply side: authority, royalties, controls |
| `/trust` | Privacy (oblivious relays), provenance (signed packets), anti-poisoning, neutrality |
| `/developers` | KRP quickstart, packet anatomy, record types and status codes |
| `/about` | Thesis, founding story 2024 → 2035 (real events marked and linked), network map, sources |
| `/demo` | Live resolver demo: hops, the signed packet, and the receipt showing who got paid |

All 2035 numbers live in one file, [`src/data/facts.ts`](src/data/facts.ts), so every page stays consistent. Real 2024–2026 sources are in [`src/data/sources.ts`](src/data/sources.ts).

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # serve dist/ locally
```

## Deploy to GitHub Pages

The site uses `HashRouter` and `base: './'`, so it works on any Pages URL without server rewrites.

1. Push this repo to GitHub (branch `main`).
2. In the repo, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Each push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds and publishes `dist/`. The URL appears in the workflow run, typically `https://<user>.github.io/<repo>/`.

## A note on fiction

Lodestar is design fiction. Events dated 2026 or earlier are real and linked to their sources. Companies, publishers, people and numbers set after 2026 are invented to show how the company would work.

## License

Lodestar © 2026 by [joaopgs4](https://github.com/joaopgs4) is licensed under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). See [`LICENSE`](LICENSE).

- **Allowed:** viewing and sharing this work, unmodified, for non-commercial purposes, with credit.
- **Needs written permission:** any commercial use, building products or services from it, or sharing adapted versions. Commercial licenses may include royalties.
- **Not granted:** patent or trademark rights.

Third-party packages and fonts keep their own licenses (React and React Router: MIT; Inter, Space Grotesk and JetBrains Mono: SIL OFL 1.1).
