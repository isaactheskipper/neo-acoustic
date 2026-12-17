import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { services } from '../data/services'

const primary = [
  { to: '/projects', label: 'Projects' },
  { to: '/industries', label: 'Industries' },
  { to: '/how-we-work', label: 'How we work' },
  { to: '/about', label: 'About' },
  { to: '/insights', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand" onClick={close}>
            <svg className="brand__mark" viewBox="0 0 64 64" aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#252522" />
              <path d="M18 46V18h4.8l12.4 19.2V18H40v28h-4.7L22.9 26.6V46H18z" fill="#F4F0E8" />
              <rect x="18" y="50" width="28" height="3" rx="1.5" fill="#967653" />
            </svg>
            <span className="brand__name">
              Neo Acoustic <span aria-hidden="true">&amp;</span> Interiors
              <small>Ltd · Nairobi</small>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Main">
            <div className="site-nav__item">
              <NavLink to="/services" className="site-nav__link">
                Services <ChevronDown size={14} aria-hidden="true" />
              </NavLink>
              <div className="site-nav__dropdown">
                <Link to="/services">
                  <strong>All services</strong>
                  <span>Four principal lines, one team</span>
                </Link>
                {services.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`}>
                    <strong>{s.name}</strong>
                    <span>{s.short.split('.')[0]}</span>
                  </Link>
                ))}
              </div>
            </div>
            {primary.map((p) => (
              <NavLink key={p.to} to={p.to} className="site-nav__link">
                {p.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/brief" className="btn btn--primary btn--sm header-cta">
            Discuss your project
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {open && (
        <div className="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-nav__head">
            <span className="brand__name">Neo Acoustic &amp; Interiors</span>
            <button type="button" className="mobile-nav__close" aria-label="Close menu" onClick={close}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <Link to="/services" onClick={close}>
            Services <small>Four principal lines</small>
          </Link>
          {services.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} onClick={close}>
              {s.name} <small>{s.short.split('.')[0]}</small>
            </Link>
          ))}
          {primary.map((p) => (
            <Link key={p.to} to={p.to} onClick={close}>
              {p.label}
            </Link>
          ))}
          <Link to="/brief" onClick={close}>
            Discuss your project <small>Project brief builder</small>
          </Link>
          <Link to="/studio" onClick={close}>
            Enquiry workspace <small>Demo only</small>
          </Link>
        </div>
      )}
    </>
  )
}