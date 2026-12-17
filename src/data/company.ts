/* Verified company facts. Source: RESEARCH.md (public company site, neobuild.co.ke,
   and the brief's reference to the official Instagram account). Nothing here is invented;
   fields flagged `unconfirmed` must not be presented as established fact. */

export const company = {
  name: 'Neo Acoustic and Interiors Ltd',
  shortName: 'Neo Acoustic & Interiors',
  founded: 'March 2009',
  foundedNote: 'Stated on the company homepage',
  summary:
    'Interior design, build works and functional acoustics from one Nairobi team — design, soundproofing, joinery and construction under one roof.',
  address: {
    street: 'Muguga Green Road, off Brookeside Grove',
    area: 'Westlands',
    city: 'Nairobi',
    country: 'Kenya',
  },
  phone: '+254 736 686 529',
  phoneHref: 'tel:+254736686529',
  phoneAlt: '+254 793 545 730',
  phoneAltNote: 'Listed on the older company site; confirm before use',
  whatsapp: '254736686529',
  email: 'info@neobuild.co.ke',
  instagram: 'https://www.instagram.com/neo_acoustic_interiors_ltd/',
  instagramHandle: '@neo_acoustic_interiors_ltd',
  facebook: 'https://www.facebook.com/neoacoustics',
  hours: 'Monday–Friday, 10:00–20:00',
  hoursNote: 'As listed on the company site; confirm before print',
  mapQuery: 'Muguga Green Road, Westlands, Nairobi',
} as const

export const vision =
  'To be a leader interior design and construction company providing efficient, affordable, sustainable, cost-effective services of the highest quality.'

export const mission =
  'Build a sustainable future for stakeholders using state-of-the-art technologies, providing world-class construction products and services.'

export const values = [
  'Quality',
  'Professionalism',
  'Integrity',
  'Teamwork',
  'Creativity',
  'Innovation',
  'Customer focus',
  'Timely delivery',
] as const

export const qualityAssurance = [
  { title: 'Cost control', line: 'Cost control and critical path analysis on every project.' },
  { title: 'Dedicated project managers', line: 'A dedicated project manager per project, from visit to handover.' },
  { title: 'Health & safety', line: 'Health and safety focus, including works in operational environments.' },
] as const

export type ProcessStage = {
  step: string
  title: string
  line: string
}

/* The company's documented five-stage acoustic process (its own service pages). */
export const process: ProcessStage[] = [
  {
    step: 'Consultation',
    title: 'Consultation',
    line: 'We hear the problem — noise, echo, layout or finish — and agree what success means for the space.',
  },
  {
    step: 'Site visit',
    title: 'Site visit',
    line: 'We measure the room and test its sound before and after, so the work is judged on what it does, not on promises.',
  },
  {
    step: 'Design & planning',
    title: 'Design & planning',
    line: 'Drawings, specification and a costed plan you approve before anything is bought or built.',
  },
  {
    step: 'Manufacture & installation',
    title: 'Manufacture & installation',
    line: 'Joinery is cut and finished in our own workshop; panels, fit-outs and build works follow on site.',
  },
  {
    step: 'Completion',
    title: 'Completion',
    line: 'We test the room again, hand over as built, and stay reachable for what comes next.',
  },
]

export const differentiators = [
  {
    title: 'Design and build under one roof',
    line: 'Design, specification, consultancy, project management and construction from a single team — no hand-off gaps between drawing and site.',
  },
  {
    title: 'Our own joinery workshop',
    line: 'An in-house woodwork factory with modern machinery: cabinets, closets, panelling and wooden floors cut and finished by the same company that fits them out.',
  },
  {
    title: 'Acoustics measured, not promised',
    line: 'The documented process tests sound before and after the visit, so completion is checked against the room as it is.',
  },
  {
    title: 'Works where business continues',
    line: 'Refurbishment and fit-out in operational environments, sequenced to minimise lost revenue.',
  },
  {
    title: 'Building since March 2009',
    line: 'Seventeen years of Nairobi projects across offices, places of worship, schools and hospitality.',
  },
] as const