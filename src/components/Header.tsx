import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Menu, Phone } from 'lucide-react'
import { services } from '../data/services'
import { company } from '../data/company'
import { MobileNav } from './MobileNav'
import { ThemeToggle } from './ThemeToggle'

/* Header structure and interaction model transferred from the Kens Metal
   reference: utility bar, sticky paper header, mega-panel dropdown with a
   dark intro column, signal CTA, and a full-screen accordion mobile drawer. */

const PRIMARY = [
  { to: '/projects', label: 'Projects', match: '/projects' },
  { to: '/industries', label: 'Industries', match: '/industries' },
  { to: '/how-we-work', label: 'How we work', match: '/how-we-work' },
  { to: '/about', label: 'About', match: '/about' },
  { to: '/insights', label: 'Insights', match: '/insights' },
  { to: '/contact', label: 'Contact', match: '/contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState<'services' | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const servicesTrigger = useRef<HTMLButtonElement>(null)
  const servicesWrap = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // Close overlays after a route change without setting state synchronously in the effect body.
    const id = window.setTimeout(() => {
      setMenu(null)
      setMobileOpen(false)
    }, 0)
    return () => window.clearTimeout(id)
  }, [pathname])

  useEffect(() => {
    if (!menu) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(null)
        servicesTrigger.current?.focus()
      }
    }
    const onPointer = (event: PointerEvent) => {
      const wrap = servicesWrap.current
      if (wrap && !wrap.contains(event.target as Node)) setMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [menu])

  const openMenu = (key: Exclude<typeof menu, null>) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setMenu(key)
  }

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMenu(null), 140)
  }

  const handleMenuBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const wrap = servicesWrap.current
    if (wrap && event.relatedTarget && !wrap.contains(event.relatedTarget as Node)) {
      setMenu((current) => (current === 'services' ? null : current))
    }
  }

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span className="utility-location">
            <MapPin size={13} aria-hidden="true" />
            {company.address.street}, {company.address.area}, {company.address.city}
          </span>
          <div className="utility-meta">
            <span className="utility-iso">
              Building since {company.founded}
            </span>
            <a href={company.phoneHref}>
              <Phone size={13} aria-hidden="true" />
              {company.phone}
            </a>
            <a className="utility-email" href={`mailto:${company.email}`}>
              <Mail size={13} aria-hidden="true" />
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link className="brand" to="/" aria-label={`${company.shortName} — home`}>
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

          <nav className="desktop-nav" aria-label="Primary">
            <div
              className="nav-item"
              ref={servicesWrap}
              onMouseEnter={() => openMenu('services')}
              onMouseLeave={scheduleClose}
              onBlur={(event) => handleMenuBlur(event)}
            >
              <button
                ref={servicesTrigger}
                className={`nav-trigger${menu === 'services' ? ' is-open' : ''}${pathname.startsWith('/services') ? ' is-active' : ''}`}
                aria-expanded={menu === 'services'}
                aria-controls="services-menu"
                onClick={() => setMenu((current) => (current === 'services' ? null : 'services'))}
              >
                Services
                <ChevronDown size={15} aria-hidden="true" />
              </button>

              <div
                id="services-menu"
                className={`mega-panel${menu === 'services' ? ' is-open' : ''}`}
                aria-hidden={menu !== 'services'}
              >
                <div className="mega-inner">
                  <div className="mega-intro">
                    <span className="mono-label">Capability / 04</span>
                    <h3>Four lines.<br />One accountable team.</h3>
                    <p>
                      Interior design and build, acoustic solutions, joinery from our own
                      workshop, and construction — specified, made and installed together.
                    </p>
                    <Link to="/services" className="mega-all">
                      Explore all services <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="mega-content">
                    <span className="mega-content-label">Service directory</span>
                    <div className="mega-grid">
                      {services.map((service, index) => (
                        <Link key={service.slug} to={`/services/${service.slug}`} className="mega-link">
                          <span className="mega-index">{String(index + 1).padStart(2, '0')}</span>
                          <span className="mega-copy">
                            <strong>{service.name}</strong>
                            <em>{service.short}</em>
                          </span>
                          <ArrowUpRight size={15} aria-hidden="true" className="mega-arrow" />
                        </Link>
                      ))}
                    </div>
                    <div className="mega-foot">
                      <p>
                        Not sure which line fits? <Link to="/acoustic-guide">Read the acoustic guide</Link>{' '}
                        or describe the problem.
                      </p>
                      <Link to="/brief" className="mega-cta">
                        Discuss your project <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {PRIMARY.map((item) => (
              <Link
                key={item.to}
                className={`nav-link${pathname.startsWith(item.match) ? ' is-active' : ''}`}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <Link to="/brief" className="btn btn-detail header-cta">
              Discuss your project
              <span className="btn-detail-icon" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </Link>
            <button
              className="menu-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}