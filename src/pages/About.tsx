import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { SectionHead } from '../components/SectionHead'
import { CtaBand } from '../components/CtaBand'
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
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        label="The company"
        title="A design-build firm measured by its rooms."
        lead={`${company.name} has built from ${company.address.area}, ${company.address.city} since ${company.founded}: interior design and build, acoustics, joinery and construction, one accountable team.`}
        aside={[
          { label: 'Founded', value: company.founded },
          { label: 'Base', value: `${company.address.area}, ${company.address.city}` },
          { label: 'Profile', value: <Link to="/company">Company profile (printable)</Link> },
        ]}
      />

      <section className="section texture-stone">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-body" style={{ maxWidth: 'none' }}>
                <span className="mono-label">Vision &amp; mission</span>
                <h2 style={{ margin: '14px 0 18px' }}>Stated on the company’s own record.</h2>
                <figure className="pull-quote" style={{ margin: '0 0 24px', paddingTop: 18, paddingBottom: 22 }}>
                  <blockquote>{vision}</blockquote>
                  <footer>Vision — as published by the company</footer>
                </figure>
                <p style={{ color: 'var(--muted)', marginBottom: 14 }}>{mission}</p>
                <p style={{ color: 'var(--muted)' }}>
                  In practice that reads as cost control and critical path analysis on every project, a
                  dedicated project manager from visit to handover, and health-and-safety focus even
                  where the building keeps trading.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="split-media">
                <img src={aboutImg} alt="Workers in high-visibility vests crossing a concrete slab under reinforcement" loading="lazy" />
                <span className="media-tag">Works in live buildings</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section paper-2-band texture-stone">
        <div className="container">
          <SectionHead label="Values" title="The eight the company lists">
            <p>As stated on the company’s own record — no additions.</p>
          </SectionHead>
          <div className="chip-row">
            {values.map((v, i) => (
              <span key={v} className="chip" style={{ cursor: 'default' }}>
                <span style={{ color: 'var(--signal-deep)' }}>{String(i + 1).padStart(2, '0')}</span> {v}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section texture-stone">
        <div className="container">
          <div className="split split--media-first">
            <Reveal>
              <div className="split-body" style={{ maxWidth: 'none' }}>
                <span className="mono-label">Quality assurance</span>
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
                  The workshop side of the same discipline: joinery is cut, edged and finished in the
                  company’s own woodwork factory before it reaches site.
                </p>
                <p style={{ marginTop: 20 }}>
                  <Link to="/how-we-work" className="link-arrow">
                    How we work
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="split-media">
                <img src={workshopImg} alt="A cordless drill lying on a concrete floor beside offcuts" loading="lazy" />
                <span className="media-tag">In-house workshop</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Meet the team before you commit."
        copy="A site visit and a measured brief come before any costed plan. Call, write, or structure it in the brief builder."
        primaryLabel="Discuss your project"
      />
    </>
  )
}