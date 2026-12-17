import { Link } from 'react-router-dom'
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react'
import { company } from '../data/company'
import { services } from '../data/services'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <h2>Neo Acoustic &amp; Interiors Ltd</h2>
            <p>
              {company.summary} Building since {company.founded}.
            </p>
            <p className="muted" style={{ color: 'var(--dark-muted)', fontSize: 'var(--t-small)' }}>
              Independent redesign concept — a private demonstration, not an official company website.
            </p>
          </div>

          <div>
            <h3>Services</h3>
            <ul>
              <li>
                <Link to="/services">All services</Link>
              </li>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/how-we-work">How we work</Link>
              </li>
              <li>
                <Link to="/industries">Industries</Link>
              </li>
              <li>
                <Link to="/projects">Projects</Link>
              </li>
              <li>
                <Link to="/insights">Insights</Link>
              </li>
              <li>
                <Link to="/acoustic-guide">Acoustic guide</Link>
              </li>
              <li>
                <Link to="/company">Company profile</Link>
              </li>
              <li>
                <Link to="/studio">Enquiry workspace</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={company.phoneHref}>
                  <Phone size={14} aria-hidden="true" /> {company.phone}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">
                  <MessageCircle size={14} aria-hidden="true" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`}>
                  <Mail size={14} aria-hidden="true" /> {company.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(company.mapQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={14} aria-hidden="true" /> {company.address.street}, {company.address.area}
                </a>
              </li>
              <li className="muted" style={{ color: 'var(--dark-muted)' }}>
                {company.hours}
              </li>
              <li>
                <a href={company.instagram} target="_blank" rel="noreferrer">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
                  </svg>{' '}
                  {company.instagramHandle}
                </a>
              </li>
              <li>
                <a href={company.facebook} target="_blank" rel="noreferrer">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.25-1.5 1.55-1.5h1.65V4.4c-.3-.04-1.3-.12-2.45-.12-2.42 0-4.05 1.48-4.05 4.2V10.5H7.5v3h2.7V21h3.3z" />
                  </svg>{' '}
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__note">
          <span>
            &copy; {new Date().getFullYear()} Neo Acoustic and Interiors Ltd. Enquiries submitted on this site are
            stored in your browser only (demo mode) — nothing is sent to the company.
          </span>
        </div>
      </div>
    </footer>
  )
}