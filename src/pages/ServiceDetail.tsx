import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Reveal } from '../components/Reveal'
import { serviceBySlug } from '../data/services'
import { projectBySlug } from '../data/projects'
import { process } from '../data/company'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = slug ? serviceBySlug(slug) : undefined
  if (!service) return <NotFound />
  const project = service.relatedProject ? projectBySlug(service.relatedProject) : undefined

  return (
    <>
      <Seo
        title={`${service.name} — Neo Acoustic & Interiors, Nairobi`}
        description={service.short}
        path={`/services/${service.slug}`}
        image={service.image}
      />
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ to: '/services', label: 'Services' }, { label: service.name }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            Service
          </p>
          <h1>{service.name}</h1>
          <p className="lead">{service.intro}</p>
          <div className="btn-row" style={{ marginTop: 'var(--s-5)' }}>
            <Link className="btn btn--light" to={`/brief?service=${encodeURIComponent(service.name)}`}>
              Discuss this service <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="btn btn--outline-light" to="/contact">
              Contact the team
            </Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container split">
          <Reveal>
            <div className="section-head" style={{ marginBottom: 'var(--s-5)' }}>
              <h2>What the line covers</h2>
            </div>
            {service.capabilities.map((group) => (
              <div key={group.group} style={{ marginBottom: 'var(--s-5)' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: 'var(--s-3)' }}>{group.group}</h3>
                <ul className="check-list">
                  {group.items.map((item) => (
                    <li key={item}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.08}>
            <div className="split__media">
              <img src={service.image} alt={service.imageAlt} loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>How it runs, like every project</h2>
            <p className="lead">The same five stages apply to this line — consultation to completion test.</p>
          </div>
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

      {project && (
        <section className="section">
          <div className="container split split--media-first">
            <Reveal>
              <div className="section-head" style={{ marginBottom: 'var(--s-5)' }}>
                <p className="eyebrow">Verified reference</p>
                <h2>{project.name}, {project.location}</h2>
                <p>{project.description}</p>
              </div>
              <div className="btn-row">
                <Link className="btn btn--secondary" to={`/projects/${project.slug}`}>
                  Read the case study
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="split__media">
                <img src={project.gallery[0].src} alt={project.gallery[0].alt} loading="lazy" />
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  )
}