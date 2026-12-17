import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Search, X } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { CtaBand } from '../components/CtaBand'
import { projects } from '../data/projects'

const CATEGORIES = ['All', ...Array.from(new Set(projects.map((p) => p.category)))]

/* ---------- Accessible custom category dropdown ---------- */
function CategoryDropdown({
  value,
  onChange,
}: {
  value: string
  onChange: (next: string) => void
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="category-dropdown" role="none">
      <button
        type="button"
        className={`category-dropdown-trigger${open ? ' is-open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Filter projects by category"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen((o) => !o)
          }
        }}
      >
        <span className="category-dropdown-value">{value}</span>
        <span className="category-dropdown-chevron">
          <ChevronDown size={16} aria-hidden="true" />
        </span>
      </button>
      <div
        role="listbox"
        aria-label="Project categories"
        className={`category-dropdown-list${open ? ' is-open' : ''}`}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
        }}
      >
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            role="option"
            aria-selected={value === c}
            className={`category-dropdown-option${value === c ? ' is-selected' : ''}`}
            onClick={() => {
              onChange(c)
              setOpen(false)
            }}
          >
            {c}
            {value === c && <span className="category-dropdown-check">&#x2713;</span>}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      if (category !== 'All' && p.category !== category) return false
      if (!q) return true
      return [p.name, p.location, p.category, p.client, ...p.services]
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
  }, [category, query])

  return (
    <>
      <Seo
        title="Projects — offices, places of worship, schools and a hotel in Kenya"
        description="Verified project references from Neo Acoustic & Interiors: AMREF HQ, CITAM Church, M-Pesa Foundation Academy and El Boran Hotel."
        path="/projects"
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
        label="Portfolio / 04"
        title="Four rooms, four different jobs."
        lead="Every project here is named on the company’s own record, with the scope exactly as published. Where the record is thin, the case study says so instead of filling the gap."
        aside={[
          { label: 'Published projects', value: String(projects.length).padStart(2, '0') },
          { label: 'Sectors', value: 'Offices · Worship · Schools · Hospitality' },
          { label: 'Imagery', value: 'Illustrative — see each case' },
        ]}
      />

      <section className="section texture-stone">
        <div className="container">
          <div className="catalog-toolbar">
            <CategoryDropdown value={category} onChange={setCategory} />
            <div className="search-field" style={{ width: 340, minWidth: 260 }}>
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, sectors, services…"
                aria-label="Search projects"
              />
              {query && (
                <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="empty-state">
              <h3>No projects match</h3>
              <p>
                Try a different sector or search term — or clear the filters to see all four
                published projects.
              </p>
              <p style={{ marginTop: 16 }}>
                <button type="button" className="link-arrow" onClick={() => { setCategory('All'); setQuery('') }}>
                  Clear filters
                </button>
              </p>
            </div>
          ) : (
            <div className="journal-grid">
              {visible.map((p, i) => (
                <Link key={p.slug} className="card" to={`/projects/${p.slug}`}>
                  <div className="card__media">
                    <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
                    <img src={p.gallery[0].src} alt={p.gallery[0].alt} loading="lazy" />
                  </div>
                  <div className="card__body">
                    <div className="card__meta">
                      <span>{p.category}</span>
                      <span>{p.location}</span>
                    </div>
                    <h2>{p.name}</h2>
                    <p>{p.description}</p>
                    <div className="card__foot">
                      <span>{p.services.join(' · ')}</span>
                      <ArrowUpRight size={16} aria-hidden="true" className="card__link-arrow" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <p className="mono" style={{ marginTop: 'var(--spacing-8)', color: 'var(--muted-2)' }}>
            All imagery on this site is illustrative: the company publishes no project photography,
            and none of these pictures is presented as a completed Neo project.
          </p>
        </div>
      </section>

      <CtaBand
        title="Want a project like these — in your building?"
        copy="The brief builder turns a few answers into a structured enquiry; the site visit and costed plan follow. Nothing is bought or built before you approve."
        primaryLabel="Start a project brief"
      />
    </>
  )
}