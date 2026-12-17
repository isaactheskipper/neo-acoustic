import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { SectionHead } from '../components/SectionHead'
import { articleBySlug, articles } from '../data/articles'
import NotFound from './NotFound'

export default function ArticleDetail() {
  const { slug } = useParams()
  const article = slug ? articleBySlug(slug) : undefined
  if (!article) return <NotFound />
  const others = articles.filter((a) => a.slug !== article.slug)

  return (
    <>
      <Seo
        title={`${article.title} — Neo Acoustic & Interiors insights`}
        description={article.dek}
        path={`/insights/${article.slug}`}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Insights', to: '/insights' }, { label: article.title }]}
        label={`${article.topic} · ${article.minutes} min`}
        title={article.title}
        lead={article.dek}
      />

      <section className="section">
        <div className="container container-narrow">
          <div className="prose">
            {article.body.map((block, i) => (
              <div key={i} style={{ marginBottom: 'var(--spacing-8)' }}>
                {block.heading && (
                  <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: 'var(--spacing-3)' }}>{block.heading}</h2>
                )}
                <p>{block.text}</p>
              </div>
            ))}
          </div>
          <p className="mono" style={{ marginTop: 'var(--spacing-8)', color: 'var(--muted-2)' }}>
            General practice knowledge for this concept; not advice about a specific building until
            it has been visited and measured.
          </p>
        </div>
      </section>

      <section className="section paper-2-band texture-stone">
        <div className="container">
          <SectionHead label="Keep reading" title="More plain explanations" />
          <div className="card-grid card-grid--2">
            {others.map((a) => (
              <Link key={a.slug} className="card card--serif" to={`/insights/${a.slug}`}>
                <div className="card__body">
                  <div className="card__meta">
                    <span>{a.topic}</span>
                    <span>{a.minutes} min</span>
                  </div>
                  <h3>{a.title}</h3>
                  <p>{a.dek}</p>
                  <div className="card__foot">
                    <span>Read</span>
                    <ArrowUpRight size={16} aria-hidden="true" className="card__link-arrow" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}