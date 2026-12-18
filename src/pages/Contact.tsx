import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Phone, MessageCircle, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { SectionHead } from '../components/SectionHead'
import { company } from '../data/company'
import { services } from '../data/services'
import { store } from '../lib/enquiries'

type FormState = {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

const empty: FormState = { name: '', email: '', phone: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState<FormState>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState<{ ref: string } | null>(null)
  const [failed, setFailed] = useState(false)

  const set = (k: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const validate = (): Partial<Record<keyof FormState, string>> => {
    const e: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) e.name = 'Write the name we should reply to.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Write an email address with an @, like name@example.com.'
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Describe the space and what needs doing, in a sentence or two.'
    return e
  }

  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      setFailed(true)
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]')
      first?.focus()
      return
    }
    setFailed(false)
    try {
      const row = await store.create({
        source: 'contact-form',
        service: form.service || 'Not specified',
        description: form.message,
        propertyType: 'Not specified',
        location: 'Not specified',
        budget: 'Not specified',
        timeline: 'Not specified',
        contact: { name: form.name, email: form.email, phone: form.phone || undefined },
        files: [],
      })
      setSent({ ref: row.ref })
      setForm(empty)
    } catch {
      setSent(null)
      setFailed(true)
    }
  }

  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: company.name,
    telephone: company.phone,
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressCountry: 'KE',
    },
    openingHours: 'Mo-Fr 10:00-20:00',
  }

  return (
    <>
      <Seo
        title="Contact — call, WhatsApp or write to Neo Acoustic & Interiors, Nairobi"
        description="Phone, WhatsApp, email and visit details for the Nairobi acoustic, interior and joinery firm, plus a short enquiry form."
        path="/contact"
        jsonLd={localBusiness}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        label="Contact"
        title="Talk to the team that will visit."
        lead="Call, message on WhatsApp or write. For a structured brief — services, space, budget range, timeline — the brief builder takes a few minutes and ends in a site-visit request."
        aside={[
          { label: 'Phone', value: <a href={company.phoneHref}>{company.phone}</a> },
          { label: 'Hours', value: company.hours },
          { label: 'Structured brief', value: <Link to="/brief">Project brief builder</Link> },
        ]}
      />

      {/* ---------- Channels ---------- */}
      <section className="section-sm">
        <div className="container">
          <div className="channel-grid">
            <div className="channel-card">
              <h2>Call the team</h2>
              <p>Direct lines during working hours; call-backs arranged.</p>
              <div className="channel-links">
                <a href={company.phoneHref}>
                  <Phone size={17} aria-hidden="true" />
                  <span>
                    <span className="chan-label">Primary</span>
                    {company.phone}
                  </span>
                </a>
                <a
                  href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hello Neo Acoustic — I would like to discuss a project.')}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>
                    <span className="chan-label">WhatsApp</span>
                    Photos of the space help before the visit
                  </span>
                </a>
              </div>
            </div>
            <div className="channel-card">
              <h2>Write to us</h2>
              <p>Drawings, briefs and tenders by email.</p>
              <div className="channel-links">
                <a href={`mailto:${company.email}`}>
                  <Mail size={17} aria-hidden="true" />
                  <span>
                    <span className="chan-label">Email</span>
                    {company.email}
                  </span>
                </a>
              </div>
            </div>
            <div className="channel-card">
              <h2>Find us</h2>
              <p>{company.address.street}, {company.address.area}. {company.address.city}, {company.address.country}.</p>
              <div className="channel-links">
                <a
                  href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(company.mapQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={17} aria-hidden="true" />
                  <span>
                    <span className="chan-label">Workshop</span>
                    {company.address.street}, {company.address.area}
                  </span>
                </a>
                <span>
                  <Clock size={17} aria-hidden="true" />
                  <span>
                    <span className="chan-label">Hours</span>
                    {company.hours}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Form ---------- */}
      <section className="section texture-stone">
        <div className="container">
          <SectionHead
            label="Short enquiry"
            title="Or leave the details here."
            action={
              <Link to="/brief" className="link-arrow">
                Prefer a structured brief? Use the builder
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            }
          >
            <p>
              Demo mode: this form stores your message in this browser only. Nothing is sent to the
              company yet.
            </p>
          </SectionHead>

          <div style={{ maxWidth: 860 }}>
            {sent && (
              <div className="qb-success" role="status" style={{ marginBottom: 28 }}>
                <strong>Saved in this browser as {sent.ref}.</strong>
                <p>
                  In production this form posts to the company’s enquiry system; here it demonstrates
                  the capture and the reference it would receive.
                </p>
              </div>
            )}
            {failed && !sent && (
              <div className="qb-validation-summary" role="alert" style={{ marginBottom: 28 }}>
                <strong>The message could not be saved.</strong> Check the fields below and try again.
              </div>
            )}

            <form onSubmit={submit} noValidate className="qb-panel">
              <div className="qb-fields">
                <div className={`field qb-field${errors.name ? ' has-error' : ''}`}>
                  <label htmlFor="c-name">Name</label>
                  <input id="c-name" type="text" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} />
                  {errors.name && <span className="field-error" id="c-name-err">{errors.name}</span>}
                </div>
                <div className={`field qb-field${errors.email ? ' has-error' : ''}`}>
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined} />
                  {errors.email && <span className="field-error" id="c-email-err">{errors.email}</span>}
                </div>
                <div className="field qb-field">
                  <label htmlFor="c-phone">Phone (optional)</label>
                  <input id="c-phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={set('phone')} />
                </div>
                <div className="field qb-field">
                  <label htmlFor="c-service">Service</label>
                  <select id="c-service" value={form.service} onChange={set('service')}>
                    <option value="">Not sure yet</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={`field qb-field qb-field-wide${errors.message ? ' has-error' : ''}`}>
                  <label htmlFor="c-message">The space and what needs doing</label>
                  <textarea id="c-message" rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : 'c-message-hint'} />
                  {errors.message ? (
                    <span className="field-error" id="c-message-err">{errors.message}</span>
                  ) : (
                    <span className="field-hint" id="c-message-hint">Room type, location and the complaint or goal — a sentence or two is enough to start.</span>
                  )}
                </div>
              </div>
              <div className="qb-actions">
                <span />
                <button className="btn btn-detail" type="submit">
                  Send enquiry
                  <span className="btn-detail-icon" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}