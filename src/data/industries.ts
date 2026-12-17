/* Industries served, each backed by a project the company publishes (RESEARCH.md). */

export type Industry = {
  key: string
  name: string
  line: string
  project: string
  projectNote: string
}

export const industries: Industry[] = [
  {
    key: 'commercial-offices',
    name: 'Commercial offices',
    line: 'Head offices and workplaces where partitions, glazing and finishes have to work around people still working.',
    project: 'amref-hq',
    projectNote: 'AMREF HQ, Nairobi — interior design with partition and window soundproofing.',
  },
  {
    key: 'social-religious',
    name: 'Social & religious centres',
    line: 'Sanctuaries and gathering halls where speech and congregational sound shape the room.',
    project: 'citam-church',
    projectNote: 'CITAM Church, Ngong Town — room acoustics.',
  },
  {
    key: 'schools',
    name: 'Schools & learning institutions',
    line: 'Classrooms and learning spaces where teachers must be heard at the back of the room.',
    project: 'mpesa-academy',
    projectNote: 'M-Pesa Foundation Academy — interior design and room acoustics.',
  },
  {
    key: 'hospitality',
    name: 'Hospitality',
    line: 'Hotels and guest houses where room quality is the product.',
    project: 'el-boran-hotel',
    projectNote: 'El Boran Hotel, Isiolo — hotel interior design and room acoustics.',
  },
  {
    key: 'private-residential',
    name: 'Private & residential',
    line: 'Homes and private clients: interiors, joinery, floors and acoustic comfort room by room.',
    project: '',
    projectNote: 'Named in the company’s acoustic service copy: commercial, private and residential sectors.',
  },
]