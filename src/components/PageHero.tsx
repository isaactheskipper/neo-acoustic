import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/* Inner-page hero pattern from the reference: breadcrumbs, mono label,
   title + lead, and an optional spec-row aside. The editorial wave adds an
   image-led variant: when `media` is provided the hero becomes a composed
   photograph + statement pairing instead of the spec-row aside. */
type PageHeroProps = {
  breadcrumbs: { label: string; to?: string }[]
  label?: string
  title: ReactNode
  lead?: ReactNode
  aside?: { label: string; value: ReactNode }[]
  media?: { src: string; alt: string; caption?: string }
  children?: ReactNode
}

export function PageHero({ breadcrumbs, label, title, lead, aside, media, children }: PageHeroProps) {
  return (
    <section className={`page-hero${media ? ' page-hero--media texture-stone' : ''}`}>
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} style={{ display: 'contents' }}>
              {index > 0 && <ChevronRight size={12} aria-hidden="true" />}
              {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
            </span>
          ))}
        </nav>

        <div className="page-hero-grid">
          <div>
            {label && <span className="mono-label">{label}</span>}
            <h1 style={label ? { marginTop: 16 } : undefined}>{title}</h1>
            {lead && <p className="lead">{lead}</p>}
          </div>

          {media ? (
            <figure className="page-hero-media" style={{ margin: 0 }}>
              <img src={media.src} alt={media.alt} />
              {media.caption && <figcaption className="media-caption">{media.caption}</figcaption>}
            </figure>
          ) : aside && aside.length > 0 ? (
            <div className="page-hero-aside">
              {aside.map((row) => (
                <div className="aside-row" key={row.label}>
                  <span>{row.label}</span>
                  <span>{row.value}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {children}
      </div>
    </section>
  )
}