import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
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
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Insights' }]}
        label="Insights"
        title="Explanations before you spend."
        lead="Short, plain articles on the decisions clients actually face. General practice knowledge — no product claims, no invented figures."
        aside={[
          { label: 'Articles', value: String(articles.length).padStart(2, '0') },
          { label: 'Nature', value: 'Practice knowledge' },
        ]}
      />

      <section className="section texture-stone">
        <div className="container">
          <div className="card-grid">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.06} as="article">
                <Link className="card card--serif" to={`/insights/${a.slug}`}>
                  <div className="card__body">
                    <div className="card__meta">
                      <span>{a.topic}</span>
                      <span>{a.minutes} min read</span>
                    </div>
                    <h2>{a.title}</h2>
                    <p>{a.dek}</p>
                    <div className="card__foot">
                      <span>Read the article</span>
                      <ArrowUpRight size={16} aria-hidden="true" className="card__link-arrow" />
                    </div>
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