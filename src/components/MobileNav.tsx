import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Phone, X } from 'lucide-react'
import { services } from '../data/services'
import { company } from '../data/company'
import { ThemeToggle } from './ThemeToggle'

/* Full-screen accordion drawer transferred from the Kens Metal reference:
   focus trap, Escape to close, reset on close, direct links and contact foot. */

const DIRECT = [
  { to: '/projects', label: 'Projects' },
  { to: '/industries', label: 'Industries' },
  { to: '/how-we-work', label: 'How we work' },
  { to: '/about', label: 'About' },
  { to: '/insights', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
]

type MobileNavProps = {
  open: boolean
  onClose: () => void
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const [section, setSection] = useState<'services' | null>(null)
  const { pathname } = useLocation()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const handleClose = useCallback(() => {
    setSection(null)
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Wait for the visibility transition before moving focus into the drawer.
    const focusId = window.setTimeout(() => closeRef.current?.focus(), 0)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose()
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null)
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const onPointer = (event: PointerEvent) => {
      const target = event.target as HTMLElement
      if (panelRef.current?.contains(target)) return
      // The toggle is handled by the header; closing here would fight its click.
      if (target.closest('.menu-toggle')) return
      handleClose()
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      window.clearTimeout(focusId)
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open, handleClose])

  useEffect(() => {
    if (open) return
    // Reset the accordion after the menu closes so reopening always starts collapsed.
    const id = window.setTimeout(() => setSection(null), 0)
    return () => window.clearTimeout(id)
  }, [open])

  return (
    <div
      id="mobile-nav"
      className={`mobile-nav${open ? ' is-open' : ''}`}
      aria-hidden={!open}
      ref={panelRef}
    >
      <div className="mobile-nav-head">
        <Link to="/" className="brand" onClick={handleClose} aria-label={`${company.shortName} — home`}>
          <svg className="brand__mark" viewBox="0 0 64 64" aria-hidden="true">
            <rect className="brand__mark-bg" width="64" height="64" rx="10" />
            <path className="brand__mark-fg" d="M18 46V18h4.8l12.4 19.2V18H40v28h-4.7L22.9 26.6V46H18z" />
            <rect className="brand__mark-line" x="18" y="50" width="28" height="3" rx="1.5" />
          </svg>
          <span className="brand__name">
            Neo Acoustic <span aria-hidden="true">&amp;</span> Interiors
            <small>Ltd · Nairobi</small>
          </span>
        </Link>
        <button ref={closeRef} className="mobile-close" onClick={handleClose} aria-label="Close menu">
          <X size={24} aria-hidden="true" />
        </button>
      </div>

      <nav className="mobile-nav-body" aria-label="Mobile navigation">
        <div className="mobile-accordion">
          <button
            className={`mobile-accordion-trigger${section === 'services' ? ' is-open' : ''}`}
            aria-expanded={section === 'services'}
            aria-controls="mobile-services"
            onClick={() => setSection((current) => (current === 'services' ? null : 'services'))}
          >
            <span>Services</span>
            <ChevronDown size={20} aria-hidden="true" />
          </button>
          <div id="mobile-services" className={`mobile-accordion-panel${section === 'services' ? ' is-open' : ''}`}>
            <div className="mobile-accordion-inner">
              <Link to="/services" className="mobile-sub-link mobile-sub-all" onClick={handleClose}>
                All services <ArrowRight size={15} aria-hidden="true" />
              </Link>
              {services.map((service, index) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="mobile-sub-link"
                  onClick={handleClose}
                >
                  <span className="mobile-sub-index">{String(index + 1).padStart(2, '0')}</span>
                  {service.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {DIRECT.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`mobile-direct${pathname.startsWith(item.to) ? ' is-active' : ''}`}
            onClick={handleClose}
          >
            {item.label}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}

        <Link to="/acoustic-guide" className="mobile-direct" onClick={handleClose}>
          Acoustic guide
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>

        <div className="mobile-theme-row">
          <span className="mobile-theme-row-label">Appearance</span>
          <ThemeToggle showLabel />
        </div>

        <Link to="/brief" className="btn btn-detail mobile-quote" onClick={handleClose}>
          Discuss your project
          <span className="btn-detail-icon" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </Link>
      </nav>

      <div className="mobile-nav-foot">
        <a
          href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(company.mapQuery)}`}
          target="_blank"
          rel="noreferrer"
        >
          <MapPin size={16} aria-hidden="true" />
          {company.address.street}, {company.address.area}
        </a>
        <a href={company.phoneHref}>
          <Phone size={16} aria-hidden="true" />
          {company.phone}
        </a>
        <a href={`mailto:${company.email}`}>
          <Mail size={16} aria-hidden="true" />
          {company.email}
        </a>
      </div>
    </div>
  )
}