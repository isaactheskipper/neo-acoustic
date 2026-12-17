import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { SectionHead } from '../components/SectionHead'
import { CtaBand } from '../components/CtaBand'
import { Reveal } from '../components/Reveal'
import { projectBySlug } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? projectBySlug(slug) : undefined
  if (!project) return <NotFound />

  return (
    <>
      <Seo
        title={`${project.name} — ${project.category} case study | Neo Acoustic & Interiors`}
        description={`${project.name}: ${project.services.join(', ')} — scope as published by the company.`}
        path={`/projects/${project.slug}`}
        image={project.gallery[0].src}
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: project.name }]}
        label={project.category}
        title={project.name}
        lead={
          <>
            <MapPin size={15} aria-hidden="true" style={{ display: 'inline', marginRight: 6, verticalAlign: -2 }} />
            {project.location}
            {project.locationNote ? ` · ${project.locationNote}` : ''}
          </>
        }
        aside={[
          { label: 'Client', value: project.client },
          { label: 'Services', value: project.services.join(', ') },
          { label: 'Published record', value: 'Scope and client only' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-body" style={{ maxWidth: 'none' }}>
                <span className="mono-label">The brief</span>
                <h2 style={{ marginBottom: 16 }}>As published</h2>
                <figure className="pull-quote" style={{ margin: '0 0 26px', paddingTop: 18, paddingBottom: 20 }}>
                  <blockquote>{project.description}</blockquote>
                  <figcaption className="sr-only">Project scope as published by the company</figcaption>
                </figure>
                <div className="capability-group">
                  <h3>Scope delivered</h3>
                  <ul className="capability-list capability-list--1">
                    {project.scope.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <p className="mono" style={{ marginTop: 'var(--spacing-4)', color: 'var(--muted-2)' }}>
                  {project.clientNote}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="split-media">
                <img src={project.gallery[0].src} alt={project.gallery[0].alt} loading="lazy" />
                <span className="media-tag">Illustrative imagery</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section paper-2-band texture-stone">
        <div className="container">
          <SectionHead label="Approach" title="How the work was run">
            <p>The company’s documented five-stage process, applied to this project’s scope.</p>
          </SectionHead>
          <ol className="steps">
            {project.approach.map((line, i) => (
              <li key={i}>
                <h3>{['Consultation', 'Site visit', 'Design & planning', 'Manufacture & installation', 'Completion'][i]}</h3>
                <p>{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead label="Gallery" title="The space, illustrated">
            <p>{project.note}</p>
          </SectionHead>
          <div className="gallery">
            {project.gallery.map((g) => (
              <figure key={g.src}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption>Illustrative image — not project photography</figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: 'var(--spacing-8)' }}>
            <Link
              to={`/brief?service=${encodeURIComponent('Acoustic Solutions')}&project=${encodeURIComponent(project.name)}`}
              className="link-arrow"
            >
              Discuss a similar project
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title={`Planning something like ${project.name}?`}
        copy="Bring the space and the problem. The brief builder structures the enquiry; the site visit, test and costed plan follow before anything is bought."
        primaryLabel="Start a project brief"
      />
    </>
  )
}