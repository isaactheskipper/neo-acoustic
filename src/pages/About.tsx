import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Reveal } from '../components/Reveal'
import { company, mission, qualityAssurance, values, vision } from '../data/company'
import aboutImg from '../assets/images/construction-workers.jpg'
import workshopImg from '../assets/images/carpenter-tools.jpg'

export default function About() {
  return (
    <>
      <Seo
        title="About — Neo Acoustic & Interiors Ltd, Nairobi design-build since 2009"
        description="Vision, mission and working values of the Nairobi design-build firm behind acoustics, interior fit-outs and joinery projects."
        path="/about"
      />
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ label: 'About' }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            The company
          </p>
          <h1>A design-build firm measured by its rooms.</h1>
          <p className="lead">
            {company.name} has built from {company.address.area}, {company.address.city} since {company.founded}:
            interior design and build, acoustics, joinery and construction, one accountable team.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container split">
          <Reveal>
            <div className="section-head" style={{ marginBottom: 'var(--s-5)' }}>
              <h2>Vision &amp; mission</h2>
            </div>
            <p className="lead">{vision}</p>
            <p>{mission}</p>
            <p>
              In practice that reads as cost control and critical path analysis on every project, a dedicated
              project manager from visit to handover, and health-and-safety focus even where the building keeps
              trading.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="split__media">
              <img src={aboutImg} alt="Workers in high-visibility vests crossing a concrete slab under reinforcement" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>Values we work to</h2>
            <p className="lead">As stated on the company’s own record — the eight it lists.</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-3)' }}>
            {values.map((v) => (
              <span key={v} className="chip" style={{ fontSize: '0.95rem', padding: '10px 18px' }}>
                {v}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--media-first">
          <Reveal>
            <div className="section-head" style={{ marginBottom: 'var(--s-5)' }}>
              <h2>Quality assurance</h2>
            </div>
            <ul className="check-list">
              {qualityAssurance.map((q) => (
                <li key={q.title}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    <strong>{q.title}.</strong> {q.line}
                  </span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 'var(--s-5)' }}>
              The workshop side of the same discipline: joinery is cut, edged and finished in the company’s own
              woodwork factory before it reaches site.
            </p>
            <div className="btn-row">
              <Link className="btn btn--secondary" to="/company">
                Company profile (printable)
              </Link>
              <Link className="btn btn--ghost" to="/how-we-work">
                How we work
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="split__media">
              <img src={workshopImg} alt="A cordless drill lying on a concrete floor beside offcuts" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}