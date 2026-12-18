/* Constants for the project brief builder.
   Workflow pattern transferred from the Kens Metal quote builder; every option
   here maps to a capability the company actually publishes (RESEARCH.md). */

export const PROPERTY_TYPES = [
  { id: 'office', label: 'Commercial office', desc: 'Head offices, workplaces, fit-outs around people still working.' },
  { id: 'residential', label: 'Residential', desc: 'Homes, townhouses and private clients, room by room.' },
  { id: 'school', label: 'School or learning space', desc: 'Classrooms and learning spaces where speech must carry.' },
  { id: 'hospitality', label: 'Hospitality or hotel', desc: 'Hotels, guest houses and guest areas where rooms are the product.' },
  { id: 'worship', label: 'Worship or community', desc: 'Sanctuaries and gathering halls shaped by speech and song.' },
  { id: 'retail', label: 'Retail or public', desc: 'Shops, public buildings and mixed commercial space.' },
  { id: 'other', label: 'Other', desc: 'Something else — describe it in the next step.' },
] as const

export const SERVICE_CHOICES = [
  { id: 'interior-design', label: 'Interior Design & Fit-Outs', desc: 'Turnkey design and build under one contract.' },
  { id: 'acoustics', label: 'Acoustic Solutions', desc: 'Noise control, room acoustics and vibration control.' },
  { id: 'joinery', label: 'Custom Joinery & Woodwork', desc: 'Cabinets, closets, panelling and floors from our workshop.' },
  { id: 'construction', label: 'Construction & Renovations', desc: 'Build, refurbishment and flooring works.' },
  { id: 'unsure', label: 'Not sure yet', desc: 'Describe the problem; we will point at the line that fits.' },
] as const

/* Conditional follow-ups asked in the Specifications step, keyed by service. */
export const ACOUSTIC_PROBLEMS = [
  'Speech or noise carries between rooms',
  'Echo / reverberation inside the room',
  'Noise incoming from outside or above',
  'Vibration or mechanical noise',
  'The room simply does not sound right',
] as const

export const ACOUSTIC_ENVIRONMENTS = [
  'Open-plan office',
  'Meeting or boardroom',
  'Worship or assembly hall',
  'Classroom or school space',
  'Hotel room or public area',
  'Recording / music space',
  'Home or private room',
  'Other',
] as const

export const JOINERY_ITEMS = [
  'Kitchen cabinets',
  'Closets or storage',
  'TV wall or panelling',
  'Dividers or partitions',
  'Wooden floors',
  'Wooden ceilings',
  'Other',
] as const

export const CONSTRUCTION_SCOPES = [
  'Full refurbishment',
  'Fit-out in an existing shell',
  'Single trade package (floors, epoxy, painting)',
  'Structural or extension works',
  'Not sure yet',
] as const

export const BUDGETS = ['Under KES 500k', 'KES 500k – 2m', 'KES 2m – 5m', 'KES 5m – 15m', 'Above KES 15m', 'Not sure yet']
export const TIMELINES = ['As soon as possible', 'Within 1–3 months', 'Within 3–6 months', 'Exploring / planning']

export const YES_NO = ['Yes', 'No', 'Not sure'] as const

export const STEPS = ['Type', 'Services', 'Specs', 'Location', 'Budget', 'References', 'Contact', 'Review'] as const

/* Full step titles for the progress rail, the mobile progress header and the
   review headings. Additive alongside STEPS/STEP_LABELS — nothing removed. */
export const STEP_TITLES = [
  'Project type',
  'Services required',
  'Project specifications',
  'Location',
  'Budget & timeline',
  'References & attachments',
  'Contact information',
  'Review & submit',
] as const

export const MAX_FILES = 5
export const MAX_FILE_BYTES = 5 * 1024 * 1024
export const STORE_BYTES = 1_000_000
export const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']

/* Soft hyphens let narrow step chips break long words at sensible points. */
export const STEP_LABELS: Record<string, string> = {
  Services: 'Servi\u00ADces',
  Location: 'Loca\u00ADtion',
  References: 'Refe\u00ADrences',
}