import { useEffect, useState, type ChangeEvent, type DragEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, Upload, X } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { company } from '../data/company'
import { store, type EnquiryFile } from '../lib/enquiries'
import {
  ACOUSTIC_ENVIRONMENTS,
  ACOUSTIC_PROBLEMS,
  BUDGETS,
  CONSTRUCTION_SCOPES,
  JOINERY_ITEMS,
  MAX_FILES,
  MAX_FILE_BYTES,
  OK_TYPES,
  PROPERTY_TYPES,
  SERVICE_CHOICES,
  STEPS,
  STEP_LABELS,
  STORE_BYTES,
  TIMELINES,
  YES_NO,
} from '../data/briefBuilder'

const DRAFT_KEY = 'nai-brief-draft-v2'

type Draft = {
  propertyType: string
  otherType: string
  services: string[]
  description: string
  acousticEnvironment: string
  acousticProblem: string
  interiorSpace: string
  joineryItems: string[]
  constructionScope: string
  liveBuilding: string
  location: string
  budget: string
  timeline: string
  name: string
  email: string
  phone: string
  files: EnquiryFile[]
}

const emptyDraft: Draft = {
  propertyType: '',
  otherType: '',
  services: [],
  description: '',
  acousticEnvironment: '',
  acousticProblem: '',
  interiorSpace: '',
  joineryItems: [],
  constructionScope: '',
  liveBuilding: '',
  location: '',
  budget: '',
  timeline: '',
  name: '',
  email: '',
  phone: '',
  files: [],
}

function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (raw) return { ...emptyDraft, ...(JSON.parse(raw) as Partial<Draft>) }
  } catch {
    /* fall through to empty */
  }
  return emptyDraft
}

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

function labelFor(id: string): string {
  return SERVICE_CHOICES.find((s) => s.id === id)?.label ?? id
}

/* ---------- small field helpers (reference pattern) ---------- */

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  optional,
  hint,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  type?: string
  optional?: boolean
  hint?: string
}) {
  return (
    <div className="field qb-field">
      <label className="field-label" htmlFor={id}>
        {label} {optional && <span style={{ textTransform: 'none' }}>(optional)</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
      />
      {error ? (
        <span className="field-error" id={`${id}-error`}>{error}</span>
      ) : hint ? (
        <span className="field-hint" id={`${id}-hint`}>{hint}</span>
      ) : null}
    </div>
  )
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = 'Select or leave blank',
  optional,
  error,
  hint,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly string[]
  placeholder?: string
  optional?: boolean
  error?: string
  hint?: string
}) {
  return (
    <div className="field qb-field">
      <label className="field-label" htmlFor={id}>
        {label} {optional && <span style={{ textTransform: 'none' }}>(optional)</span>}
      </label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      {error ? (
        <span className="field-error">{error}</span>
      ) : hint ? (
        <span className="field-hint">{hint}</span>
      ) : null}
    </div>
  )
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
    const match = SERVICE_CHOICES.find((s) => s.label === service)
    return {
      ...base,
      services: base.services.length ? base.services : match ? [match.id] : base.services,
      description: base.description || (project ? `Reference: a project similar to ${project}.` : ''),
    }
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const [sent, setSent] = useState<{ ref: string; files: number } | null>(null)

  const has = (id: string) => draft.services.includes(id)
  const wantsAcoustics = has('acoustics') || has('unsure')
  const wantsInterior = has('interior-design') || has('unsure')
  const wantsJoinery = has('joinery') || has('unsure')
  const wantsConstruction = has('construction') || has('unsure')

  // autosave the draft so nothing is lost on an accidental reload
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
    } catch {
      /* demo mode: storage may be unavailable; the wizard keeps working in memory */
    }
  }, [draft])

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }))
    setErrors((x) => {
      if (!x[key as string]) return x
      const next = { ...x }
      delete next[key as string]
      return next
    })
  }

  const toggleService = (id: string) => {
    setDraft((d) => ({
      ...d,
      services: d.services.includes(id) ? d.services.filter((s) => s !== id) : [...d.services, id],
    }))
    setErrors((x) => ({ ...x, services: '' }))
  }

  const toggleJoinery = (item: string) => {
    setDraft((d) => ({
      ...d,
      joineryItems: d.joineryItems.includes(item)
        ? d.joineryItems.filter((s) => s !== item)
        : [...d.joineryItems, item],
    }))
  }

  const stepValid = (i: number): Record<string, string> => {
    const e: Record<string, string> = {}
    if (i === 0) {
      if (!draft.propertyType) e.propertyType = 'Choose the closest match for the project.'
      if (draft.propertyType === 'other' && !draft.otherType.trim()) e.otherType = 'Describe the project in a few words.'
    }
    if (i === 1 && draft.services.length === 0) e.services = 'Choose at least one line — or "Not sure yet".'
    if (i === 2) {
      if (draft.description.trim().length < 15)
        e.description = 'Describe the project in a sentence or two — what the space is and what is wrong or missing.'
      if (wantsAcoustics && !draft.acousticEnvironment) e.acousticEnvironment = 'Which environment is the room in?'
      if (wantsAcoustics && !draft.acousticProblem) e.acousticProblem = 'Pick the closest description of the acoustic problem.'
      if (wantsInterior && !draft.interiorSpace.trim()) e.interiorSpace = 'What type of space is it?'
      if (wantsJoinery && draft.joineryItems.length === 0) e.joineryItems = 'Pick at least one item, or "Other".'
      if (wantsConstruction && !draft.constructionScope) e.constructionScope = 'Pick the closest scope.'
    }
    if (i === 3 && !draft.location.trim()) e.location = 'Where is the project? A town or area is enough.'
    if (i === 4) {
      if (!draft.budget) e.budget = 'Pick an approximate range — it shapes the plan, not the price.'
      if (!draft.timeline) e.timeline = 'Pick when you would like to start.'
    }
    if (i === 6) {
      if (!draft.name.trim()) e.name = 'Write the name we should reply to.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) e.email = 'Write an email address with an @, like name@example.com.'
    }
    return e
  }

  const firstErrorStep = (found: Record<string, string>): number => {
    const order: [string, number][] = [
      ['propertyType', 0], ['otherType', 0],
      ['services', 1],
      ['description', 2], ['acousticEnvironment', 2], ['acousticProblem', 2], ['interiorSpace', 2], ['joineryItems', 2], ['constructionScope', 2],
      ['location', 3],
      ['budget', 4], ['timeline', 4],
      ['name', 6], ['email', 6],
    ]
    for (const [key, index] of order) if (found[key]) return index
    return 0
  }

  const next = () => {
    const found = stepValid(step)
    setErrors(found)
    if (Object.keys(found).length) {
      setFormError('Please complete the highlighted fields before continuing.')
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]')
      first?.focus()
      return
    }
    setFormError(null)
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const back = () => {
    setErrors({})
    setFormError(null)
    setStep((s) => Math.max(s - 1, 0))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goTo = (target: number) => {
    if (target > step) return
    setErrors({})
    setFormError(null)
    setStep(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /* ---------- files ---------- */

  const addFiles = (list: FileList | File[] | null) => {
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
    setFileError(rejected.length ? rejected.join(' · ') : null)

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

  const onInputFiles = (event: ChangeEvent<HTMLInputElement>) => {
    addFiles(event.target.files)
    event.target.value = ''
  }

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    addFiles(Array.from(event.dataTransfer.files))
  }

  /* ---------- submit ---------- */

  const specRows = (): { label: string; value: string }[] => {
    const rows: { label: string; value: string }[] = []
    if (draft.propertyType === 'other' && draft.otherType) rows.push({ label: 'Project (other)', value: draft.otherType })
    if (wantsAcoustics) {
      rows.push({ label: 'Acoustic environment', value: draft.acousticEnvironment })
      rows.push({ label: 'Acoustic problem', value: draft.acousticProblem })
    }
    if (wantsInterior) rows.push({ label: 'Space type', value: draft.interiorSpace })
    if (wantsJoinery && draft.joineryItems.length) rows.push({ label: 'Joinery items', value: draft.joineryItems.join(', ') })
    if (wantsConstruction) rows.push({ label: 'Construction scope', value: draft.constructionScope })
    if (draft.liveBuilding) rows.push({ label: 'Building stays operational', value: draft.liveBuilding })
    return rows.filter((r) => r.value)
  }

  const submit = async () => {
    const all: Record<string, string> = {}
    for (let i = 0; i < STEPS.length; i += 1) Object.assign(all, stepValid(i))
    if (Object.keys(all).length) {
      setErrors(all)
      setStep(firstErrorStep(all))
      setFormError('Please correct the highlighted fields before sending your brief.')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const row = await store.create({
      source: 'brief-builder',
      service: draft.services.map(labelFor).join(' + '),
      description: draft.description,
      propertyType: draft.propertyType === 'other' ? `Other: ${draft.otherType}` : (PROPERTY_TYPES.find((p) => p.id === draft.propertyType)?.label ?? draft.propertyType),
      location: draft.location,
      budget: draft.budget,
      timeline: draft.timeline,
      contact: { name: draft.name, email: draft.email, phone: draft.phone || undefined },
      files: draft.files,
      specs: specRows(),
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

  /* ---------- summary rows ---------- */

  const summaryRows: { label: string; value: string; step: number }[] = [
    { label: 'Project type', value: draft.propertyType ? (draft.propertyType === 'other' ? draft.otherType || 'Other…' : PROPERTY_TYPES.find((p) => p.id === draft.propertyType)?.label ?? '') : '', step: 0 },
    { label: 'Services', value: draft.services.map(labelFor).join(', '), step: 1 },
    { label: 'Description', value: draft.description, step: 2 },
    ...(wantsAcoustics
      ? [
          { label: 'Environment', value: draft.acousticEnvironment, step: 2 },
          { label: 'Acoustic problem', value: draft.acousticProblem, step: 2 },
        ]
      : []),
    ...(wantsInterior ? [{ label: 'Space type', value: draft.interiorSpace, step: 2 }] : []),
    ...(wantsJoinery ? [{ label: 'Joinery items', value: draft.joineryItems.join(', '), step: 2 }] : []),
    ...(wantsConstruction ? [{ label: 'Scope', value: draft.constructionScope, step: 2 }] : []),
    ...(draft.liveBuilding ? [{ label: 'Live building', value: draft.liveBuilding, step: 2 }] : []),
    { label: 'Location', value: draft.location, step: 3 },
    { label: 'Budget', value: draft.budget, step: 4 },
    { label: 'Timeline', value: draft.timeline, step: 4 },
    { label: 'Name', value: draft.name, step: 6 },
    { label: 'Email', value: draft.email, step: 6 },
  ]

  return (
    <>
      <Seo
        title="Project brief builder — start a measured enquiry | Neo Acoustic & Interiors"
        description="A guided brief: project type, services, specifications, location, budget and timeline, references and contact — reviewed before it is saved as an enquiry."
        path="/brief"
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Project brief' }]}
        label="Enquiries / project intake"
        title="Start your project"
        lead="Answer what you know in guided steps. Everything is reviewed with you before it is saved — and the draft survives an accidental reload."
        aside={[
          { label: 'Steps', value: String(STEPS.length).padStart(2, '0') },
          { label: 'Then', value: 'Site visit & test' },
          { label: 'You approve', value: 'Costed plan' },
        ]}
      />

      <section className="section-sm">
        <div className="container">
          {sent ? (
            <div className="qb-success" style={{ maxWidth: 720 }}>
              <CheckCircle2 size={30} aria-hidden="true" />
              <h2>Reference {sent.ref}</h2>
              <p className="lead" style={{ color: 'var(--ink)' }}>
                Your brief is stored in this browser{sent.files ? ` with ${sent.files} reference file(s) noted` : ''}{' '}
                and would appear in the company’s enquiry workspace in production. Nothing has been sent to Neo
                Acoustic &amp; Interiors by this site.
              </p>
              <div className="qb-success-actions" style={{ width: '100%' }}>
                <Link className="btn btn-signal" to="/studio">
                  Open the demo workspace
                  <span className="btn-icon">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </Link>
                <a className="btn btn-outline" href={`https://wa.me/${company.whatsapp}`}>
                  Send it on WhatsApp now
                  <span className="btn-icon">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          ) : (
            <>
              <nav className="qb-progress" aria-label="Brief builder progress">
                {STEPS.map((label, index) => (
                  <button
                    type="button"
                    key={label}
                    className={`qb-progress-step${index === step ? ' is-current' : ''}${index < step ? ' is-complete' : ''}`}
                    aria-current={index === step ? 'step' : undefined}
                    disabled={index > step}
                    onClick={() => goTo(index)}
                  >
                    <span className="qb-progress-num">
                      {index < step ? <Check size={14} aria-hidden="true" /> : String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{STEP_LABELS[label] ?? label}</span>
                  </button>
                ))}
              </nav>

              <div className="qb-layout">
                <div className="qb-main">
                  <div className="qb-panel">
                    {(formError) && (
                      <p className="qb-validation-summary" role="alert">{formError}</p>
                    )}

                    {/* ---------- Step 1: project type ---------- */}
                    {step === 0 && (
                      <div key={step} className="qb-step">
                        <span className="mono-label">Step 01 / project type</span>
                        <h2>What kind of project is this?</h2>
                        <p className="qb-intro">Choose the closest match. It shapes the questions that follow.</p>
                        <div className="qb-type-grid" role="radiogroup" aria-label="Project type">
                          {PROPERTY_TYPES.map((type) => (
                            <label
                              key={type.id}
                              className={`qb-type-card${draft.propertyType === type.id ? ' is-selected' : ''}`}
                            >
                              <input
                                type="radio"
                                name="propertyType"
                                value={type.id}
                                checked={draft.propertyType === type.id}
                                onChange={() => update('propertyType', type.id)}
                                aria-invalid={!!errors.propertyType}
                              />
                              <span className="qb-type-name">{type.label}</span>
                              <span className="qb-type-desc">{type.desc}</span>
                            </label>
                          ))}
                        </div>
                        {errors.propertyType && <p className="field-error" style={{ marginTop: 12 }}>{errors.propertyType}</p>}
                        {draft.propertyType === 'other' && (
                          <div className="field qb-field" style={{ marginTop: 20 }}>
                            <label className="field-label" htmlFor="qb-other">Describe your project</label>
                            <input
                              id="qb-other"
                              value={draft.otherType}
                              onChange={(e) => update('otherType', e.target.value)}
                              placeholder="e.g. a recording booth in a live music venue"
                              aria-invalid={!!errors.otherType}
                            />
                            {errors.otherType && <span className="field-error">{errors.otherType}</span>}
                          </div>
                        )}
                      </div>
                    )}

                    {/* ---------- Step 2: services ---------- */}
                    {step === 1 && (
                      <div key={step} className="qb-step">
                        <span className="mono-label">Step 02 / services</span>
                        <h2>Which lines do you need?</h2>
                        <p className="qb-intro">
                          Choose every line that applies — projects often combine two or three. If nothing fits yet,
                          choose “Not sure yet” and describe the problem in the next step.
                        </p>
                        <div className="qb-type-grid" role="group" aria-label="Services required">
                          {SERVICE_CHOICES.map((choice) => (
                            <label
                              key={choice.id}
                              className={`qb-type-card${has(choice.id) ? ' is-selected' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={has(choice.id)}
                                onChange={() => toggleService(choice.id)}
                                aria-invalid={!!errors.services}
                              />
                              <span className="qb-type-name">{choice.label}</span>
                              <span className="qb-type-desc">{choice.desc}</span>
                            </label>
                          ))}
                        </div>
                        {errors.services && <p className="field-error" style={{ marginTop: 12 }}>{errors.services}</p>}
                      </div>
                    )}

                    {/* ---------- Step 3: specifications (conditional) ---------- */}
                    {step === 2 && (
                      <div key={step} className="qb-step">
                        <span className="mono-label">Step 03 / specifications</span>
                        <h2>Describe the work</h2>
                        <p className="qb-intro">
                          Plain words are fine. The questions below adapt to the lines you chose.
                        </p>
                        <div className="qb-fields">
                          <div className="field qb-field qb-field-wide">
                            <label className="field-label" htmlFor="qb-desc">Describe the project</label>
                            <textarea
                              id="qb-desc"
                              rows={5}
                              value={draft.description}
                              onChange={(e) => update('description', e.target.value)}
                              aria-invalid={!!errors.description}
                              aria-describedby="qb-desc-hint"
                              placeholder="e.g. Open-plan floor above a restaurant; conversation carries across the desks."
                            />
                            {errors.description ? (
                              <span className="field-error">{errors.description}</span>
                            ) : (
                              <span className="field-hint" id="qb-desc-hint">
                                What the space is, and what is wrong or missing.
                              </span>
                            )}
                          </div>

                          {wantsAcoustics && (
                            <>
                              <SelectField
                                id="qb-env"
                                label="Acoustic environment"
                                value={draft.acousticEnvironment}
                                onChange={(v) => update('acousticEnvironment', v)}
                                options={ACOUSTIC_ENVIRONMENTS}
                                placeholder="Choose the environment"
                                error={errors.acousticEnvironment}
                              />
                              <SelectField
                                id="qb-problem"
                                label="The acoustic problem"
                                value={draft.acousticProblem}
                                onChange={(v) => update('acousticProblem', v)}
                                options={ACOUSTIC_PROBLEMS}
                                placeholder="Choose the closest problem"
                                error={errors.acousticProblem}
                              />
                            </>
                          )}

                          {wantsInterior && (
                            <TextField
                              id="qb-space"
                              label="Type of space"
                              value={draft.interiorSpace}
                              onChange={(v) => update('interiorSpace', v)}
                              error={errors.interiorSpace}
                              placeholder="e.g. two-storey townhouse, ground floor"
                            />
                          )}

                          {wantsJoinery && (
                            <fieldset className="qb-field-wide">
                              <span className="fieldset-title">Joinery items required</span>
                              <div className="chip-row">
                                {JOINERY_ITEMS.map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    className={`chip${draft.joineryItems.includes(item) ? ' is-active' : ''}`}
                                    aria-pressed={draft.joineryItems.includes(item)}
                                    onClick={() => toggleJoinery(item)}
                                  >
                                    {item}
                                  </button>
                                ))}
                              </div>
                              {errors.joineryItems && <span className="field-error" style={{ marginTop: 8 }}>{errors.joineryItems}</span>}
                            </fieldset>
                          )}

                          {wantsConstruction && (
                            <SelectField
                              id="qb-scope"
                              label="Scope of build or renovation"
                              value={draft.constructionScope}
                              onChange={(v) => update('constructionScope', v)}
                              options={CONSTRUCTION_SCOPES}
                              placeholder="Choose the closest scope"
                              error={errors.constructionScope}
                            />
                          )}

                          <SelectField
                            id="qb-live"
                            label="Must the building stay operational during works?"
                            value={draft.liveBuilding}
                            onChange={(v) => update('liveBuilding', v)}
                            options={YES_NO}
                            optional
                          />
                        </div>
                      </div>
                    )}

                    {/* ---------- Step 4: location ---------- */}
                    {step === 3 && (
                      <div key={step} className="qb-step">
                        <span className="mono-label">Step 04 / location</span>
                        <h2>Where is the project?</h2>
                        <p className="qb-intro">Approximate location is enough at this stage. The site visit fixes the rest.</p>
                        <div className="qb-fields">
                          <TextField
                            id="qb-loc"
                            label="Town or area"
                            value={draft.location}
                            onChange={(v) => update('location', v)}
                            error={errors.location}
                            placeholder="e.g. Westlands, Nairobi"
                            hint="A town or area is enough — the site visit fixes the rest."
                          />
                        </div>
                      </div>
                    )}

                    {/* ---------- Step 5: budget & timeline ---------- */}
                    {step === 4 && (
                      <div key={step} className="qb-step">
                        <span className="mono-label">Step 05 / budget &amp; timeline</span>
                        <h2>Range and timing</h2>
                        <p className="qb-intro">
                          For planning only — the costed plan comes after the site visit, and the range shapes the
                          plan, not the price.
                        </p>
                        <fieldset style={{ marginBottom: 28 }}>
                          <span className="fieldset-title">Approximate budget range</span>
                          <div className="qb-type-grid qb-type-grid--3" role="radiogroup" aria-label="Budget range">
                            {BUDGETS.map((b) => (
                              <label key={b} className={`qb-type-card${draft.budget === b ? ' is-selected' : ''}`}>
                                <input
                                  type="radio"
                                  name="budget"
                                  value={b}
                                  checked={draft.budget === b}
                                  onChange={() => update('budget', b)}
                                  aria-invalid={!!errors.budget}
                                />
                                <span className="qb-type-name">{b}</span>
                              </label>
                            ))}
                          </div>
                          {errors.budget && <p className="field-error" style={{ marginTop: 12 }}>{errors.budget}</p>}
                        </fieldset>
                        <fieldset>
                          <span className="fieldset-title">Preferred timeline</span>
                          <div className="qb-type-grid qb-type-grid--3" role="radiogroup" aria-label="Timeline">
                            {TIMELINES.map((t) => (
                              <label key={t} className={`qb-type-card${draft.timeline === t ? ' is-selected' : ''}`}>
                                <input
                                  type="radio"
                                  name="timeline"
                                  value={t}
                                  checked={draft.timeline === t}
                                  onChange={() => update('timeline', t)}
                                  aria-invalid={!!errors.timeline}
                                />
                                <span className="qb-type-name">{t}</span>
                              </label>
                            ))}
                          </div>
                          {errors.timeline && <p className="field-error" style={{ marginTop: 12 }}>{errors.timeline}</p>}
                        </fieldset>
                      </div>
                    )}

                    {/* ---------- Step 6: references ---------- */}
                    {step === 5 && (
                      <div key={step} className="qb-step">
                        <span className="mono-label">Step 06 / references</span>
                        <h2>Add reference files</h2>
                        <p className="qb-intro">
                          Drawings, photos or a brief help before the site visit. Files stay on your device in this
                          demo.
                        </p>
                        <div
                          className={`qb-dropzone${dragging ? ' is-dragging' : ''}`}
                          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                          onDragLeave={() => setDragging(false)}
                          onDrop={onDrop}
                        >
                          <Upload size={22} aria-hidden="true" />
                          <label htmlFor="qb-files" className="qb-upload-label">Choose files</label>
                          <input
                            id="qb-files"
                            type="file"
                            multiple
                            accept=".jpg,.jpeg,.png,.webp,.pdf"
                            onChange={onInputFiles}
                            className="sr-only"
                          />
                          <span>or drag and drop here · JPEG, PNG, WebP, PDF · max 5 MB each · {MAX_FILES} files</span>
                        </div>
                        {fileError && <p className="field-error" style={{ marginTop: 12 }}>{fileError}</p>}
                        {draft.files.length > 0 && (
                          <ul className="qb-file-list">
                            {draft.files.map((f, i) => (
                              <li key={`${f.name}-${i}`}>
                                <span>{f.name}</span>
                                <span className="qb-file-size">
                                  {formatFileSize(f.size)}{f.stored ? '' : ' · noted only (demo size cap)'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setDraft((d) => ({ ...d, files: d.files.filter((_, j) => j !== i) }))}
                                  aria-label={`Remove ${f.name}`}
                                >
                                  <X size={16} aria-hidden="true" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                        <p className="qb-note">
                          Files under 1 MB are kept with the brief in this browser; larger ones are noted by name and
                          size only.
                        </p>
                      </div>
                    )}

                    {/* ---------- Step 7: contact ---------- */}
                    {step === 6 && (
                      <div key={step} className="qb-step">
                        <span className="mono-label">Step 07 / contact</span>
                        <h2>How should we reach you?</h2>
                        <p className="qb-intro">Only what the team needs to discuss the enquiry — nothing else is collected.</p>
                        <div className="qb-fields">
                          <TextField
                            id="qb-name"
                            label="Name"
                            value={draft.name}
                            onChange={(v) => update('name', v)}
                            error={errors.name}
                            placeholder="e.g. Jane Wanjiru"
                          />
                          <TextField
                            id="qb-email"
                            label="Email"
                            value={draft.email}
                            onChange={(v) => update('email', v)}
                            error={errors.email}
                            placeholder="name@company.co.ke"
                            type="email"
                          />
                          <TextField
                            id="qb-phone"
                            label="Phone"
                            value={draft.phone}
                            onChange={(v) => update('phone', v)}
                            optional
                            type="tel"
                            placeholder="Only if you would rather be called than emailed"
                          />
                        </div>
                      </div>
                    )}

                    {/* ---------- Step 8: review ---------- */}
                    {step === 7 && (
                      <div key={step} className="qb-step">
                        <span className="mono-label">Step 08 / review</span>
                        <h2>Review your brief</h2>
                        <p className="qb-intro">Check the details below. You can go back to any step to make changes.</p>
                        <div className="qb-review">
                          <div className="qb-review-head">
                            <h3>Entered information</h3>
                            <button type="button" className="qb-link-btn" onClick={() => goTo(0)}>Edit answers</button>
                          </div>
                          <div className="qb-review-group">
                            <h4>Project</h4>
                            <dl className="qb-summary-list">
                              {summaryRows
                                .filter((r) => r.step <= 4)
                                .map((r) => (
                                  <div key={r.label}>
                                    <dt>{r.label}</dt>
                                    <dd>
                                      {r.value || '—'}
                                      <button type="button" className="qb-edit" onClick={() => goTo(r.step)}>
                                        Edit
                                      </button>
                                    </dd>
                                  </div>
                                ))}
                            </dl>
                          </div>
                          <div className="qb-review-group">
                            <h4>References</h4>
                            {draft.files.length ? (
                              <ul>
                                {draft.files.map((f, i) => (
                                  <li key={`${f.name}-${i}`}>{f.name} ({formatFileSize(f.size)})</li>
                                ))}
                              </ul>
                            ) : (
                              <p style={{ margin: 0, color: 'var(--muted)', fontSize: 'var(--fs-small)' }}>
                                None attached.{' '}
                                <button type="button" className="qb-link-btn" onClick={() => goTo(5)}>Add files</button>
                              </p>
                            )}
                          </div>
                          <div className="qb-review-group">
                            <h4>Contact</h4>
                            <dl className="qb-summary-list">
                              {summaryRows
                                .filter((r) => r.step === 6)
                                .map((r) => (
                                  <div key={r.label}>
                                    <dt>{r.label}</dt>
                                    <dd>
                                      {r.value || '—'}
                                      <button type="button" className="qb-edit" onClick={() => goTo(r.step)}>
                                        Edit
                                      </button>
                                    </dd>
                                  </div>
                                ))}
                            </dl>
                          </div>
                        </div>
                        <div className="qb-submit">
                          <div className="demo-banner" style={{ marginBottom: 18 }}>
                            <Check size={16} aria-hidden="true" />
                            <span>
                              Demo mode: submitting saves this brief in your browser’s storage and mints a reference
                              code. Nothing is transmitted to the company — for a real conversation use WhatsApp or
                              the phone number on the contact page.
                            </span>
                          </div>
                          <button type="button" className="btn btn-signal btn-block" onClick={submit}>
                            Save brief &amp; get reference
                            <span className="btn-icon">
                              <ArrowUpRight size={16} aria-hidden="true" />
                            </span>
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="qb-actions">
                      {step > 0 ? (
                        <button type="button" className="btn btn-outline" onClick={back}>
                          <span className="btn-icon">
                            <ArrowLeft size={16} aria-hidden="true" />
                          </span>
                          Back
                        </button>
                      ) : (
                        <span />
                      )}
                      {step < STEPS.length - 1 && (
                        <button type="button" className="btn btn-signal" onClick={next}>
                          Continue
                          <span className="btn-icon">
                            <ArrowRight size={16} aria-hidden="true" />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <aside className="qb-summary-panel" aria-label="Live brief summary">
                  <span className="mono-label">Live summary</span>
                  <h3>Your brief</h3>
                  <dl className="qb-summary-list">
                    {summaryRows.map((r) => (
                      <div key={r.label}>
                        <dt>{r.label}</dt>
                        <dd>{r.value || '—'}</dd>
                      </div>
                    ))}
                    {draft.files.length > 0 && (
                      <div>
                        <dt>References</dt>
                        <dd>{draft.files.length} file(s)</dd>
                      </div>
                    )}
                  </dl>
                  <p className="qb-note">Saved in this browser only. Nothing is sent by this site.</p>
                </aside>
              </div>

              <details className="qb-summary-mobile">
                <summary>View brief summary</summary>
                <dl className="qb-summary-list">
                  {summaryRows.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd>{r.value || '—'}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            </>
          )}
        </div>
      </section>
    </>
  )
}