import { Link } from 'react-router-dom'
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import { company } from '../data/company'
import { services } from '../data/services'

/* Footer structure transferred from the Kens Metal reference: dark ground,
   brand column + three link columns with mono heads, contact icons,
   legal row and an explicit demo disclaimer. */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label={`${company.shortName} — home`}>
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
            <p>
              {company.summary} Design, soundproofing, joinery and construction under one
              roof, from one team accountable for the result.
            </p>
            <span className="footer-est">Building since {company.founded}</span>
          </div>

          <div className="footer-col">
            <h2>Services</h2>
            <ul>
              <li>
                <Link to="/services">All services</Link>
              </li>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/acoustic-guide">Acoustic guide</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h2>Company</h2>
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
                <Link to="/company">Company profile</Link>
              </li>
              <li>
                <Link to="/studio">Enquiry workspace</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h2>Contact</h2>
            <div className="footer-contact">
              <a href={company.phoneHref}>
                <Phone size={14} aria-hidden="true" /> {company.phone}
              </a>
              <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">
                <MessageCircle size={14} aria-hidden="true" /> WhatsApp
              </a>
              <a href={`mailto:${company.email}`}>
                <Mail size={14} aria-hidden="true" /> {company.email}
              </a>
              <a
                href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(company.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={14} aria-hidden="true" />
                <span>{company.address.street}, {company.address.area}</span>
              </a>
              <span className="fc-line">
                <Clock size={14} aria-hidden="true" /> {company.hours}
              </span>
            </div>
          </div>
        </div>

        <p className="footer-disclaimer">
          <strong>Independent redesign concept.</strong> This is a private demonstration, not an
          official company website. Enquiries submitted here are stored in your browser only —
          nothing is sent to Neo Acoustic and Interiors Ltd.
        </p>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>&copy; {new Date().getFullYear()} Neo Acoustic and Interiors Ltd</span>
            <a href={company.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={company.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
          <div className="footer-social">
            <a href={company.instagram} target="_blank" rel="noreferrer" aria-label="Neo Acoustic on Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={company.facebook} target="_blank" rel="noreferrer" aria-label="Neo Acoustic on Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.25-1.5 1.55-1.5h1.65V4.4c-.3-.04-1.3-.12-2.45-.12-2.42 0-4.05 1.48-4.05 4.2V10.5H7.5v3h2.7V21h3.3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}