import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { CtaBand } from '../components/CtaBand'
import { services } from '../data/services'

export default function ServicesOverview() {
  return (
    <>
      <Seo
        title="Services — interior fit-outs, acoustics, joinery and construction in Nairobi"
        description="Four principal service lines from one Nairobi team: interior design and fit-outs, acoustic solutions, custom joinery and construction & renovations."
        path="/services"
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        label="Capability / 04"
        title="Four lines that cover a project end to end."
        lead="A fit-out needs interiors, sound control, joinery and build hands that coordinate. Here they sit in one company, so the detail on the drawing is the detail on site."
        aside={[
          { label: 'Lines', value: '04' },
          { label: 'Joinery', value: 'In-house workshop' },
          { label: 'Acoustics', value: 'Tested before & after' },
        ]}
      />

      <section className="section texture-stone">
        <div className="container">
          <div className="service-rows">
            {services.map((service, index) => (
              <div key={service.slug} className="service-row service-row--media">
                <Link
                  to={`/services/${service.slug}`}
                  className="service-row-mobile-link"
                  aria-label={`View ${service.name}`}
                />
                <span className="service-row-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div className="service-row-media">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" />
                </div>
                <div>
                  <h3>
                    <Link to={`/services/${service.slug}`} className="service-row-title">
                      {service.name}
                    </Link>
                  </h3>
                  <p>{service.short}</p>
                  <span className="service-row-material">{service.material}</span>
                </div>
                <div className="service-caps">
                  {service.capabilities.flatMap((group) => group.items).slice(0, 3).map((cap) => (
                    <span key={cap}>{cap}</span>
                  ))}
                </div>
                <span className="service-row-arrow">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
            ))}
          </div>
          <p className="mono" style={{ marginTop: 'var(--spacing-6)', color: 'var(--muted-2)' }}>
            Flooring and epoxy works — carpet and carpet tile, epoxy, vinyl, solid and engineered
            wood — run inside the construction line as a dedicated capability.
          </p>
        </div>
      </section>

      {/* ---------- Full detail, alternating ---------- */}
      {services.map((service, index) => (
        <section key={service.slug} className={`section${index % 2 === 0 ? ' paper-2-band' : ''}`}>
          <div className="container">
            <div className={`split${index % 2 === 1 ? ' split--media-first' : ''}`}>
              <div className="split-media">
                <img src={service.image} alt={service.imageAlt} loading="lazy" />
                <span className="media-tag">{String(index + 1).padStart(2, '0')} / {service.name}</span>
              </div>
              <div className="split-body">
                <span className="mono-label">Service / {String(index + 1).padStart(2, '0')}</span>
                <h2>{service.name}</h2>
                <p>{service.intro}</p>
                <div className="service-caps" style={{ margin: '18px 0 22px' }}>
                  {service.capabilities.map((group) => (
                    <span key={group.group}>{group.group}</span>
                  ))}
                </div>
                <Link to={`/services/${service.slug}`} className="link-arrow">
                  Full capability list
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        title="Not sure which line your project needs?"
        copy="Describe the space and the problem in the brief builder — or call. The five-stage process starts with listening, and the plan is costed before anything is bought."
      />
    </>
  )
}