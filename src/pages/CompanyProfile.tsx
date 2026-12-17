import { Printer } from 'lucide-react'
import { Seo } from '../components/Seo'
import { company, mission, qualityAssurance, values, vision, process } from '../data/company'
import { services } from '../data/services'
import { industries } from '../data/industries'
import { projects } from '../data/projects'

/* Printable company profile: the .no-print button and print.css turn this page
   into a clean PDF export for sharing. */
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
          <p className="eyebrow" style={{ marginTop: 'var(--s-2)' }}>
            Company profile
          </p>
          <h1>{company.name}</h1>
          <p className="lead">{company.summary}</p>
          <div className="btn-row no-print" style={{ marginTop: 'var(--s-5)' }}>
            <button type="button" className="btn btn--light" onClick={() => window.print()}>
              <Printer size={16} aria-hidden="true" /> Print / save as PDF
            </button>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="fact-row" style={{ marginBottom: 'var(--s-7)' }}>
            <div>
              <dt>Founded</dt>
              <dd>{company.founded}</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>
                {company.address.street}, {company.address.area}, {company.address.city}
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{company.phone}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{company.email}</dd>
            </div>
          </div>

          <div className="grid grid--2" style={{ marginBottom: 'var(--s-8)' }}>
            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 'var(--s-3)' }}>Vision</h2>
              <p>{vision}</p>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 'var(--s-3)', marginTop: 'var(--s-5)' }}>Mission</h2>
              <p>{mission}</p>
            </div>
            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 'var(--s-3)' }}>Values</h2>
              <p>{values.join(' · ')}.</p>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 'var(--s-3)', marginTop: 'var(--s-5)' }}>Quality assurance</h2>
              <ul className="check-list">
                {qualityAssurance.map((q) => (
                  <li key={q.title}>
                    <span>
                      <strong>{q.title}.</strong> {q.line}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--s-5)' }}>Services &amp; capabilities</h2>
          <div className="grid grid--2" style={{ marginBottom: 'var(--s-8)' }}>
            {services.map((s) => (
              <div key={s.slug} className="card">
                <div className="card__body">
                  <h3 style={{ fontSize: '1.1rem' }}>{s.name}</h3>
                  <p>{s.intro}</p>
                  <ul className="check-list">
                    {s.capabilities.flatMap((c) => c.items).map((item) => (
                      <li key={item}>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--s-5)' }}>Industries served</h2>
          <p style={{ marginBottom: 'var(--s-8)' }}>
            {industries.map((i) => i.name).join(' · ')}.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--s-5)' }}>Selected projects</h2>
          <div className="grid grid--2" style={{ marginBottom: 'var(--s-8)' }}>
            {projects.map((p) => (
              <div key={p.slug} className="card">
                <div className="card__body">
                  <h3 style={{ fontSize: '1.1rem' }}>
                    {p.name} — {p.location}
                  </h3>
                  <p>
                    {p.category}. {p.services.join(', ')}.
                  </p>
                  <p className="muted">{p.description}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--s-5)' }}>Delivery process</h2>
          <ol className="steps" style={{ marginBottom: 'var(--s-8)' }}>
            {process.map((s) => (
              <li key={s.step}>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ol>

          <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--s-5)' }}>Contact</h2>
          <p>
            {company.address.street}, {company.address.area}, {company.address.city}, {company.address.country}.{' '}
            {company.phone} · {company.email} · {company.hours} ({company.hoursNote}).
          </p>
          <p className="muted no-print" style={{ marginTop: 'var(--s-6)' }}>
            This profile is part of an independent redesign concept prepared as a private demonstration; it is not
            an official company publication.
          </p>
        </div>
      </section>
    </>
  )
}