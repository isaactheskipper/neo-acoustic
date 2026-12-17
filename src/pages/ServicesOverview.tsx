import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Reveal } from '../components/Reveal'
import { services } from '../data/services'

export default function ServicesOverview() {
  return (
    <>
      <Seo
        title="Services — interior fit-outs, acoustics, joinery and construction in Nairobi"
        description="Four principal service lines from one Nairobi team: interior design and fit-outs, acoustic solutions, custom joinery and construction & renovations."
        path="/services"
      />
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ label: 'Services' }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            Services
          </p>
          <h1>Four lines that cover a project end to end.</h1>
          <p className="lead">
            A fit-out needs interiors, sound control, joinery and build hands that coordinate. Here they sit in one
            company, so the detail on the drawing is the detail on site.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--2">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06} as="article">
                <Link className="card" to={`/services/${s.slug}`} style={{ height: '100%' }}>
                  <div className="card__media">
                    <img src={s.image} alt={s.imageAlt} loading="lazy" />
                  </div>
                  <div className="card__body">
                    <span className="card__tag">Service</span>
                    <h2 style={{ fontSize: '1.4rem' }}>{s.name}</h2>
                    <p>{s.intro}</p>
                    <ul className="check-list" style={{ marginTop: 'var(--s-2)' }}>
                      {s.capabilities.flatMap((c) => c.items).slice(0, 4).map((item) => (
                        <li key={item}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="card__link">
                      Full capability list <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 'var(--s-6)' }}>
            Flooring and epoxy works — carpet and carpet tile, epoxy, vinyl, solid and engineered wood — run inside
            the construction line as a dedicated capability.
          </p>
        </div>
      </section>
    </>
  )
}