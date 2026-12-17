import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Upload, X } from 'lucide-react'
import { Seo } from '../components/Seo'
import { company } from '../data/company'
import { services } from '../data/services'
import { store, type EnquiryFile } from '../lib/enquiries'

const DRAFT_KEY = 'nai-brief-draft-v1'

const PROPERTY_TYPES = [
  'Commercial office',
  'Residential',
  'School or learning space',
  'Hospitality or hotel',
  'Worship or community',
  'Retail or public',
  'Other',
]

const BUDGETS = ['Under KES 500k', 'KES 500k – 2m', 'KES 2m – 5m', 'KES 5m – 15m', 'Above KES 15m', 'Not sure yet']
const TIMELINES = ['As soon as possible', 'Within 1–3 months', 'Within 3–6 months', 'Exploring / planning']

const MAX_FILES = 5
const MAX_FILE_BYTES = 5 * 1024 * 1024
const STORE_BYTES = 1_000_000
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']

type Draft = {
  service: string
  description: string
  propertyType: string
  location: string
  budget: string
  timeline: string
  name: string
  email: string
  phone: string
  files: EnquiryFile[]
}

const emptyDraft: Draft = {
  service: '',
  description: '',
  propertyType: '',
  location: '',
  budget: '',
  timeline: '',
  name: '',
  email: '',
  phone: '',
  files: [],
}

const STEPS = ['Service', 'Project', 'Location', 'Budget', 'Timeline', 'Contact', 'References', 'Review'] as const

function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (raw) return { ...emptyDraft, ...(JSON.parse(raw) as Partial<Draft>) }
  } catch {
    /* fall through to empty */
  }
  return emptyDraft
}

export default function BriefBuilder() {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<Draft>(() => {
    const base = loadDraft()
    const service = params.get('service')
    const project = params.get('project')
    if (!service && !project) return base
    // prefill from a service or project page link
    return {
      ...base,
      service: base.service || service || '',
      description: base.description || (project ? `Reference: a project similar to ${project}.` : ''),
    }
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState<{ ref: string; files: number } | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  // autosave the draft so nothing is lost on an accidental reload
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
    } catch {
      /* demo mode: storage may be unavailable; the wizard keeps working in memory */
    }
  }, [draft])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => {
    setDraft((d) => ({ ...d, [k]: v }))
    setErrors((x) => ({ ...x, [k]: '' }))
  }

  const stepValid = (i: number): Record<string, string> => {
    const e: Record<string, string> = {}
    if (i === 0 && !draft.service) e.service = 'Choose the service you need, or "Not sure yet".'
    if (i === 1) {
      if (draft.description.trim().length < 15) e.description = 'Describe the project in a sentence or two — what the space is and what is wrong or missing.'
      if (!draft.propertyType) e.propertyType = 'Choose the property or project category.'
    }
    if (i === 2 && !draft.location.trim()) e.location = 'Where is the project? A town or area is enough.'
    if (i === 3 && !draft.budget) e.budget = 'Pick an approximate range — it shapes the plan, not the price.'
    if (i === 4 && !draft.timeline) e.timeline = 'Pick when you would like to start.'
    if (i === 5) {
      if (!draft.name.trim()) e.name = 'Write the name we should reply to.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) e.email = 'Write an email address with an @, like name@example.com.'
    }
    return e
  }

  const next = () => {
    const e = stepValid(step)
    setErrors(e)
    if (Object.keys(e).length) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]')
      first?.focus()
      return
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const back = () => {
    setErrors({})
    setStep((s) => Math.max(s - 1, 0))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const addFiles = (list: FileList | null) => {
    if (!list) return
    const incoming = Array.from(list)
    const rejected: string[] = []
    const accepted: { file: File; stored: boolean }[] = []
    for (const f of incoming) {
      if (draft.files.length + accepted.length >= MAX_FILES) {
        rejected.push(`${f.name}: limit of ${MAX_FILES} files reached`)
        continue
      }
      if (!OK_TYPES.includes(f.type)) {
        rejected.push(`${f.name}: only JPEG, PNG, WebP or PDF files`)
        continue
      }
      if (f.size > MAX_FILE_BYTES) {
        rejected.push(`${f.name}: larger than 5 MB`)
        continue
      }
      accepted.push({ file: f, stored: f.size <= STORE_BYTES })
    }
    if (rejected.length) setErrors((x) => ({ ...x, files: rejected.join(' · ') }))
    else setErrors((x) => ({ ...x, files: '' }))

    accepted.forEach(({ file, stored }) => {
      const meta: EnquiryFile = { name: file.name, size: file.size, type: file.type, stored }
      if (stored) {
        const reader = new FileReader()
        reader.onload = () => {
          setDraft((d) => ({ ...d, files: [...d.files, { ...meta, dataUrl: String(reader.result) }] }))
        }
        reader.readAsDataURL(file)
      } else {
        setDraft((d) => ({ ...d, files: [...d.files, meta] }))
      }
    })
  }

  const submit = async () => {
    const row = await store.create({
      source: 'brief-builder',
      service: draft.service,
      description: draft.description,
      propertyType: draft.propertyType,
      location: draft.location,
      budget: draft.budget,
      timeline: draft.timeline,
      contact: { name: draft.name, email: draft.email, phone: draft.phone || undefined },
      files: draft.files.map(({ name, size, type, stored, dataUrl }) => ({ name, size, type, stored, dataUrl })),
    })
    setSent({ ref: row.ref, files: draft.files.length })
    setDraft(emptyDraft)
    try {
      localStorage.removeItem(DRAFT_KEY)
    } catch {
      /* ignore */
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const progress = useMemo(() => Math.round(((step + 1) / STEPS.length) * 100), [step])

  const reviewRows: { label: string; value: string; step: number }[] = [
    { label: 'Service', value: draft.service, step: 0 },
    { label: 'Project', value: draft.description, step: 1 },
    { label: 'Property category', value: draft.propertyType, step: 1 },
    { label: 'Location', value: draft.location, step: 2 },
    { label: 'Budget range', value: draft.budget, step: 3 },
    { label: 'Timeline', value: draft.timeline, step: 4 },
    { label: 'Name', value: draft.name, step: 5 },
    { label: 'Email', value: draft.email, step: 5 },
    { label: 'Phone', value: draft.phone || '—', step: 5 },
    { label: 'References', value: draft.files.length ? `${draft.files.length} file(s): ${draft.files.map((f) => f.name).join(', ')}` : 'None', step: 6 },
  ]

  return (
    <>
      <Seo
        title="Project brief builder — start a measured enquiry | Neo Acoustic & Interiors"
        description="A guided brief: service, project, location, budget range, timeline and references, reviewed before it is saved as an enquiry."
        path="/brief"
      />
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow" style={{ marginTop: 'var(--s-2)' }}>
            Project brief
          </p>
          <h1>Eight short steps to a measured brief.</h1>
          <p className="lead">
            Answer what you know; skip nothing that matters. Everything is reviewed with you before it is saved —
            and the draft survives an accidental reload.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          {sent ? (
            <div className="card">
              <div className="card__body" style={{ gap: 'var(--s-4)' }}>
                <span className="chip chip--bronze">
                  <Check size={14} aria-hidden="true" /> Brief saved in demo mode
                </span>
                <h2 style={{ fontSize: '1.6rem' }}>Reference {sent.ref}</h2>
                <p className="lead">
                  Your brief is stored in this browser{sent.files ? ` with ${sent.files} reference file(s) noted` : ''}{' '}
                  and would appear in the company’s enquiry workspace in production. Nothing has been sent to Neo
                  Acoustic &amp; Interiors by this site.
                </p>
                <div className="btn-row">
                  <Link className="btn btn--primary" to="/studio">
                    Open the demo workspace
                  </Link>
                  <a className="btn btn--secondary" href={`https://wa.me/${company.whatsapp}`}>
                    Send it on WhatsApp now
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="wizard-progress" role="status" aria-label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`}>
                <div className="wizard-progress__bar">
                  <span style={{ width: `${progress}%` }} />
                </div>
                <div className="wizard-progress__label">
                  <span>
                    Step {step + 1} of {STEPS.length} — {STEPS[step]}
                  </span>
                  <span>{progress}%</span>
                </div>
              </div>

              {step === 0 && (
                <fieldset>
                  <legend className="field-label" style={{ marginBottom: 'var(--s-3)' }}>
                    Which service do you need?
                  </legend>
                  <div className="choice-grid">
                    {services.map((s) => (
                      <label key={s.slug} className="choice">
                        <input
                          type="radio"
                          name="service"
                          value={s.name}
                          checked={draft.service === s.name}
                          onChange={() => set('service', s.name)}
                          aria-invalid={!!errors.service}
                        />
                        <strong>{s.name}</strong>
                        <span>{s.short}</span>
                      </label>
                    ))}
                    <label className="choice">
                      <input
                        type="radio"
                        name="service"
                        value="Not sure yet"
                        checked={draft.service === 'Not sure yet'}
                        onChange={() => set('service', 'Not sure yet')}
                      />
                      <strong>Not sure yet</strong>
                      <span>Describe the problem; we will point at the line that fits.</span>
                    </label>
                  </div>
                  {errors.service && <p className="field__error" style={{ marginTop: 'var(--s-3)' }}>{errors.service}</p>}
                </fieldset>
              )}

              {step === 1 && (
                <>
                  <div className="field">
                    <label htmlFor="b-desc">Describe the project</label>
                    <textarea
                      id="b-desc"
                      rows={5}
                      value={draft.description}
                      onChange={(e) => set('description', e.target.value)}
                      aria-invalid={!!errors.description}
                      aria-describedby="b-desc-hint"
                      placeholder="e.g. Open-plan floor above a restaurant; conversation carries across the desks."
                    />
                    {errors.description ? (
                      <p className="field__error">{errors.description}</p>
                    ) : (
                      <p className="field__hint" id="b-desc-hint">
                        What the space is, and what is wrong or missing. Plain words are fine.
                      </p>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="b-type">Property or project category</label>
                    <select id="b-type" value={draft.propertyType} onChange={(e) => set('propertyType', e.target.value)} aria-invalid={!!errors.propertyType}>
                      <option value="">Choose…</option>
                      {PROPERTY_TYPES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    {errors.propertyType && <p className="field__error">{errors.propertyType}</p>}
                  </div>
                </>
              )}

              {step === 2 && (
                <div className="field">
                  <label htmlFor="b-loc">Project location</label>
                  <input
                    id="b-loc"
                    type="text"
                    value={draft.location}
                    onChange={(e) => set('location', e.target.value)}
                    aria-invalid={!!errors.location}
                    aria-describedby="b-loc-hint"
                    placeholder="e.g. Westlands, Nairobi"
                  />
                  {errors.location ? (
                    <p className="field__error">{errors.location}</p>
                  ) : (
                    <p className="field__hint" id="b-loc-hint">
                      A town or area is enough — the site visit fixes the rest.
                    </p>
                  )}
                </div>
              )}

              {step === 3 && (
                <fieldset>
                  <legend className="field-label" style={{ marginBottom: 'var(--s-3)' }}>
                    Approximate budget range
                  </legend>
                  <div className="choice-grid choice-grid--3">
                    {BUDGETS.map((b) => (
                      <label key={b} className="choice">
                        <input type="radio" name="budget" value={b} checked={draft.budget === b} onChange={() => set('budget', b)} aria-invalid={!!errors.budget} />
                        <strong>{b}</strong>
                      </label>
                    ))}
                  </div>
                  {errors.budget && <p className="field__error" style={{ marginTop: 'var(--s-3)' }}>{errors.budget}</p>}
                  <p className="field__hint" style={{ marginTop: 'var(--s-3)' }}>
                    For planning only — the costed plan comes after the site visit.
                  </p>
                </fieldset>
              )}

              {step === 4 && (
                <fieldset>
                  <legend className="field-label" style={{ marginBottom: 'var(--s-3)' }}>
                    Preferred timeline
                  </legend>
                  <div className="choice-grid">
                    {TIMELINES.map((t) => (
                      <label key={t} className="choice">
                        <input type="radio" name="timeline" value={t} checked={draft.timeline === t} onChange={() => set('timeline', t)} aria-invalid={!!errors.timeline} />
                        <strong>{t}</strong>
                      </label>
                    ))}
                  </div>
                  {errors.timeline && <p className="field__error" style={{ marginTop: 'var(--s-3)' }}>{errors.timeline}</p>}
                </fieldset>
              )}

              {step === 5 && (
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="b-name">Name</label>
                    <input id="b-name" type="text" autoComplete="name" value={draft.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} />
                    {errors.name && <p className="field__error">{errors.name}</p>}
                  </div>
                  <div className="field">
                    <label htmlFor="b-email">Email</label>
                    <input id="b-email" type="email" autoComplete="email" inputMode="email" value={draft.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} />
                    {errors.email && <p className="field__error">{errors.email}</p>}
                  </div>
                  <div className="field field--full">
                    <label htmlFor="b-phone">Phone (optional)</label>
                    <input id="b-phone" type="tel" autoComplete="tel" inputMode="tel" value={draft.phone} onChange={(e) => set('phone', e.target.value)} />
                    <p className="field__hint">Only if you would rather be called than emailed.</p>
                  </div>
                </div>
              )}

              {step === 6 && (
                <>
                  <div className="uploader">
                    <p className="field__hint">
                      Drawings, photos or a brief: JPEG, PNG, WebP or PDF, up to 5 MB each, {MAX_FILES} files.
                      Files under 1 MB are kept with the brief; larger ones are noted by name and size.
                    </p>
                    <div className="btn-row">
                      <button type="button" className="btn btn--secondary btn--sm" onClick={() => fileInput.current?.click()}>
                        <Upload size={15} aria-hidden="true" /> Add files
                      </button>
                      <input ref={fileInput} type="file" multiple accept=".jpg,.jpeg,.png,.webp,.pdf" className="visually-hidden" onChange={(e) => addFiles(e.target.files)} />
                    </div>
                    {draft.files.length > 0 && (
                      <ul className="uploader__list">
                        {draft.files.map((f, i) => (
                          <li key={`${f.name}-${i}`}>
                            <span>
                              {f.name} · {Math.max(1, Math.round(f.size / 1024))} KB{f.stored ? '' : ' · noted only (demo size cap)'}
                            </span>
                            <button
                              type="button"
                              onClick={() => setDraft((d) => ({ ...d, files: d.files.filter((_, j) => j !== i) }))}
                            >
                              <X size={14} aria-hidden="true" /> Remove
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {errors.files && <p className="field__error" style={{ marginTop: 'var(--s-3)' }}>{errors.files}</p>}
                </>
              )}

              {step === 7 && (
                <>
                  <dl className="review">
                    {reviewRows.map((r) => (
                      <div key={r.label}>
                        <dt>{r.label}</dt>
                        <dd>{r.value}</dd>
                        <button type="button" onClick={() => setStep(r.step)}>
                          Edit
                        </button>
                      </div>
                    ))}
                  </dl>
                  <div className="demo-banner">
                    Demo mode: submitting saves this brief in your browser’s storage and mints a reference code.
                    Nothing is transmitted to the company — for a real conversation use WhatsApp or the phone
                    number on the contact page.
                  </div>
                </>
              )}

              <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
                {step > 0 && (
                  <button type="button" className="btn btn--secondary" onClick={back}>
                    <ArrowLeft size={16} aria-hidden="true" /> Back
                  </button>
                )}
                {step < STEPS.length - 1 ? (
                  <button type="button" className="btn btn--primary" onClick={next}>
                    Next <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <button type="button" className="btn btn--primary" onClick={submit}>
                    Submit brief <Check size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}