import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { company, mission, qualityAssurance, values, vision, process } from '../data/company'
import { services } from '../data/services'
import { industries } from '../data/industries'
import { projects } from '../data/projects'

/* Printable company profile: the .no-print button and print.css turn this page
   into a clean PDF export for sharing. Laid out as a corporate capability
   document in the site's design system. */
export default function CompanyProfile() {
  return (
    <>
      <Seo
        title="Company profile — Neo Acoustic and Interiors Ltd, Nairobi"
        description="Printable company profile: overview, services, capabilities, industries served, selected verified projects and contact details."
        path="/company"
      />
      <div className="page-hero">
        <div className="container">
          <span className="mono-label">Company profile</span>
          <h1 style={{ marginTop: 16 }}>{company.name}</h1>
          <p className="lead" style={{ marginTop: 16 }}>{company.summary}</p>
          <div className="cta-actions no-print" style={{ marginTop: 'var(--spacing-6)' }}>
            <button type="button" className="btn btn-detail" onClick={() => window.print()}>
              Print / save as PDF
              <span className="btn-detail-icon" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container container-narrow">
          <table className="spec-table" style={{ marginBottom: 'var(--spacing-12)' }}>
            <tbody>
              <tr>
                <th scope="row">Founded</th>
                <td>{company.founded}</td>
              </tr>
              <tr>
                <th scope="row">Base</th>
                <td>{company.address.street}, {company.address.area}, {company.address.city}</td>
              </tr>
              <tr>
                <th scope="row">Phone</th>
                <td>{company.phone}</td>
              </tr>
              <tr>
                <th scope="row">Email</th>
                <td>{company.email}</td>
              </tr>
            </tbody>
          </table>

          <div className="form-grid" style={{ marginBottom: 'var(--spacing-12)' }}>
            <div>
              <h2 style={{ fontSize: 'var(--fs-h4)', marginBottom: 'var(--spacing-3)' }}>Vision</h2>
              <p style={{ color: 'var(--muted)' }}>{vision}</p>
              <h2 style={{ fontSize: 'var(--fs-h4)', marginBottom: 'var(--spacing-3)', marginTop: 'var(--spacing-6)' }}>Mission</h2>
              <p style={{ color: 'var(--muted)' }}>{mission}</p>
            </div>
            <div>
              <h2 style={{ fontSize: 'var(--fs-h4)', marginBottom: 'var(--spacing-3)' }}>Values</h2>
              <p style={{ color: 'var(--muted)' }}>{values.join(' · ')}.</p>
              <h2 style={{ fontSize: 'var(--fs-h4)', marginBottom: 'var(--spacing-3)', marginTop: 'var(--spacing-6)' }}>Quality assurance</h2>
              <div className="capability-group">
                <ul className="capability-list capability-list--1">
                  {qualityAssurance.map((q) => (
                    <li key={q.title}>
                      <strong>{q.title}</strong>&nbsp;— {q.line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: 'var(--spacing-6)' }}>Services &amp; capabilities</h2>
          <div className="card-grid card-grid--2" style={{ marginBottom: 'var(--spacing-12)' }}>
            {services.map((s, i) => (
              <div key={s.slug} className="card">
                <div className="card__body">
                  <div className="card__meta">
                    <span>Service {String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.intro}</p>
                  <ul className="capability-list capability-list--1">
                    {s.capabilities.flatMap((c) => c.items).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: 'var(--spacing-4)' }}>Industries served</h2>
          <p style={{ marginBottom: 'var(--spacing-12)', color: 'var(--muted)' }}>
            {industries.map((i) => i.name).join(' · ')}.
          </p>

          <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: 'var(--spacing-6)' }}>Selected projects</h2>
          <div className="card-grid card-grid--2" style={{ marginBottom: 'var(--spacing-12)' }}>
            {projects.map((p) => (
              <div key={p.slug} className="card">
                <div className="card__body">
                  <div className="card__meta">
                    <span>{p.category}</span>
                    <span>{p.location}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.services.join(', ')}.</p>
                  <p style={{ color: 'var(--muted-2)', fontSize: 'var(--fs-small)' }}>{p.description}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: 'var(--spacing-6)' }}>Delivery process</h2>
          <ol className="steps" style={{ marginBottom: 'var(--spacing-12)' }}>
            {process.map((s) => (
              <li key={s.step}>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ol>

          <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: 'var(--spacing-4)' }}>Contact</h2>
          <p style={{ color: 'var(--muted)' }}>
            {company.address.street}, {company.address.area}, {company.address.city}, {company.address.country}.{' '}
            {company.phone} · {company.email} · {company.hours} ({company.hoursNote}).
          </p>
          <p className="mono no-print" style={{ marginTop: 'var(--spacing-8)', color: 'var(--muted-2)' }}>
            This profile is part of an independent redesign concept prepared as a private
            demonstration; it is not an official company publication.
          </p>
        </div>
      </section>
    </>
  )
}