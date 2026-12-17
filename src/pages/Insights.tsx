import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Reveal } from '../components/Reveal'
import { articles } from '../data/articles'

export default function Insights() {
  return (
    <>
      <Seo
        title="Insights — plain explanations of acoustics and fit-out practice"
        description="Educational articles on soundproofing versus absorption, classroom acoustics and fit-outs in buildings that keep trading."
        path="/insights"
      />
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ label: 'Insights' }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            Insights
          </p>
          <h1>Explanations before you spend.</h1>
          <p className="lead">
            Short, plain articles on the decisions clients actually face. General practice knowledge — no product
            claims, no invented figures.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.06} as="article">
                <Link className="card" to={`/insights/${a.slug}`} style={{ height: '100%' }}>
                  <div className="card__body">
                    <span className="card__tag">
                      {a.topic} · {a.minutes} min read
                    </span>
                    <h2 style={{ fontSize: '1.3rem' }}>{a.title}</h2>
                    <p>{a.dek}</p>
                    <span className="card__link">
                      Read the article <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}