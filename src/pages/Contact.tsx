import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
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
      <div className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ label: 'Contact' }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-5)' }}>
            Contact
          </p>
          <h1>Talk to the team that will visit.</h1>
          <p className="lead">
            Call, message on WhatsApp or write. For a structured brief — service, space, budget range, timeline —
            the brief builder takes a few minutes and ends in a site-visit request.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container split">
          <div>
            <div className="section-head" style={{ marginBottom: 'var(--s-5)' }}>
              <h2>Direct lines</h2>
            </div>
            <ul className="check-list" style={{ gap: 'var(--s-4)' }}>
              <li>
                <Phone size={18} aria-hidden="true" />
                <span>
                  <a href={company.phoneHref} style={{ fontWeight: 600 }}>
                    {company.phone}
                  </a>
                  <br />
                  <span className="muted">Call or request a call-back during working hours.</span>
                </span>
              </li>
              <li>
                <MessageCircle size={18} aria-hidden="true" />
                <span>
                  <a
                    href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hello Neo Acoustic — I would like to discuss a project.')}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontWeight: 600 }}
                  >
                    WhatsApp us
                  </a>
                  <br />
                  <span className="muted">Photos of the space help before the visit.</span>
                </span>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" />
                <span>
                  <a href={`mailto:${company.email}`} style={{ fontWeight: 600 }}>
                    {company.email}
                  </a>
                  <br />
                  <span className="muted">Drawings, briefs and tenders by email.</span>
                </span>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <span>
                  <a
                    href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(company.mapQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontWeight: 600 }}
                  >
                    {company.address.street}, {company.address.area}
                  </a>
                  <br />
                  <span className="muted">{company.address.city}, {company.address.country}.</span>
                </span>
              </li>
              <li>
                <Clock size={18} aria-hidden="true" />
                <span>
                  <strong>{company.hours}</strong>
                  <br />
                  <span className="muted">{company.hoursNote}.</span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <div className="section-head" style={{ marginBottom: 'var(--s-5)' }}>
              <h2>Write to us</h2>
              <p className="muted">
                Demo mode: this form stores your message in this browser only. Nothing is sent to the company yet.
              </p>
            </div>

            {sent && (
              <div className="form-status form-status--ok" role="status">
                <strong>Saved in this browser as {sent.ref}.</strong>
                <span>
                  In production this form posts to the company’s enquiry system; here it demonstrates the capture
                  and the reference it would receive.
                </span>
              </div>
            )}
            {failed && !sent && (
              <div className="form-status form-status--err" role="alert">
                <strong>The message could not be saved.</strong>
                <span>Check the fields below and try again.</span>
              </div>
            )}

            <form onSubmit={submit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="c-name">Name</label>
                  <input id="c-name" type="text" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} />
                  {errors.name && <p className="field__error" id="c-name-err">{errors.name}</p>}
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined} />
                  {errors.email && <p className="field__error" id="c-email-err">{errors.email}</p>}
                </div>
                <div className="field">
                  <label htmlFor="c-phone">Phone (optional)</label>
                  <input id="c-phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={set('phone')} />
                </div>
                <div className="field">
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
                <div className="field field--full">
                  <label htmlFor="c-message">The space and what needs doing</label>
                  <textarea id="c-message" rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : 'c-message-hint'} />
                  {errors.message ? (
                    <p className="field__error" id="c-message-err">{errors.message}</p>
                  ) : (
                    <p className="field__hint" id="c-message-hint">Room type, location and the complaint or goal — a sentence or two is enough to start.</p>
                  )}
                </div>
              </div>
              <div className="btn-row">
                <button className="btn btn--primary" type="submit">
                  Send enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}