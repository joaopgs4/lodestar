import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Wordmark } from './Logo'
import { Arrow, Icon } from './Icon'

export const NAV = [
  { to: '/how-it-works', label: 'How it works' },
  { to: '/who-pays', label: 'Who pays' },
  { to: '/publishers', label: 'Publishers' },
  { to: '/trust', label: 'Trust & privacy' },
  { to: '/developers', label: 'Developers' },
  { to: '/about', label: 'About us' },
]

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · Lodestar` : 'Lodestar — The knowledge resolution network for local AI'
  }, [title])
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label="Lodestar home">
          <Wordmark />
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/demo" className="btn btn--sun btn--sm header-cta">
          Try the resolver <Arrow />
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} size={18} /> Menu
        </button>
      </div>
      <div id="mobile-nav" className={`mobile-nav${open ? ' open' : ''}`}>
        <div className="container">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Home
          </NavLink>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
              {n.label}
            </NavLink>
          ))}
          <Link to="/demo" className="btn btn--sun">
            Try the resolver <Arrow />
          </Link>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <Wordmark />
            </Link>
            <p>
              The knowledge resolution network for local AI. Fetch once, serve millions, and pay the people who write the
              web.
            </p>
            <p className="tiny">
              KRP is an open protocol stewarded by the Open Resolution Foundation. Lodestar operates the largest KRP
              resolver network in Latin America.
            </p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li>
                <Link to="/how-it-works">How it works</Link>
              </li>
              <li>
                <Link to="/demo">Live resolver demo</Link>
              </li>
              <li>
                <Link to="/developers">Developers &amp; KRP</Link>
              </li>
              <li>
                <Link to="/who-pays">Pricing</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/about">About us</Link>
              </li>
              <li>
                <Link to="/who-pays">Who pays (business model)</Link>
              </li>
              <li>
                <Link to="/publishers">For publishers</Link>
              </li>
              <li>
                <Link to="/trust">Trust &amp; privacy</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Offices</h4>
            <ul>
              <li>São Paulo · HQ</li>
              <li>Belo Horizonte · Engineering</li>
              <li>Mexico City · Bogotá</li>
              <li>Buenos Aires · Santiago</li>
              <li>Lisbon · opening 2035</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2035 Lodestar Redes de Conhecimento S.A. · São Paulo, Brasil</span>
          <span className="fiction-note">
            Design fiction: a company imagined in December 2026 for the Norte Compass case. Events dated 2026 or earlier
            are real and sourced on the <Link to="/about">About page</Link>; everything after that is speculative.
          </span>
        </div>
        <p className="footer-license">
          Concept, text, diagrams, design and code © 2026 joaopgs4, licensed under{' '}
          <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="license noreferrer">
            CC BY-NC-ND 4.0
          </a>
          : share it with credit; commercial use or adaptations need written permission.{' '}
          <a href="https://github.com/joaopgs4/lodestar" target="_blank" rel="noreferrer">
            Source on GitHub ↗
          </a>
        </p>
      </div>
    </footer>
  )
}

export function CtaBand({ title, children }: { title?: ReactNode; children?: ReactNode }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2>{title ?? <>Point your model north.</>}</h2>
          <p className="lead" style={{ color: 'var(--ink)' }}>
            {children ??
              'One line of configuration turns any local model into one that knows what happened this morning, without crawling a single page.'}
          </p>
        </div>
        <div className="stack">
          <pre className="code" aria-label="Configuration example">
            <code>
              <span className="tok-c"># model-runtime.toml</span>
              {'\n'}
              <span className="tok-k">[knowledge]</span>
              {'\n'}
              <span className="tok-p">resolver</span> = <span className="tok-s">"krp://north.lodestar.net"</span>
              {'\n'}
              <span className="tok-p">patch_channel</span> = <span className="tok-s">"weekly"</span>
            </code>
          </pre>
          <div className="btn-row">
            <Link to="/developers" className="btn btn--ink">
              Read the docs <Arrow />
            </Link>
            <Link to="/who-pays" className="btn btn--ghost" style={{ background: '#fff' }}>
              See pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead: ReactNode; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </section>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
