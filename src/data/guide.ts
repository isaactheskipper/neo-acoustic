/* Interactive acoustic guide content. Plain language, no performance claims:
   nothing here states decibel figures or outcomes the company has not published. */

export type GuideTopic = {
  id: string
  title: string
  plain: string
  helps: string
  signs: string[]
  fix: string[]
}

export const guideTopics: GuideTopic[] = [
  {
    id: 'soundproofing',
    title: 'Soundproofing',
    plain: 'Stopping sound travelling between spaces — through walls, floors, doors and windows.',
    helps: 'Keeps neighbour, street or plant noise out, and keeps your noise in.',
    signs: [
      'You hear the next office, flat or venue clearly',
      'Speech or music escapes a room it should not',
      'Footfall or equipment vibration is felt, not just heard',
    ],
    fix: [
      'Heavier, sealed wall and floor builds',
      'Acoustic doors with seals; soundproof glazing',
      'Floating floors and anti-vibration mounts where structure carries sound',
    ],
  },
  {
    id: 'reverberation',
    title: 'Echo & reverberation',
    plain: 'The tail of sound that survives in a room after the source stops — the "ring" of a hard, empty space.',
    helps: 'Shortens the tail so speech and music arrive clean instead of smeared.',
    signs: [
      'A clap rings for a long time',
      'Speech overlaps itself in large rooms',
      'Music loses its definition in halls and chapels',
    ],
    fix: [
      'Absorbing panels, baffles and cloud panels on first-reflection surfaces',
      'Acoustic ceiling systems over hard ceilings',
      'Treatment sized to the room, placed where reflections land',
    ],
  },
  {
    id: 'treatment',
    title: 'Acoustic treatment',
    plain: 'Choosing and placing absorbing, diffusing and blocking materials so a room behaves as designed.',
    helps: 'Turns a list of products into a room that works: measured before, measured after.',
    signs: [
      'A space looks finished but sounds wrong',
      'Previous treatment did not fix the complaint',
      'The brief names a feeling ("dead", "boxy", "hard") not a fix',
    ],
    fix: [
      'Site survey and sound test before specification',
      'Mix of absorption, diffusion and blocking matched to the complaint',
      'Completion test in the finished, furnished room',
    ],
  },
  {
    id: 'intelligibility',
    title: 'Speech intelligibility',
    plain: 'How clearly words land at every seat — the metric that matters in classrooms, chapels and meeting rooms.',
    helps: 'The teacher, preacher or chair is understood at normal voice level from the back row.',
    signs: [
      'People at the back lean in or repeat themselves',
      'Meeting rooms need volume to be understood',
      'Teachers report strain by afternoon',
    ],
    fix: [
      'Absorption on ceiling and rear wall, behind the speaker',
      'Surface finishes that do not add glare and reflection',
      'Verification with people in the room, not empty',
    ],
  },
  {
    id: 'ceilings-panels',
    title: 'Acoustic ceilings & wall panels',
    plain: 'The visible part of the job: panels, clouds, baffles and ceiling systems that do the absorbing.',
    helps: 'Treats the room without rebuilding it — and can be part of the interior design, not a compromise to it.',
    signs: [
      'Hard plaster and glass surfaces throughout',
      'A bare ceiling over a noisy room',
      'Treatment must match the interior finish',
    ],
    fix: [
      'Cloud panels and baffles over workstations and seating',
      'Wall panels in wood, fabric or perforated finishes',
      'Ceiling systems specified with the fit-out, not after it',
    ],
  },
]

/* Symptom matcher: plain questions that point at the likely requirement. */
export const guideMatcher: { question: string; options: { label: string; topic: string }[] }[] = [
  {
    question: 'What is the complaint?',
    options: [
      { label: 'We hear outside or next door', topic: 'soundproofing' },
      { label: 'The room echoes or rings', topic: 'reverberation' },
      { label: 'People cannot hear clearly', topic: 'intelligibility' },
      { label: 'The room just sounds wrong', topic: 'treatment' },
    ],
  },
  {
    question: 'Where is the space?',
    options: [
      { label: 'Office or workplace', topic: 'intelligibility' },
      { label: 'Classroom or hall', topic: 'intelligibility' },
      { label: 'Home or private room', topic: 'soundproofing' },
      { label: 'Not sure yet', topic: 'treatment' },
    ],
  },
]