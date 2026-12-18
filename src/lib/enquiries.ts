/* Enquiry data layer.
 *
 * DEMO MODE: no backend exists for this concept. All enquiries live in this
 * browser's localStorage through LocalEnquiryStore. The interface below is the
 * seam a real backend plugs into: implement EnquiryStore against an API and swap
 * the exported `store` — no UI changes. See QA_REPORT.md for the limitations and
 * README.md for the production path.
 */

export type EnquiryStatus = 'new' | 'in-review' | 'quoted' | 'completed' | 'lost'

export const STATUS_LABEL: Record<EnquiryStatus, string> = {
  new: 'New',
  'in-review': 'In review',
  quoted: 'Quoted',
  completed: 'Completed',
  lost: 'Lost',
}

export const STATUS_CLASS: Record<EnquiryStatus, string> = {
  new: 'status-chip--new',
  'in-review': 'status-chip--review',
  quoted: 'status-chip--quoted',
  completed: 'status-chip--closed',
  lost: 'status-chip--lost',
}

export type EnquiryFile = { name: string; size: number; type: string; stored: boolean; dataUrl?: string }

export type Enquiry = {
  id: string
  ref: string
  createdAt: string
  source: 'brief-builder' | 'contact-form' | 'demo'
  demo?: boolean
  service: string
  description: string
  propertyType: string
  location: string
  budget: string
  timeline: string
  contact: { name: string; email: string; phone?: string }
  files: EnquiryFile[]
  /* Structured specification answers captured by the brief builder
     (conditional questions per service). Optional: older records lack it. */
  specs?: { label: string; value: string }[]
  status: EnquiryStatus
  notes: string[]
  history: { status: EnquiryStatus; at: string }[]
}

export type NewEnquiry = Omit<Enquiry, 'id' | 'ref' | 'createdAt' | 'status' | 'notes' | 'history'>

export interface EnquiryStore {
  list(): Promise<Enquiry[]>
  get(id: string): Promise<Enquiry | undefined>
  create(input: NewEnquiry): Promise<Enquiry>
  setStatus(id: string, status: EnquiryStatus): Promise<Enquiry | undefined>
  addNote(id: string, note: string): Promise<Enquiry | undefined>
}

const KEY = 'nai-enquiries-v1'

function refCode(): string {
  const year = new Date().getFullYear()
  const n = Math.floor(1000 + Math.random() * 9000)
  return `NAI-${year}-${n}`
}

function uid(): string {
  return `enq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

const SEED: Enquiry[] = [
  {
    id: 'demo-1',
    ref: 'NAI-2026-0417',
    createdAt: '2026-12-02T09:24:00.000Z',
    source: 'demo',
    demo: true,
    service: 'Acoustic Solutions',
    description:
      'Open-plan floor above a restaurant; conversation carries across the desks. Want absorption on the ceiling and a test before we commit.',
    propertyType: 'Commercial office',
    location: 'Westlands, Nairobi',
    budget: 'KES 2m – 5m',
    timeline: '1–3 months',
    contact: { name: 'Demo contact', email: 'demo@example.com', phone: '+254 700 000 000' },
    files: [],
    status: 'in-review',
    notes: ['Site visit booked for the week of 8 December.', 'Awaiting ceiling drawings from the client’s architect.'],
    history: [
      { status: 'new', at: '2026-12-02T09:24:00.000Z' },
      { status: 'in-review', at: '2026-12-04T13:10:00.000Z' },
    ],
  },
  {
    id: 'demo-2',
    ref: 'NAI-2026-0392',
    createdAt: '2026-11-18T14:02:00.000Z',
    source: 'demo',
    demo: true,
    service: 'Interior Design & Fit-Outs',
    description:
      'Two-storey townhouse: living areas, kitchen joinery and a quiet media room on the ground floor.',
    propertyType: 'Residential',
    location: 'Karen, Nairobi',
    budget: 'KES 5m – 15m',
    timeline: '3–6 months',
    contact: { name: 'Demo contact', email: 'demo2@example.com' },
    files: [{ name: 'floor-plan.pdf', size: 482113, type: 'application/pdf', stored: true }],
    status: 'quoted',
    notes: ['Quoted 24 November; client reviewing with their architect.'],
    history: [
      { status: 'new', at: '2026-11-18T14:02:00.000Z' },
      { status: 'in-review', at: '2026-11-20T08:45:00.000Z' },
      { status: 'quoted', at: '2026-11-24T16:30:00.000Z' },
    ],
  },
  {
    id: 'demo-3',
    ref: 'NAI-2026-0355',
    createdAt: '2026-10-27T07:51:00.000Z',
    source: 'demo',
    demo: true,
    service: 'Construction & Renovations',
    description: 'Classroom block refurbishment over the December holiday, six rooms, floors and painting.',
    propertyType: 'School',
    location: 'Ngong Town',
    budget: 'KES 500k – 2m',
    timeline: 'ASAP',
    contact: { name: 'Demo contact', email: 'demo3@example.com', phone: '+254 711 111 111' },
    files: [],
    status: 'completed',
    notes: ['Handed over 20 December after the holiday window.'],
    history: [
      { status: 'new', at: '2026-10-27T07:51:00.000Z' },
      { status: 'in-review', at: '2026-10-28T10:00:00.000Z' },
      { status: 'quoted', at: '2026-11-05T09:00:00.000Z' },
      { status: 'completed', at: '2026-12-20T15:00:00.000Z' },
    ],
  },
]

class LocalEnquiryStore implements EnquiryStore {
  private read(): Enquiry[] {
    try {
      const raw = localStorage.getItem(KEY)
      if (!raw) {
        localStorage.setItem(KEY, JSON.stringify(SEED))
        return [...SEED]
      }
      const parsed = JSON.parse(raw) as Enquiry[]
      if (!Array.isArray(parsed)) return [...SEED]
      return parsed
    } catch {
      return [...SEED]
    }
  }

  private write(rows: Enquiry[]): void {
    try {
      localStorage.setItem(KEY, JSON.stringify(rows))
    } catch (error) {
      /* Let callers report failed writes honestly instead of claiming success. */
      throw new Error('Browser storage is unavailable or full; the enquiry was not saved.', {
        cause: error,
      })
    }
  }

  async list(): Promise<Enquiry[]> {
    return this.read().sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async get(id: string): Promise<Enquiry | undefined> {
    return this.read().find((e) => e.id === id)
  }

  async create(input: NewEnquiry): Promise<Enquiry> {
    const now = new Date().toISOString()
    const row: Enquiry = {
      ...input,
      id: uid(),
      ref: refCode(),
      createdAt: now,
      status: 'new',
      notes: [],
      history: [{ status: 'new', at: now }],
    }
    this.write([...this.read(), row])
    return row
  }

  async setStatus(id: string, status: EnquiryStatus): Promise<Enquiry | undefined> {
    const rows = this.read()
    const row = rows.find((e) => e.id === id)
    if (!row) return undefined
    row.status = status
    row.history = [...row.history, { status, at: new Date().toISOString() }]
    this.write(rows)
    return row
  }

  async addNote(id: string, note: string): Promise<Enquiry | undefined> {
    const rows = this.read()
    const row = rows.find((e) => e.id === id)
    if (!row) return undefined
    row.notes = [...row.notes, note]
    this.write(rows)
    return row
  }
}

export const store: EnquiryStore = new LocalEnquiryStore()

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}