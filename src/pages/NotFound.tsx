import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found — Neo Acoustic & Interiors" description="This page does not exist." path="/404" />
      <div className="container notfound">
        <p className="eyebrow">404</p>
        <h1>This page isn’t part of the building.</h1>
        <p className="lead">
          The link may be old or mistyped. The projects, services and contact routes are all one click away.
        </p>
        <div className="btn-row">
          <Link className="btn btn--primary" to="/">
            Back to home
          </Link>
          <Link className="btn btn--secondary" to="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </>
  )
}