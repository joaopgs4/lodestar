import { Link } from 'react-router-dom'
import { CodeBlock } from '../components/CodeBlock'
import { Arrow } from '../components/Icon'
import { usePageTitle } from '../components/Layout'

export default function NotFound() {
  usePageTitle('Not found')
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="eyebrow">404</div>
        <h1>
          <span className="mark">NXKNOWLEDGE</span>
        </h1>
        <p className="lead">Nobody is authoritative for this page. We’d rather say so than make one up.</p>
        <CodeBlock lang="json" wrap code={`{ "status": "NXKNOWLEDGE", "reason": "no_such_page", "suggest": "/" }`} />
        <p style={{ marginTop: 24 }}>
          <Link to="/" className="btn btn--ink">
            Back home <Arrow />
          </Link>
        </p>
      </div>
    </section>
  )
}
