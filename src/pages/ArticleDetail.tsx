import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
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
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ to: '/insights', label: 'Insights' }, { label: article.title }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            {article.topic} · {article.minutes} min read
          </p>
          <h1 style={{ maxWidth: '22ch' }}>{article.title}</h1>
          <p className="lead">{article.dek}</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 780 }}>
          {article.body.map((block, i) => (
            <div key={i} style={{ marginBottom: 'var(--s-6)' }}>
              {block.heading && <h2 style={{ fontSize: '1.35rem', marginBottom: 'var(--s-3)' }}>{block.heading}</h2>}
              <p>{block.text}</p>
            </div>
          ))}
          <p className="muted">
            General practice knowledge for this concept; not advice about a specific building until it has been
            visited and measured.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>Keep reading</h2>
          </div>
          <div className="grid grid--2">
            {others.map((a) => (
              <Link key={a.slug} className="card" to={`/insights/${a.slug}`}>
                <div className="card__body">
                  <span className="card__tag">{a.topic}</span>
                  <h3>{a.title}</h3>
                  <p>{a.dek}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}