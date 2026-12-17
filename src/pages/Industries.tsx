import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Reveal } from '../components/Reveal'
import { industries } from '../data/industries'
import { projectBySlug } from '../data/projects'

export default function Industries() {
  return (
    <>
      <Seo
        title="Industries served — offices, worship, schools, hospitality and homes in Kenya"
        description="The sectors Neo Acoustic & Interiors works in, each backed by a project the company publishes."
        path="/industries"
      />
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ label: 'Industries' }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            Industries served
          </p>
          <h1>Different rooms, different jobs to do.</h1>
          <p className="lead">
            A head office, a sanctuary, a classroom and a hotel room fail acoustically in different ways. The
            sectors below are the ones the company’s own record shows work in.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--2">
            {industries.map((ind, i) => {
              const project = ind.project ? projectBySlug(ind.project) : undefined
              return (
                <Reveal key={ind.key} delay={i * 0.05} as="article">
                  <div className="card" style={{ height: '100%' }}>
                    <div className="card__body">
                      <span className="card__tag">Sector</span>
                      <h2 style={{ fontSize: '1.35rem' }}>{ind.name}</h2>
                      <p>{ind.line}</p>
                      {project ? (
                        <>
                          <p className="muted">{ind.projectNote}</p>
                          <Link className="card__link" to={`/projects/${project.slug}`}>
                            See the reference <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        </>
                      ) : (
                        <p className="muted">{ind.projectNote}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}