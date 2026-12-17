import interiorLiving from '../assets/images/interior-living-warm.jpg'
import studioDesk from '../assets/images/studio-mixing-desk.jpg'
import kitchenCabinets from '../assets/images/kitchen-cabinetry.jpg'
import constructionWorkers from '../assets/images/construction-workers.jpg'

export type Service = {
  slug: string
  name: string
  short: string
  intro: string
  /* Editorial voice line for the statement band (wave 3). Studio voice,
     not a factual claim — facts live in `intro` and `capabilities`. */
  tagline: string
  /* Short material/working label for editorial service rows. Verified
     working facts only, phrased as small uppercase metadata. */
  material: string
  image: string
  imageAlt: string
  capabilities: { group: string; items: string[] }[]
  relatedProject?: string
  note?: string
}

/* Four principal service categories, per the brief. Sub-capabilities are the
   verified service lists from the company's own pages (RESEARCH.md section 3). */
export const services: Service[] = [
  {
    slug: 'interior-design',
    name: 'Interior Design & Fit-Outs',
    short: 'Turnkey design and build: drawings, specification, project management and construction from one team.',
    intro:
      'Interior design and fit-out as one contract: we design the space, specify what goes into it, manage the project and build it. Homes, offices, kitchens, partitions and finishes arrive together, from one team accountable for the result.',
    tagline:
      'The drawing and the finished room are one conversation.',
    material: 'Design · specification · build',
    image: interiorLiving,
    imageAlt: 'A finished living room with a white sofa, warm wood feature wall and framed art',
    capabilities: [
      {
        group: 'Design & management',
        items: [
          'Interior design and decoration for homes',
          'Office design and workspace fit-out',
          'Specification, consultancy and project management',
          'Turnkey design and build under one contract',
        ],
      },
      {
        group: 'Built elements',
        items: [
          'Kitchen cabinets, stalls and pavilions',
          'Decorative glass and aluminium partitions',
          'Glazing and vertical blinds',
          'Decorative wall painting and finishes',
        ],
      },
    ],
    relatedProject: 'amref-hq',
  },
  {
    slug: 'acoustics',
    name: 'Acoustic Solutions',
    short: 'Room acoustics, noise control and vibration control — panels, enclosures, doors, glazing and floating floors.',
    intro:
      'Architectural noise control, vibration control and room acoustics for commercial, private and residential sectors. We work alongside architects, acoustic engineers and contractors, and we test the room before and after so the result is measured, not assumed.',
    tagline:
      'A room is judged by what sound does inside it.',
    material: 'Tested before & after',
    image: studioDesk,
    imageAlt: 'A mixing desk with monitors beneath guitars hanging on a lit wall',
    capabilities: [
      {
        group: 'Absorption & diffusion',
        items: [
          'Sound-absorbing panels, baffles, banners and cloud panels',
          'Acoustic ceiling systems',
          'Internal soundproofing walls and partitions',
        ],
      },
      {
        group: 'Blocking & isolation',
        items: [
          'Soundproof enclosures and doors with acoustic seals',
          'Soundproof windows and glazing',
          'Floating floors and floor systems',
          'Dampers and anti-vibration mounts',
        ],
      },
      {
        group: 'Verification',
        items: [
          'Before-and-after sound tests on every visit',
          'Room acoustics for worship, learning and hospitality spaces',
        ],
      },
    ],
    relatedProject: 'citam-church',
  },
  {
    slug: 'joinery',
    name: 'Custom Joinery & Woodwork',
    short: 'Cabinets, closets, panelling and wooden floors from our own workshop, fitted by the same team.',
    intro:
      'An in-house woodwork factory with modern machinery: kitchen cabinets, wooden closets, TV cabinets, dividers and wooden floors and ceilings. Because the workshop is ours, the detail on the drawing is the detail on site — and changes are handled inside one company, not between two.',
    tagline:
      'Wood worked under one roof, fitted by the hands that cut it.',
    material: 'Cut in our own workshop',
    image: kitchenCabinets,
    imageAlt: 'A white kitchen with open shelves, cabinetry and red cookware',
    capabilities: [
      {
        group: 'From the workshop',
        items: [
          'Kitchen cabinets and utility joinery',
          'Wooden closets, TV cabinets and storage',
          'Dividers, partitions and panelling',
          'Wooden floors and wooden ceilings',
        ],
      },
      {
        group: 'How it stays honest',
        items: [
          'Cut, edged and finished in our Westlands workshop',
          'Installed by the same company that built it',
        ],
      },
    ],
    relatedProject: 'mpesa-academy',
  },
  {
    slug: 'construction',
    name: 'Construction & Renovations',
    short: 'Commercial and residential build and refurbishment — including floors, epoxy and works in live buildings.',
    intro:
      'Commercial and residential construction, refurbishment and fit-out, including work in operational environments to minimise lost revenue. Flooring runs through the same team: carpet and carpet tile, epoxy and vinyl, solid and engineered wood.',
    tagline:
      'Buildings that keep working while we build them.',
    material: 'Works in live buildings',
    image: constructionWorkers,
    imageAlt: 'Workers in high-visibility vests walking across a concrete slab under reinforcement',
    capabilities: [
      {
        group: 'Build & refurbishment',
        items: [
          'Commercial and residential construction',
          'Refurbishment and fit-out in live environments',
          'General contracting works',
        ],
      },
      {
        group: 'Flooring & epoxy',
        items: [
          'Carpet and carpet-tile installation',
          'Epoxy coating and flooring',
          'Vinyl tiles, solid and engineered wood, laminated and wood flooring',
        ],
      },
    ],
    relatedProject: 'el-boran-hotel',
  },
]

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)