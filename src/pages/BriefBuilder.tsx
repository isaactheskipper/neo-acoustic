import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BedDouble,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Church,
  Compass,
  GraduationCap,
  Hammer,
  HardHat,
  Home,
  PenLine,
  Store,
  Upload,
  X,
  type LucideIcon,
} from 'lucide-react'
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
  STEP_TITLES,
  STORE_BYTES,
  TIMELINES,
  YES_NO,
} from '../data/briefBuilder'

const DRAFT_KEY = 'nai-brief-draft-v2'

/* Quiet architectural identifiers for the selectable options — one glyph per
   line of work, drawn in the bronze accent, never decorative filler. */
const TYPE_ICONS: Record<string, LucideIcon> = {
  office: Building2,
  residential: Home,
  school: GraduationCap,
  hospitality: BedDouble,
  worship: Church,
  retail: Store,
  other: Compass,
}

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'interior-design': PenLine,
  acoustics: AudioLines,
  joinery: Hammer,
  construction: HardHat,
  unsure: Compass,
}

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

function hasDraftContent(d: Draft): boolean {
  return (Object.keys(d) as (keyof Draft)[]).some((key) => {
    const value = d[key]
    return Array.isArray(value) ? value.length > 0 : value.trim().length > 0
  })
}

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

function labelFor(id: string): string {
  return SERVICE_CHOICES.find((s) => s.id === id)?.label ?? id
}

const pad2 = (n: number): string => String(n).padStart(2, '0')

function hasService(d: Draft, id: string): boolean {
  return id === 'unsure' ? d.services.includes('unsure') : d.services.includes(id)
}

function wantsAcousticsIn(d: Draft): boolean {
  return hasService(d, 'acoustics') || hasService(d, 'unsure')
}

function wantsInteriorIn(d: Draft): boolean {
  return hasService(d, 'interior-design') || hasService(d, 'unsure')
}

function wantsJoineryIn(d: Draft): boolean {
  return hasService(d, 'joinery') || hasService(d, 'unsure')
}

function wantsConstructionIn(d: Draft): boolean {
  return hasService(d, 'construction') || hasService(d, 'unsure')
}

/* Every conditional answer is captured once, against the same draft snapshot
   that is stored and handed to WhatsApp on a successful submission. */
function specRowsFor(d: Draft): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = []
  const acoustics = wantsAcousticsIn(d)
  const interior = wantsInteriorIn(d)
  const joinery = wantsJoineryIn(d)
  const construction = wantsConstructionIn(d)
  if (d.propertyType === 'other' && d.otherType) rows.push({ label: 'Project (other)', value: d.otherType })
  if (acoustics) {
    rows.push({ label: 'Acoustic environment', value: d.acousticEnvironment })
    rows.push({ label: 'Acoustic problem', value: d.acousticProblem })
  }
  if (interior) rows.push({ label: 'Space type', value: d.interiorSpace })
  if (joinery && d.joineryItems.length) rows.push({ label: 'Joinery items', value: d.joineryItems.join(', ') })
  if (construction) rows.push({ label: 'Construction scope', value: d.constructionScope })
  if (d.liveBuilding) rows.push({ label: 'Building stays operational', value: d.liveBuilding })
  return rows.filter((r) => r.value)
}

function displayPropertyType(d: Draft): string {
  if (d.propertyType === 'other') return `Other: ${d.otherType}`
  return PROPERTY_TYPES.find((p) => p.id === d.propertyType)?.label ?? d.propertyType
}

function whatsappHrefFor(ref: string, d: Draft): string {
  const lines = [
    `Hello Neo Acoustic & Interiors, I saved a project brief (reference ${ref}) in the demo site and would like to discuss it.`,
    '',
    `Project type: ${displayPropertyType(d)}`,
    `Services: ${d.services.map(labelFor).join(', ')}`,
    `Description: ${d.description}`,
  ]
  for (const row of specRowsFor(d)) lines.push(`${row.label}: ${row.value}`)
  lines.push(`Location: ${d.location}`, `Budget: ${d.budget}`, `Timeline: ${d.timeline}`, `Name: ${d.name}`, `Email: ${d.email}`)
  if (d.phone) lines.push(`Phone: ${d.phone}`)
  if (d.files.length) {
    lines.push(`Reference files noted: ${d.files.map((f) => `${f.name} (${formatFileSize(f.size)})`).join(', ')}`)
  }
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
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
  autoComplete,
  inputMode,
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
  autoComplete?: string
  inputMode?: 'text' | 'email' | 'tel' | 'numeric' | 'search' | 'url' | 'none' | 'decimal'
}) {
  const errorId = error ? `${id}-error` : undefined
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined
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
        aria-describedby={describedBy}
        autoComplete={autoComplete}
        inputMode={inputMode}
      />
      {hint && (
        <span className="field-hint" id={hintId}>{hint}</span>
      )}
      {error && (
        <span className="field-error" id={errorId} role="alert">{error}</span>
      )}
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
  const errorId = error ? `${id}-error` : undefined
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined
  return (
    <div className="field qb-field">
      <label className="field-label" htmlFor={id}>
        {label} {optional && <span style={{ textTransform: 'none' }}>(optional)</span>}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      {hint && (
        <span className="field-hint" id={hintId}>{hint}</span>
      )}
      {error && (
        <span className="field-error" id={errorId} role="alert">{error}</span>
      )}
    </div>
  )
}

/* The specification sheet groups the same rows the way a prepared brief
   would be filed: project, specification, ground & budget, contact.
   Rendered on the sticky desktop sheet and the collapsible mobile sheet. */
function SpecSheet({
  groups,
  files,
}: {
  groups: { title: string; rows: { label: string; value: string; step: number }[] }[]
  files: number
}) {
  return (
    <div className="qb-spec-sheet">
      {groups.map((group) => (
        <div className="qb-spec-group" key={group.title}>
          <h4>{group.title}</h4>
          <dl className="qb-spec-list">
            {group.rows.map((r) => (
              <div key={r.label} className={r.value ? 'is-done' : 'is-pending'}>
                <dt>{r.label}</dt>
                <dd>
                  {r.value || (
                    <span className="qb-pending">
                      Pending<span className="qb-pending-step">step {pad2(r.step + 1)}</span>
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <div className="qb-spec-group">
        <h4>References</h4>
        <dl className="qb-spec-list">
          <div className={files ? 'is-done' : 'is-pending'}>
            <dt>Attached files</dt>
            <dd>
              {files ? (
                `${files} file${files > 1 ? 's' : ''}`
              ) : (
                <span className="qb-pending">
                  None<span className="qb-pending-step">step {pad2(6)}</span>
                </span>
              )}
            </dd>
          </div>
        </dl>
      </div>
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
  const [sent, setSent] = useState<{ ref: string; files: number; waHref: string } | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [focusRequest, setFocusRequest] = useState<{ kind: 'step' | 'error' | 'success' } | null>(null)

  const stepRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const skipAutosaveRef = useRef(false)

  const has = (id: string) => draft.services.includes(id)
  const wantsAcoustics = has('acoustics') || has('unsure')
  const wantsInterior = has('interior-design') || has('unsure')
  const wantsJoinery = has('joinery') || has('unsure')
  const wantsConstruction = has('construction') || has('unsure')

  // Autosave the draft so nothing is lost on an accidental reload. A
  // successful submission sets skipAutosaveRef first: the cleared draft must
  // not be written back to storage as an empty record. A pristine (or fully
  // cleared) draft removes the key, so a clean reload stays clean.
  useEffect(() => {
    if (skipAutosaveRef.current) {
      skipAutosaveRef.current = false
      return
    }
    try {
      if (hasDraftContent(draft)) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
      } else {
        localStorage.removeItem(DRAFT_KEY)
      }
      queueMicrotask(() => setSaveError((previous) => (previous ? null : previous)))
    } catch {
      queueMicrotask(() =>
        setSaveError(
          'This browser could not autosave your draft. Your answers stay on this page, but reloading may lose them — check browser storage or private-mode settings.',
        ),
      )
    }
  }, [draft])

  /* All navigation and validation run through this post-render manager:
     one effect scrolls or focuses after React has committed the new step
     and its errors, never before. */
  useEffect(() => {
    if (!focusRequest) return
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const behavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth'

    if (focusRequest.kind === 'success') {
      const panel = successRef.current
      if (!panel) return
      panel.scrollIntoView({ behavior, block: 'start' })
      panel.focus({ preventScroll: true })
      return
    }

    const current = stepRef.current
    if (!current) return

    if (focusRequest.kind === 'step') {
      current.scrollIntoView({ behavior, block: 'start' })
      const heading = current.querySelector<HTMLElement>('.qb-step-head h2')
      heading?.focus({ preventScroll: true })
      return
    }

    const invalid = current.querySelector<HTMLElement>('[aria-invalid="true"]')
    if (!invalid) return
    invalid.focus({ preventScroll: true })
    const target =
      invalid.closest<HTMLElement>('.qb-type-card, .qb-check-chip') ??
      invalid.closest<HTMLElement>('.qb-field, fieldset') ??
      invalid
    target.scrollIntoView({ behavior, block: 'center' })
  }, [focusRequest])

  const clearError = (key: string) => {
    setErrors((previous) => {
      if (!(key in previous)) return previous
      const next = { ...previous }
      delete next[key]
      return next
    })
  }

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }))
    clearError(key as string)
    setFormError(null)
    setSubmitError(null)
  }

  const toggleService = (id: string) => {
    setDraft((d) => ({
      ...d,
      services: d.services.includes(id) ? d.services.filter((s) => s !== id) : [...d.services, id],
    }))
    clearError('services')
    setFormError(null)
    setSubmitError(null)
  }

  const toggleJoinery = (item: string) => {
    setDraft((d) => ({
      ...d,
      joineryItems: d.joineryItems.includes(item)
        ? d.joineryItems.filter((s) => s !== item)
        : [...d.joineryItems, item],
    }))
    clearError('joineryItems')
    setFormError(null)
    setSubmitError(null)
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
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim()))
        e.email = 'Write an email address with an @, like name@example.com.'
    }
    return e
  }

  /* Source order mirrors the rendered steps, including the budget and
     timeline group on step 5 (index 4) and contact fields. */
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
      setFocusRequest({ kind: 'error' })
      return
    }
    setFormError(null)
    setSubmitError(null)
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
    setFocusRequest({ kind: 'step' })
  }

  const back = () => {
    setErrors({})
    setFormError(null)
    setSubmitError(null)
    setStep((s) => Math.max(s - 1, 0))
    setFocusRequest({ kind: 'step' })
  }

  const goTo = (target: number) => {
    if (target > step) return
    setErrors({})
    setFormError(null)
    setSubmitError(null)
    setStep(target)
    setFocusRequest({ kind: 'step' })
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
        reader.onerror = () => {
          setFileError(`${file.name}: this browser could not read the file.`)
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

  const submit = async () => {
    if (submitting) return
    const all: Record<string, string> = {}
    for (let i = 0; i < STEPS.length; i += 1) Object.assign(all, stepValid(i))
    if (Object.keys(all).length) {
      setErrors(all)
      setStep(firstErrorStep(all))
      setFormError('Please correct the highlighted fields before sending your brief.')
      setSubmitError(null)
      setFocusRequest({ kind: 'error' })
      return
    }

    const snapshot: Draft = {
      ...draft,
      services: [...draft.services],
      joineryItems: [...draft.joineryItems],
      files: [...draft.files],
    }
    const specs = specRowsFor(snapshot)

    setSubmitting(true)
    setSubmitError(null)
    try {
      const row = await store.create({
        source: 'brief-builder',
        service: snapshot.services.map(labelFor).join(' + '),
        description: snapshot.description,
        propertyType: displayPropertyType(snapshot),
        location: snapshot.location,
        budget: snapshot.budget,
        timeline: snapshot.timeline,
        contact: { name: snapshot.name, email: snapshot.email, phone: snapshot.phone || undefined },
        files: snapshot.files,
        specs,
      })
      const waHref = whatsappHrefFor(row.ref, snapshot)
      setSent({ ref: row.ref, files: snapshot.files.length, waHref })
      setErrors({})
      setFormError(null)
      setFileError(null)
      setDragging(false)
      try {
        localStorage.removeItem(DRAFT_KEY)
      } catch {
        /* the saved enquiry is already complete; clearing the draft is best effort */
      }
      skipAutosaveRef.current = true
      setDraft(emptyDraft)
      setSubmitting(false)
      setFocusRequest({ kind: 'success' })
    } catch {
      setSubmitting(false)
      setSubmitError(
        'Your brief could not be saved in this browser — storage is unavailable or full. Nothing was sent, and your answers are still here; free some space or use WhatsApp/phone to contact Neo directly, then try again.',
      )
    }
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
    ...(draft.phone ? [{ label: 'Phone', value: draft.phone, step: 6 }] : []),
  ]

  /* The specification sheet groups the same rows the way a prepared brief
     would be filed: project, specification, ground & budget, contact. */
  const specGroups: { title: string; rows: { label: string; value: string; step: number }[] }[] = [
    { title: 'Project', rows: summaryRows.filter((r) => r.step <= 1) },
    { title: 'Specification', rows: summaryRows.filter((r) => r.step === 2) },
    { title: 'Ground & budget', rows: summaryRows.filter((r) => r.step === 3 || r.step === 4) },
    { title: 'Contact', rows: summaryRows.filter((r) => r.step === 6) },
  ]

  const completedSteps = step /* every step before the current one is validated */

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

      <section className="section-sm qb-section">
        <div className="container">
          {sent ? (
            <div
              className="qb-success"
              ref={successRef}
              tabIndex={-1}
              role="status"
              aria-labelledby="qb-success-title"
            >
              <CheckCircle2 size={30} aria-hidden="true" />
              <span className="mono-label">Brief saved</span>
              <h2 id="qb-success-title">Reference {sent.ref}</h2>
              <p className="lead">
                Your brief is stored in this browser{sent.files ? ` with ${sent.files} reference file(s) noted` : ''}{' '}
                and would appear in the company’s enquiry workspace in production. Nothing has been sent to Neo
                Acoustic &amp; Interiors by this site — use WhatsApp below if you want to send it yourself.
              </p>
              <div className="qb-success-actions">
                <Link className="btn btn-detail" to="/studio">
                  Open the demo workspace
                  <span className="btn-detail-icon" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
                <a
                  className="btn btn-outline"
                  href={sent.waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send it on WhatsApp now
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* Desktop progress rail: numbered stops on a hairline, completed
                  in bronze, current ringed, upcoming quiet. */}
              <nav className="qb-rail" aria-label="Brief builder progress">
                <ol>
                  {STEPS.map((label, index) => (
                    <li
                      key={label}
                      className={`${index === step ? 'is-current' : ''}${index < step ? 'is-complete' : ''}`}
                    >
                      <button
                        type="button"
                        disabled={index > step}
                        aria-current={index === step ? 'step' : undefined}
                        onClick={() => goTo(index)}
                      >
                        <span className="qb-rail-num" aria-hidden="true">
                          {index < step ? <Check size={13} strokeWidth={2.4} /> : pad2(index + 1)}
                        </span>
                        <span className="qb-rail-label">{STEP_TITLES[index]}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>

              {/* Mobile progress header: step count, current title, hairline meter */}
              <div className="qb-mobile-head">
                <div className="qb-mobile-head-row">
                  <span className="qb-mobile-step">
                    Step {pad2(step + 1)} / {pad2(STEPS.length)}
                  </span>
                  <span className="qb-mobile-title">{STEP_TITLES[step]}</span>
                </div>
                <div
                  className="qb-mobile-bar"
                  role="progressbar"
                  aria-label="Brief progress"
                  aria-valuenow={step + 1}
                  aria-valuemin={1}
                  aria-valuemax={STEPS.length}
                >
                  <span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
                </div>
              </div>

              <div className="qb-layout">
                <div className="qb-main">
                  <div className="qb-panel texture-stone">
                    {formError && (
                      <p className="qb-validation-summary" role="alert">{formError}</p>
                    )}
                    {saveError && (
                      <p className="qb-save-warning" role="status">{saveError}</p>
                    )}

                    {/* ---------- Step 1: project type ---------- */}
                    {step === 0 && (
                      <div key={step} className="qb-step" ref={stepRef}>
                        <header className="qb-step-head">
                          <span className="mono-label">
                            Step {pad2(step + 1)} / {pad2(STEPS.length)} — {STEP_TITLES[step]}
                          </span>
                          <h2 tabIndex={-1}>What kind of project is this?</h2>
                          <p className="qb-intro">Choose the closest match. It shapes the questions that follow.</p>
                        </header>
                        <fieldset
                          className="qb-fieldset"
                          aria-describedby={errors.propertyType ? 'qb-property-error' : undefined}
                        >
                          <legend className="fieldset-title">Project type</legend>
                          <div className="qb-type-grid">
                            {PROPERTY_TYPES.map((type) => {
                              const Icon = TYPE_ICONS[type.id] ?? Compass
                              return (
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
                                    aria-describedby={errors.propertyType ? 'qb-property-error' : undefined}
                                  />
                                  <span className="qb-type-icon" aria-hidden="true">
                                    <Icon size={17} strokeWidth={1.7} />
                                  </span>
                                  <span className="qb-type-name">{type.label}</span>
                                  <span className="qb-type-desc">{type.desc}</span>
                                  <span className="qb-type-check" aria-hidden="true">
                                    <Check size={12} strokeWidth={2.6} />
                                  </span>
                                </label>
                              )
                            })}
                          </div>
                          {errors.propertyType && (
                            <p className="field-error" id="qb-property-error" role="alert">
                              {errors.propertyType}
                            </p>
                          )}
                        </fieldset>
                        {draft.propertyType === 'other' && (
                          <div className="qb-other-field">
                            <TextField
                              id="qb-other"
                              label="Describe your project"
                              value={draft.otherType}
                              onChange={(v) => update('otherType', v)}
                              error={errors.otherType}
                              placeholder="e.g. a recording booth in a live music venue"
                              autoComplete="off"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {/* ---------- Step 2: services ---------- */}
                    {step === 1 && (
                      <div key={step} className="qb-step" ref={stepRef}>
                        <header className="qb-step-head">
                          <span className="mono-label">
                            Step {pad2(step + 1)} / {pad2(STEPS.length)} — {STEP_TITLES[step]}
                          </span>
                          <h2 tabIndex={-1}>Which lines do you need?</h2>
                          <p className="qb-intro">
                            Choose every line that applies — projects often combine two or three. If nothing fits yet,
                            choose “Not sure yet” and describe the problem in the next step.
                          </p>
                        </header>
                        <fieldset
                          className="qb-fieldset"
                          aria-describedby={errors.services ? 'qb-services-error' : undefined}
                        >
                          <legend className="fieldset-title">Services required</legend>
                          <div className="qb-type-grid">
                            {SERVICE_CHOICES.map((choice) => {
                              const Icon = SERVICE_ICONS[choice.id] ?? Compass
                              return (
                                <label
                                  key={choice.id}
                                  className={`qb-type-card${has(choice.id) ? ' is-selected' : ''}`}
                                >
                                  <input
                                    type="checkbox"
                                    name="services"
                                    value={choice.id}
                                    checked={has(choice.id)}
                                    onChange={() => toggleService(choice.id)}
                                    aria-invalid={!!errors.services}
                                    aria-describedby={errors.services ? 'qb-services-error' : undefined}
                                  />
                                  <span className="qb-type-icon" aria-hidden="true">
                                    <Icon size={17} strokeWidth={1.7} />
                                  </span>
                                  <span className="qb-type-name">{choice.label}</span>
                                  <span className="qb-type-desc">{choice.desc}</span>
                                  <span className="qb-type-check" aria-hidden="true">
                                    <Check size={12} strokeWidth={2.6} />
                                  </span>
                                </label>
                              )
                            })}
                          </div>
                          {errors.services && (
                            <p className="field-error" id="qb-services-error" role="alert">
                              {errors.services}
                            </p>
                          )}
                        </fieldset>
                      </div>
                    )}

                    {/* ---------- Step 3: specifications (conditional) ---------- */}
                    {step === 2 && (
                      <div key={step} className="qb-step" ref={stepRef}>
                        <header className="qb-step-head">
                          <span className="mono-label">
                            Step {pad2(step + 1)} / {pad2(STEPS.length)} — {STEP_TITLES[step]}
                          </span>
                          <h2 tabIndex={-1}>Describe the work</h2>
                          <p className="qb-intro">
                            Plain words are fine. The questions below adapt to the lines you chose.
                          </p>
                        </header>
                        <div className="qb-fields">
                          <div className="field qb-field qb-field-wide">
                            <label className="field-label" htmlFor="qb-desc">Describe the project</label>
                            <textarea
                              id="qb-desc"
                              rows={5}
                              value={draft.description}
                              onChange={(e) => update('description', e.target.value)}
                              aria-invalid={!!errors.description}
                              aria-describedby={
                                errors.description ? 'qb-desc-error qb-desc-hint' : 'qb-desc-hint'
                              }
                              placeholder="e.g. Open-plan floor above a restaurant; conversation carries across the desks."
                            />
                            <span className="field-hint" id="qb-desc-hint">
                              What the space is, and what is wrong or missing.
                            </span>
                            {errors.description && (
                              <span className="field-error" id="qb-desc-error" role="alert">
                                {errors.description}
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
                            <fieldset
                              className="qb-field-wide qb-chips"
                              aria-describedby={
                                errors.joineryItems
                                  ? 'qb-joinery-error qb-joinery-hint'
                                  : 'qb-joinery-hint'
                              }
                            >
                              <legend className="fieldset-title">Joinery items required</legend>
                              <p className="field-hint" id="qb-joinery-hint">
                                Choose every item that applies — select more than one if needed.
                              </p>
                              <div className="chip-row">
                                {JOINERY_ITEMS.map((item) => {
                                  const selected = draft.joineryItems.includes(item)
                                  return (
                                    <label
                                      key={item}
                                      className={`chip qb-check-chip${selected ? ' is-selected' : ''}`}
                                    >
                                      <input
                                        type="checkbox"
                                        name="joineryItems"
                                        value={item}
                                        checked={selected}
                                        onChange={() => toggleJoinery(item)}
                                        aria-invalid={!!errors.joineryItems}
                                        aria-describedby={
                                          errors.joineryItems
                                            ? 'qb-joinery-error qb-joinery-hint'
                                            : 'qb-joinery-hint'
                                        }
                                      />
                                      <span className="qb-check-box" aria-hidden="true">
                                        <Check size={12} strokeWidth={2.6} />
                                      </span>
                                      <span>{item}</span>
                                    </label>
                                  )
                                })}
                              </div>
                              {errors.joineryItems && (
                                <p className="field-error" id="qb-joinery-error" role="alert">
                                  {errors.joineryItems}
                                </p>
                              )}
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
                      <div key={step} className="qb-step" ref={stepRef}>
                        <header className="qb-step-head">
                          <span className="mono-label">
                            Step {pad2(step + 1)} / {pad2(STEPS.length)} — {STEP_TITLES[step]}
                          </span>
                          <h2 tabIndex={-1}>Where is the project?</h2>
                          <p className="qb-intro">Approximate location is enough at this stage. The site visit fixes the rest.</p>
                        </header>
                        <div className="qb-fields">
                          <TextField
                            id="qb-loc"
                            label="Town or area"
                            value={draft.location}
                            onChange={(v) => update('location', v)}
                            error={errors.location}
                            placeholder="e.g. Westlands, Nairobi"
                            hint="A town or area is enough — the site visit fixes the rest."
                            autoComplete="address-level2"
                          />
                        </div>
                      </div>
                    )}

                    {/* ---------- Step 5: budget & timeline ---------- */}
                    {step === 4 && (
                      <div key={step} className="qb-step" ref={stepRef}>
                        <header className="qb-step-head">
                          <span className="mono-label">
                            Step {pad2(step + 1)} / {pad2(STEPS.length)} — {STEP_TITLES[step]}
                          </span>
                          <h2 tabIndex={-1}>Range and timing</h2>
                          <p className="qb-intro">
                            For planning only — the costed plan comes after the site visit, and the range shapes the
                            plan, not the price.
                          </p>
                        </header>
                        <fieldset
                          className="qb-budget-fieldset"
                          aria-describedby={errors.budget ? 'qb-budget-error' : undefined}
                        >
                          <legend className="fieldset-title">Approximate budget range</legend>
                          <div className="qb-type-grid qb-type-grid--3">
                            {BUDGETS.map((b) => (
                              <label
                                key={b}
                                className={`qb-type-card qb-type-card--value${draft.budget === b ? ' is-selected' : ''}`}
                              >
                                <input
                                  type="radio"
                                  name="budget"
                                  value={b}
                                  checked={draft.budget === b}
                                  onChange={() => update('budget', b)}
                                  aria-invalid={!!errors.budget}
                                  aria-describedby={errors.budget ? 'qb-budget-error' : undefined}
                                />
                                <span className="qb-type-name">{b}</span>
                                <span className="qb-type-check" aria-hidden="true">
                                  <Check size={12} strokeWidth={2.6} />
                                </span>
                              </label>
                            ))}
                          </div>
                          {errors.budget && (
                            <p className="field-error" id="qb-budget-error" role="alert">
                              {errors.budget}
                            </p>
                          )}
                        </fieldset>
                        <fieldset
                          className="qb-fieldset"
                          aria-describedby={errors.timeline ? 'qb-timeline-error' : undefined}
                        >
                          <legend className="fieldset-title">Preferred timeline</legend>
                          <div className="qb-type-grid qb-type-grid--3">
                            {TIMELINES.map((t) => (
                              <label
                                key={t}
                                className={`qb-type-card qb-type-card--value${draft.timeline === t ? ' is-selected' : ''}`}
                              >
                                <input
                                  type="radio"
                                  name="timeline"
                                  value={t}
                                  checked={draft.timeline === t}
                                  onChange={() => update('timeline', t)}
                                  aria-invalid={!!errors.timeline}
                                  aria-describedby={errors.timeline ? 'qb-timeline-error' : undefined}
                                />
                                <span className="qb-type-name">{t}</span>
                                <span className="qb-type-check" aria-hidden="true">
                                  <Check size={12} strokeWidth={2.6} />
                                </span>
                              </label>
                            ))}
                          </div>
                          {errors.timeline && (
                            <p className="field-error" id="qb-timeline-error" role="alert">
                              {errors.timeline}
                            </p>
                          )}
                        </fieldset>
                      </div>
                    )}

                    {/* ---------- Step 6: references ---------- */}
                    {step === 5 && (
                      <div key={step} className="qb-step" ref={stepRef}>
                        <header className="qb-step-head">
                          <span className="mono-label">
                            Step {pad2(step + 1)} / {pad2(STEPS.length)} — {STEP_TITLES[step]}
                          </span>
                          <h2 tabIndex={-1}>Add reference files</h2>
                          <p className="qb-intro">
                            Drawings, photos or a brief help before the site visit. Files stay on your device in this
                            demo.
                          </p>
                        </header>
                        <div
                          className={`qb-dropzone${dragging ? ' is-dragging' : ''}`}
                          onDragOver={(e) => {
                            e.preventDefault()
                            setDragging(true)
                          }}
                          onDragLeave={() => setDragging(false)}
                          onDrop={onDrop}
                        >
                          <span className="qb-dropzone-icon" aria-hidden="true">
                            <Upload size={20} strokeWidth={1.7} />
                          </span>
                          <button
                            type="button"
                            className="qb-upload-label"
                            onClick={() => fileInputRef.current?.click()}
                            aria-describedby={
                              fileError ? 'qb-file-error qb-dropzone-note' : 'qb-dropzone-note'
                            }
                          >
                            Choose files
                          </button>
                          <input
                            ref={fileInputRef}
                            id="qb-files"
                            type="file"
                            multiple
                            accept=".jpg,.jpeg,.png,.webp,.pdf"
                            onChange={onInputFiles}
                            className="qb-file-input"
                            tabIndex={-1}
                          />
                          <span className="qb-dropzone-note" id="qb-dropzone-note">
                            or drag and drop here · JPEG, PNG, WebP, PDF · max 5 MB each · {MAX_FILES} files
                          </span>
                        </div>
                        <p
                          className="field-error qb-file-error"
                          id="qb-file-error"
                          role="alert"
                          aria-live="assertive"
                        >
                          {fileError ?? ''}
                        </p>
                        {draft.files.length > 0 && (
                          <ul className="qb-file-list">
                            {draft.files.map((f, i) => (
                              <li key={`${f.name}-${i}`}>
                                <span>{f.name}</span>
                                <span className="qb-file-size">
                                  {formatFileSize(f.size)}
                                  {f.stored ? '' : ' · noted only (demo size cap)'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setDraft((d) => ({
                                      ...d,
                                      files: d.files.filter((_, j) => j !== i),
                                    }))
                                    setFileError(null)
                                  }}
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
                      <div key={step} className="qb-step" ref={stepRef}>
                        <header className="qb-step-head">
                          <span className="mono-label">
                            Step {pad2(step + 1)} / {pad2(STEPS.length)} — {STEP_TITLES[step]}
                          </span>
                          <h2 tabIndex={-1}>How should we reach you?</h2>
                          <p className="qb-intro">Only what the team needs to discuss the enquiry — nothing else is collected.</p>
                        </header>
                        <div className="qb-fields">
                          <TextField
                            id="qb-name"
                            label="Name"
                            value={draft.name}
                            onChange={(v) => update('name', v)}
                            error={errors.name}
                            placeholder="e.g. Jane Wanjiru"
                            autoComplete="name"
                          />
                          <TextField
                            id="qb-email"
                            label="Email"
                            value={draft.email}
                            onChange={(v) => update('email', v)}
                            error={errors.email}
                            placeholder="name@company.co.ke"
                            type="email"
                            autoComplete="email"
                            inputMode="email"
                          />
                          <TextField
                            id="qb-phone"
                            label="Phone"
                            value={draft.phone}
                            onChange={(v) => update('phone', v)}
                            optional
                            type="tel"
                            autoComplete="tel"
                            inputMode="tel"
                            placeholder="Only if you would rather be called than emailed"
                          />
                        </div>
                      </div>
                    )}

                    {/* ---------- Step 8: review ---------- */}
                    {step === 7 && (
                      <div key={step} className="qb-step" ref={stepRef}>
                        <header className="qb-step-head">
                          <span className="mono-label">
                            Step {pad2(step + 1)} / {pad2(STEPS.length)} — {STEP_TITLES[step]}
                          </span>
                          <h2 tabIndex={-1}>Review your brief</h2>
                          <p className="qb-intro">Check the details below. You can go back to any step to make changes.</p>
                        </header>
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
                              <p className="qb-review-empty">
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
                          <div className="demo-banner">
                            <Check size={16} aria-hidden="true" />
                            <span>
                              Demo mode: submitting saves this brief in your browser’s storage and mints a reference
                              code. Nothing is transmitted to the company — for a real conversation use WhatsApp or
                              the phone number on the contact page.
                            </span>
                          </div>
                          {submitError && (
                            <p className="qb-validation-summary" id="qb-submit-error" role="alert">
                              {submitError}
                            </p>
                          )}
                          <button
                            type="button"
                            className="btn btn-detail btn-block"
                            onClick={submit}
                            disabled={submitting}
                            aria-busy={submitting}
                          >
                            {submitting ? 'Saving brief…' : 'Save brief & get reference'}
                            <span className="btn-detail-icon" aria-hidden="true">
                              <ArrowUpRight size={16} />
                            </span>
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="qb-actions">
                      {step > 0 ? (
                        <button type="button" className="btn btn-detail btn-detail--quiet" onClick={back}>
                          <span className="btn-detail-icon" aria-hidden="true">
                            <ArrowLeft size={16} />
                          </span>
                          Previous
                        </button>
                      ) : (
                        <span />
                      )}
                      {step < STEPS.length - 1 && (
                        <button type="button" className="btn btn-detail" onClick={next}>
                          Continue
                          <span className="btn-detail-icon" aria-hidden="true">
                            <ArrowRight size={16} />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <aside className="qb-spec" aria-label="Live brief summary">
                  <div className="qb-spec-head">
                    <span className="mono-label">Live specification</span>
                    <h3 className="editorial">Your brief</h3>
                    <div className="qb-spec-meter">
                      <span className="qb-spec-meter-bar" aria-hidden="true">
                        <span style={{ width: `${(completedSteps / STEPS.length) * 100}%` }} />
                      </span>
                      <em>{completedSteps} of {STEPS.length} steps complete</em>
                    </div>
                  </div>
                  <SpecSheet groups={specGroups} files={draft.files.length} />
                  <p className="qb-note">Saved in this browser only. Nothing is sent by this site.</p>
                </aside>
              </div>

              <details className="qb-spec-mobile">
                <summary>
                  <span>Project specification</span>
                  <span className="qb-spec-mobile-count">
                    {completedSteps} of {STEPS.length} complete
                  </span>
                  <ChevronDown size={16} aria-hidden="true" />
                </summary>
                <div className="qb-spec-mobile-body">
                  <SpecSheet groups={specGroups} files={draft.files.length} />
                </div>
              </details>
            </>
          )}
        </div>
      </section>
    </>
  )
}