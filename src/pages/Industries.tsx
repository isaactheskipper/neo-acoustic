import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { CtaBand } from '../components/CtaBand'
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
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
        label="Sectors / 05"
        title="Different rooms, different jobs to do."
        lead="A head office, a sanctuary, a classroom and a hotel room fail acoustically in different ways. The sectors below are the ones the company’s own record shows work in."
        aside={[
          { label: 'Sectors', value: '05' },
          { label: 'Backed by', value: 'Published projects' },
        ]}
      />

      <section className="section texture-stone">
        <div className="container">
          <div className="service-rows">
            {industries.map((ind, i) => {
              const project = ind.project ? projectBySlug(ind.project) : undefined
              return (
                <div key={ind.key} className="service-row">
                  {project && (
                    <Link
                      to={`/projects/${project.slug}`}
                      className="service-row-mobile-link"
                      aria-label={`See the ${ind.name} reference project`}
                    />
                  )}
                  <span className="service-row-index">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{ind.name}</h3>
                    <p>{ind.line}</p>
                  </div>
                  <div className="service-caps">
                    <span>{ind.projectNote}</span>
                  </div>
                  <span className="service-row-arrow">
                    {project ? <ArrowUpRight size={18} aria-hidden="true" /> : null}
                  </span>
                </div>
              )
            })}
          </div>

          <Reveal>
            <p style={{ marginTop: 'var(--spacing-8)' }}>
              <Link to="/projects" className="link-arrow">
                See the reference projects
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Your sector’s room has its own physics."
        copy="Describe the space and the problem — the site visit and sound test decide the treatment, not a template."
      />
    </>
  )
}