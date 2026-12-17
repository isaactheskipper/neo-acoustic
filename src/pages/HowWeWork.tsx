import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { CtaBand } from '../components/CtaBand'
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
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'How we work' }]}
        label="Process / 05"
        title="Five stages, in order, on every project."
        lead="The sequence the company documents for acoustic work — and it applies to fit-outs, joinery and build the same way: measure first, approve the plan, build, then test again."
        aside={[
          { label: 'Stages', value: '05' },
          { label: 'Verification', value: 'Sound tested before & after' },
          { label: 'Start', value: <Link to="/brief">Project brief</Link> },
        ]}
      />

      <section className="section texture-stone">
        <div className="container">
          <ol className="steps">
            {process.map((s) => (
              <li key={s.step}>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section paper-2-band texture-stone">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-body" style={{ maxWidth: 'none' }}>
                <span className="mono-label">Assurance</span>
                <h2 style={{ margin: '14px 0 18px' }}>What keeps it on plan</h2>
                <div className="capability-group">
                  <ul className="capability-list capability-list--1">
                    {qualityAssurance.map((q) => (
                      <li key={q.title}>
                        <strong>{q.title}</strong>&nbsp;— {q.line}
                      </li>
                    ))}
                  </ul>
                </div>
                <p style={{ marginTop: 20, color: 'var(--muted)' }}>
                  Works in operational environments are phased: each zone is completed, cleaned and
                  handed back before the next opens, so the building keeps trading while the fit-out
                  happens.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card">
                <div className="card__body">
                  <div className="card__meta">
                    <span>Next step</span>
                  </div>
                  <h3>Start with a visit, not a brochure.</h3>
                  <p>
                    The brief builder takes you through project type, services, budget range and
                    timeline in a few minutes; the first reply is a site visit and a measured scope.
                  </p>
                  <div className="card__foot">
                    <Link to="/brief" className="link-arrow">
                      Discuss your project
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Stage one is a conversation."
        copy="Structure your enquiry in the brief builder, or call directly. Either way, the first deliverable is a site visit — not a sales pitch."
      />
    </>
  )
}