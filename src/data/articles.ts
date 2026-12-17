/* Educational articles. General acoustics and fit-out knowledge written for this
   concept; no company claims, figures or testimonials inside. */

export type Article = {
  slug: string
  title: string
  dek: string
  topic: string
  minutes: number
  body: { heading?: string; text: string }[]
}

export const articles: Article[] = [
  {
    slug: 'soundproofing-vs-absorption',
    title: 'Soundproofing and absorption are not the same job',
    dek: 'One stops sound leaving a room. The other changes how a room sounds. Mixing them up is the most expensive mistake in acoustic work.',
    topic: 'Acoustics',
    minutes: 4,
    body: [
      {
        heading: 'Two different problems',
        text: 'Soundproofing (technically, sound insulation) blocks sound from travelling between spaces: through walls, floors, doors and windows. It works with mass, sealing and separation. Absorption, on the other hand, treats the sound already inside a room: porous panels and ceilings take energy out of the reflection so the room stops ringing.',
      },
      {
        heading: 'How to tell which you need',
        text: 'If the complaint is "we can hear the neighbour" or "the office next door is too loud", that is transmission — a soundproofing job: heavier leaves, sealed perimeters, acoustic doors and glazing, floating floors. If the complaint is "everything echoes" or "speech smears", that is reverberation — an absorption job: panels, clouds and ceiling treatment sized to the room.',
      },
      {
        heading: 'Why rooms need both',
        text: 'A treated room that still transmits will keep importing noise; an isolated room with hard bare surfaces will still ring inside. Serious acoustic design separates the two in the brief, measures each before and after, and never lets one product claim to do both jobs.',
      },
      {
        heading: 'What to ask any contractor',
        text: 'Ask which problem their proposal addresses, what will be tested, and when. A credible scope names the transmission path or the reverberation it targets, and schedules a sound test before work starts and after it finishes.',
      },
    ],
  },
  {
    slug: 'classroom-acoustics',
    title: 'What a classroom actually needs from its surfaces',
    dek: 'Teachers strain in rooms that reflect too much. The fix is usually modest: the right surfaces, in the right places, sized to the room.',
    topic: 'Learning spaces',
    minutes: 4,
    body: [
      {
        heading: 'Why classrooms ring',
        text: 'A classroom is a hard box: plaster, glass, concrete floors, bare ceilings. Speech and children’s voices reflect repeatedly, and the tail of every sound overlaps the next. The teacher raises their voice, the back rows lose the thread, and tired ears do the rest of the work.',
      },
      {
        heading: 'Where treatment goes',
        text: 'Absorption belongs where the first reflections land: the ceiling above the teaching area and the desks, and the wall behind the teacher. Full coverage is rarely needed; placed correctly, a modest amount of absorption changes how the room carries speech.',
      },
      {
        heading: 'Speech is the metric',
        text: 'For learning spaces the goal is intelligibility — the teacher understood at every seat, at normal voice level. That is why classroom acoustic work is judged by how the room sounds with people in it, not by an empty-room measurement alone.',
      },
      {
        heading: 'Durability matters',
        text: 'Schools need surfaces that survive bags, chairs and years of use. Treatment in learning spaces is specified for impact and cleaning, not just for absorption — the same reason joinery in classrooms is built to be repaired, not replaced.',
      },
    ],
  },
  {
    slug: 'fit-out-in-live-buildings',
    title: 'Fitting out a building that never closes',
    dek: 'Offices, clinics and hotels keep trading while refurbishment happens. Sequencing, dust and noise control are the actual product.',
    topic: 'Construction',
    minutes: 4,
    body: [
      {
        heading: 'The constraint is the business',
        text: 'In an operational building the client is not buying a fit-out; they are buying the fit-out plus the business continuing. Every plan decision — phase order, working hours, material delivery, noise windows — follows from that.',
      },
      {
        heading: 'Phase by floor, not by trade',
        text: 'Working floor by floor (or zone by zone) keeps people in the building and the contractor’s footprint small. Each phase is completed, cleaned and handed back before the next opens, so unfinished work never sits in a lived-in space.',
      },
      {
        heading: 'Dust and noise are schedule items',
        text: 'Cutting, sanding and demolition get scheduled into agreed windows, with barriers and extraction where they cannot. Joinery manufactured off site — in a workshop rather than on the floor — removes the noisiest work from the live building entirely.',
      },
      {
        heading: 'What the client should ask for',
        text: 'A phase plan with dates, a named site contact, and a completion check per phase. It is the difference between a refurbishment that happens around a business and one that interrupts it.',
      },
    ],
  },
]

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug)