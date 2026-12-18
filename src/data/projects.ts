import officeMeeting from '../assets/images/office-meeting.jpg'
import officeWorkspace from '../assets/images/office-workspace.jpg'
import officeInterior from '../assets/images/office-interior.jpg'
import churchInterior from '../assets/images/church-interior.jpg'
import auditoriumHall from '../assets/images/auditorium-hall.jpg'
import classroomLearning from '../assets/images/classroom-learning.jpg'
import classroom from '../assets/images/classroom.jpg'
import hotelExterior from '../assets/images/hotel-exterior.jpg'
import hotelRoom from '../assets/images/hotel-room.jpg'
import hotelBedroom from '../assets/images/hotel-bedroom.jpg'

export type Project = {
  slug: string
  name: string
  location: string
  locationNote?: string
  category: string
  services: string[]
  client: string
  clientNote: string
  description: string
  scope: string[]
  approach: string[]
  gallery: { src: string; alt: string }[]
  /* Per-image focal point for the uniform 3:2 card crop (CSS object-position). */
  imagePosition: string
  note: string
}

/* Four projects named on the company's own project pages, with the scope exactly
   as published (RESEARCH.md section 4). No dates, areas, budgets or post-completion
   measurements are published anywhere; none are invented here. All imagery is
   illustrative (see ASSET_SOURCES.md): the company publishes no project photography. */
export const projects: Project[] = [
  {
    slug: 'amref-hq',
    name: 'AMREF HQ',
    location: 'Nairobi',
    category: 'Commercial offices',
    services: ['Interior design', 'Partition and window soundproofing'],
    client: 'AMREF',
    clientNote: 'Named on the company’s project page as the client for this work.',
    description:
      'Interior design with partition and window soundproofing for a working head office. The scope as published: interior design, plus partition and window soundproofing inside an occupied building.',
    scope: [
      'Interior design for the head-office floors',
      'Internal partitions dividing working areas',
      'Window soundproofing alongside the partitions',
      'Fit-out executed in an operational environment',
    ],
    approach: [
      'Consultation and a site visit with sound testing before work starts',
      'Drawings and a costed plan approved before manufacture',
      'Partitions and glazing installed in a working building, phased to keep the office open',
      'Completion walk-through and sound check against the agreed brief',
    ],
    gallery: [
      { src: officeMeeting, alt: 'A boardroom with a long table behind glass partitions' },
      { src: officeWorkspace, alt: 'A long meeting table under glass-walled offices' },
      { src: officeInterior, alt: 'A bright lounge with pale chairs, a black floor lamp and tall windows' },
    ],
    imagePosition: 'center 44%',
    note: 'Illustrative imagery: the company publishes no project photography. Scope restated from the company’s published project page.',
  },
  {
    slug: 'citam-church',
    name: 'CITAM Church',
    location: 'Ngong Town',
    category: 'Social & religious centres',
    services: ['Room acoustics'],
    client: 'CITAM',
    clientNote: 'Named on the company’s client portfolio.',
    description:
      'Room acoustics for a place of worship in Ngong Town. The scope as published: room acoustics — the treatment of how the space sounds for worship, speech and gathering.',
    scope: [
      'Room acoustics assessment for the sanctuary',
      'Treatment of reverberation for speech and congregational singing',
      'Work coordinated around an active place of worship',
    ],
    approach: [
      'Consultation with the church on what the room must carry',
      'Site visit with sound testing before and after',
      'Absorption and treatment specified for the room’s surfaces',
      'Completion test in the finished room',
    ],
    gallery: [
      { src: churchInterior, alt: 'A church nave with stained-glass windows and hanging lamps' },
      { src: auditoriumHall, alt: 'A dim auditorium hall with stage lighting and a microphone stand' },
    ],
    imagePosition: 'center 38%',
    note: 'Illustrative imagery: the company publishes no project photography. Scope restated from the company’s published project page.',
  },
  {
    slug: 'mpesa-academy',
    name: 'M-Pesa Foundation Academy',
    location: 'Kenya',
    locationNote: 'The published page gives no town for this project.',
    category: 'Schools & learning institutions',
    services: ['Interior design', 'Room acoustics'],
    client: 'M-Pesa Foundation Academy',
    clientNote: 'Named on the company’s client portfolio.',
    description:
      'Interior design and room acoustics for a learning institution. The scope as published combines the fit-out of learning spaces with the acoustics that make speech and instruction carry clearly.',
    scope: [
      'Interior design for classrooms and learning spaces',
      'Room acoustics treatment for speech intelligibility',
      'Joinery and finishes coordinated with the learning environment',
    ],
    approach: [
      'Consultation on how each room is taught in',
      'Site visit and sound testing before treatment',
      'Design and specification approved with the school',
      'Installation and completion testing in finished rooms',
    ],
    gallery: [
      { src: classroomLearning, alt: 'Pupils at desks facing a teacher at a whiteboard' },
      { src: classroom, alt: 'An empty classroom with rows of desks and a blackboard' },
    ],
    imagePosition: 'center 34%',
    note: 'Illustrative imagery: the company publishes no project photography. Scope restated from the company’s published project page.',
  },
  {
    slug: 'el-boran-hotel',
    name: 'El Boran Hotel',
    location: 'Isiolo',
    category: 'Hospitality',
    services: ['Hotel interior design', 'Room acoustics'],
    client: 'El Boran Hotel',
    clientNote: 'Named on the company’s project page as the client for this work.',
    description:
      'Hotel interior design and room acoustics in Isiolo. The scope as published covers the design of the hotel’s interiors together with the room acoustics guests and staff live with.',
    scope: [
      'Interior design across the hotel’s guest areas and rooms',
      'Room acoustics for guest rooms and public spaces',
      'Fit-out and joinery delivered on site in Isiolo',
    ],
    approach: [
      'Consultation with hotel management on guest experience',
      'Site visit with sound testing before design is fixed',
      'Design and costed plan approved before manufacture',
      'Installation, completion testing and handover as built',
    ],
    gallery: [
      { src: hotelExterior, alt: 'A thatched-roof lodge with a pool and sun loungers at dusk' },
      { src: hotelRoom, alt: 'A hotel room with a sofa, red cushions and a bed behind a screen' },
      { src: hotelBedroom, alt: 'A warm hotel bedroom with a wooden bed and garden view' },
    ],
    imagePosition: 'center 56%',
    note: 'Illustrative imagery: the company publishes no project photography. Scope restated from the company’s published project page.',
  },
]

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)