import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone } from 'lucide-react'
import { company } from '../data/company'

/* Dark CTA band transferred from the Kens Metal reference: oversized heading,
   side copy and two actions (primary route + phone). The editorial wave sets
   the heading in Cormorant Garamond on an espresso ground (see editorial.css). */
type CtaBandProps = {
  label?: string
  title?: ReactNode
  copy?: string
  primaryLabel?: string
  primaryTo?: string
}

export function CtaBand({
  label = 'Next step',
  title = 'Begin with a site visit and a measured brief.',
  copy = 'Tell us the space and the problem. We visit, test, and send a costed plan you approve before anything is bought or built.',
  primaryLabel = 'Discuss your project',
  primaryTo = '/brief',
}: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <span className="mono-label">{label}</span>
          <h2 style={{ marginTop: 18 }}>{title}</h2>
        </div>
        <div className="cta-side">
          <p>{copy}</p>
          <div className="cta-actions">
            <Link to={primaryTo} className="btn btn-signal">
              {primaryLabel}
              <span className="btn-icon">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </Link>
            <a href={company.phoneHref} className="btn btn-ghost-light">
              <span className="btn-icon">
                <Phone size={15} aria-hidden="true" />
              </span>
              {company.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}