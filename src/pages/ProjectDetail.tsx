import { Link, useParams } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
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
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ to: '/projects', label: 'Projects' }, { label: project.name }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            {project.category}
          </p>
          <h1>{project.name}</h1>
          <p className="lead">
            <MapPin size={15} aria-hidden="true" style={{ display: 'inline', marginRight: 6 }} />
            {project.location}
            {project.locationNote ? ` · ${project.locationNote}` : ''} · {project.services.join(' · ')}
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="fact-row" style={{ marginBottom: 'var(--s-7)' }}>
            <div>
              <dt>Client</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>Services delivered</dt>
              <dd>{project.services.join(', ')}</dd>
            </div>
            <div>
              <dt>Published record</dt>
              <dd>Scope and client only — no dates, areas or measurements published</dd>
            </div>
          </div>

          <div className="split">
            <Reveal>
              <div className="section-head" style={{ marginBottom: 'var(--s-5)' }}>
                <h2>The brief as published</h2>
              </div>
              <p className="lead">{project.description}</p>
              <h3 style={{ fontSize: '1rem', margin: 'var(--s-5) 0 var(--s-3)' }}>Scope delivered</h3>
              <ul className="check-list">
                {project.scope.map((s) => (
                  <li key={s}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <p className="muted" style={{ marginTop: 'var(--s-4)' }}>{project.clientNote}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="split__media">
                <img src={project.gallery[0].src} alt={project.gallery[0].alt} loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>How the work was run</h2>
            <p className="lead">
              The company’s documented five-stage process, applied to this project’s scope.
            </p>
          </div>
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
          <div className="section-head">
            <h2>Gallery</h2>
            <p className="lead">{project.note}</p>
          </div>
          <div className="gallery">
            {project.gallery.map((g) => (
              <figure key={g.src}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption>Illustrative image — not project photography</figcaption>
              </figure>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
            <Link className="btn btn--primary" to={`/brief?service=${encodeURIComponent('Acoustic Solutions')}&project=${encodeURIComponent(project.name)}`}>
              Discuss a similar project <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="btn btn--secondary" to="/projects">
              All projects
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}