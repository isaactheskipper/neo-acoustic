import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found — Neo Acoustic & Interiors" description="This page does not exist." path="/404" />
      <div className="container notfound">
        <div className="notfound-inner">
          <p className="notfound-code" aria-hidden="true">404</p>
          <div className="notfound-body">
            <span className="mono-label">Off plan</span>
            <h1 style={{ marginTop: 14 }}>This page isn’t part of the building.</h1>
            <p>
              The link may be old or mistyped. The projects, services and contact routes are all
              one click away.
            </p>
            <div className="cta-actions">
              <Link className="btn btn-signal" to="/">
                Back to home
                <span className="btn-icon">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
              <Link className="btn btn-outline" to="/contact">
                Contact us
                <span className="btn-icon">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}