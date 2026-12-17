import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Reveal } from '../components/Reveal'
import { process, qualityAssurance } from '../data/company'

export default function HowWeWork() {
  return (
    <>
      <Seo
        title="How we work — the five-stage process from consultation to completion test"
        description="Consultation, site visit with sound testing, approved design and costed plan, in-house manufacture and installation, completion test and handover."
        path="/how-we-work"
      />
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ label: 'How we work' }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            Process
          </p>
          <h1>Five stages, in order, on every project.</h1>
          <p className="lead">
            The sequence the company documents for acoustic work — and it applies to fit-outs, joinery and build
            the same way: measure first, approve the plan, build, then test again.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <ol className="steps" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
            {process.map((s) => (
              <li key={s.step}>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <Reveal>
            <div className="section-head" style={{ marginBottom: 'var(--s-5)' }}>
              <h2>What keeps it on plan</h2>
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
              Works in operational environments are phased: each zone is completed, cleaned and handed back before
              the next opens, so the building keeps trading while the fit-out happens.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card">
              <div className="card__body">
                <span className="card__tag">Next step</span>
                <h3>Start with a visit, not a brochure.</h3>
                <p>
                  The brief builder takes you through service, space, budget range and timeline in a few minutes;
                  the first reply is a site visit and a measured scope.
                </p>
                <Link className="btn btn--primary" to="/brief">
                  Discuss your project <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}