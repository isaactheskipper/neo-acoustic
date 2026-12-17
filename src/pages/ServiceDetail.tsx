import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { SectionHead } from '../components/SectionHead'
import { CtaBand } from '../components/CtaBand'
import { Reveal } from '../components/Reveal'
import { services, serviceBySlug } from '../data/services'
import { SERVICE_FAQS } from '../data/serviceFaqs'
import { projectBySlug } from '../data/projects'
import { process } from '../data/company'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = slug ? serviceBySlug(slug) : undefined
  if (!service) return <NotFound />
  const index = services.findIndex((s) => s.slug === service.slug)
  const project = service.relatedProject ? projectBySlug(service.relatedProject) : undefined
  const faqs = SERVICE_FAQS[service.slug] ?? []

  return (
    <div className={`service-page service-page--${service.slug}`}>
      <Seo
        title={`${service.name} — Neo Acoustic & Interiors, Nairobi`}
        description={service.short}
        path={`/services/${service.slug}`}
        image={service.image}
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.name }]}
        label={`Service / ${String(index + 1).padStart(2, '0')}`}
        title={service.name}
        lead={service.intro}
        media={{
          src: service.image,
          alt: service.imageAlt,
          caption: `Illustrative imagery — ${service.name}`,
        }}
      />

      {/* ---------- Editorial statement band ---------- */}
      <section className="container">
        <div className="service-statement">
          <p className="editorial editorial--statement statement">{service.tagline}</p>
          <div className="statement-note">
            <p>
              {service.capabilities.length} capability groups, one accountable team, and a verified
              reference project where the company publishes one.
            </p>
            {service.slug === 'joinery' && (
              <div className="material-strip" aria-label="Elements from the workshop">
                {service.capabilities[0].items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            )}
            <p style={{ marginTop: service.slug === 'joinery' ? 18 : 0 }}>
              <Link to={`/brief?service=${encodeURIComponent(service.name)}`} className="link-arrow">
                Discuss this service
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- What the line covers ---------- */}
      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-body" style={{ maxWidth: 'none' }}>
                <span className="mono-label">Scope</span>
                <h2>What the line covers</h2>
                {service.capabilities.map((group) => (
                  <div className="capability-group" key={group.group}>
                    <h3>{group.group}</h3>
                    <ul className={`capability-list${group.items.length <= 2 ? ' capability-list--1' : ''}`}>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="split-media">
                <img src={service.image} alt={service.imageAlt} loading="lazy" />
                <span className="media-tag">{service.name}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="section paper-2-band">
        <div className="container">
          <SectionHead label="Delivery" title="How it runs, like every project">
            <p>The same five stages apply to this line — consultation to completion test.</p>
          </SectionHead>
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

      {/* ---------- Related project ---------- */}
      {project && (
        <section className="section">
          <div className="container">
            <div className={`split${index % 2 === 1 ? ' split--media-first' : ''}`}>
              <Reveal>
                <div className="split-media">
                  <img src={project.gallery[0].src} alt={project.gallery[0].alt} loading="lazy" />
                  <span className="media-tag">Illustrative imagery</span>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="split-body">
                  <span className="mono-label">Verified reference</span>
                  <h2>
                    {project.name}, {project.location}
                  </h2>
                  <p>{project.description}</p>
                  <p>
                    <Link to={`/projects/${project.slug}`} className="link-arrow">
                      Read the case study
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* ---------- FAQs ---------- */}
      {faqs.length > 0 && (
        <section className="section paper-2-band">
          <div className="container container-narrow">
            <SectionHead label="Questions" title="Asked before the site visit" />
            <div className="acc-list">
              {faqs.map((faq) => (
                <details className="acc" key={faq.q}>
                  <summary>
                    {faq.q}
                    <Plus size={18} aria-hidden="true" />
                  </summary>
                  <div className="acc-body">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        label={`Start / ${service.name}`}
        title={<>Bring us the room, the space or the drawing.</>}
        copy="The brief builder takes a few guided steps; the site visit and sound test fix the rest. You approve a costed plan before anything is bought or built."
        primaryLabel="Discuss this service"
        primaryTo={`/brief?service=${encodeURIComponent(service.name)}`}
      />
    </div>
  )
}