import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Reveal } from '../components/Reveal'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <>
      <Seo
        title="Projects — offices, places of worship, schools and a hotel in Kenya"
        description="Verified project references from Neo Acoustic & Interiors: AMREF HQ, CITAM Church, M-Pesa Foundation Academy and El Boran Hotel."
        path="/projects"
      />
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ label: 'Projects' }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            Portfolio
          </p>
          <h1>Four rooms, four different jobs.</h1>
          <p className="lead">
            Every project here is named on the company’s own record, with the scope exactly as published. Where the
            record is thin, the case study says so instead of filling the gap.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06} as="article">
                <Link className="card" to={`/projects/${p.slug}`} style={{ height: '100%' }}>
                  <div className="card__media">
                    <img src={p.gallery[0].src} alt={p.gallery[0].alt} loading="lazy" />
                  </div>
                  <div className="card__body">
                    <span className="card__tag">
                      {p.category} · {p.location}
                    </span>
                    <h2 style={{ fontSize: '1.4rem' }}>{p.name}</h2>
                    <p>{p.description}</p>
                    <span className="card__link">
                      Case study <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 'var(--s-6)' }}>
            All imagery on this site is illustrative: the company publishes no project photography, and none of
            these pictures is presented as a completed Neo project.
          </p>
        </div>
      </section>
    </>
  )
}