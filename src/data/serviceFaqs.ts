/* FAQ content for the service pages. Every answer is grounded in the company's
   own published record (RESEARCH.md): working practices, scope and process.
   Nothing here claims certifications, awards or results that are not published. */

export type ServiceFaq = { q: string; a: string }

export const SERVICE_FAQS: Record<string, ServiceFaq[]> = {
  'interior-design': [
    {
      q: 'Can design and build sit under one contract?',
      a: 'Yes. That is the point of the line: interior design, specification, consultancy, project management and construction are delivered by one team, so there is no hand-off gap between the drawing and the site.',
    },
    {
      q: 'Do you work in buildings that stay open?',
      a: 'Yes — refurbishment and fit-out in operational environments is documented work for the company, sequenced to minimise lost revenue while business continues.',
    },
    {
      q: 'What do I approve before work starts?',
      a: 'Drawings, specification and a costed plan. The five-stage process approves the plan before anything is bought or built, and completion is checked against it.',
    },
  ],
  acoustics: [
    {
      q: 'How do I know the treatment worked?',
      a: 'The documented process tests the room before and after the visit, so completion is judged on what the room actually does — measured, not assumed.',
    },
    {
      q: 'Do you replace our acoustic engineer?',
      a: 'No. The company works alongside architects, acoustic engineers and contractors; Neo delivers the architectural noise control, vibration control and room acoustics on the ground.',
    },
    {
      q: 'What can be treated?',
      a: 'Absorption and diffusion (panels, baffles, ceiling systems), blocking and isolation (soundproof walls, enclosures, doors, glazing, floating floors, anti-vibration mounts) across commercial, private and residential spaces.',
    },
  ],
  joinery: [
    {
      q: 'Where is the joinery made?',
      a: 'In the company’s own woodwork factory in Westlands, Nairobi — an in-house workshop with modern machinery, so the detail on the drawing is the detail on site.',
    },
    {
      q: 'Who installs what the workshop makes?',
      a: 'The same company. Because the workshop and the fitting team are one business, changes are handled inside one company, not negotiated between two.',
    },
    {
      q: 'What do you make?',
      a: 'Kitchen cabinets and utility joinery, wooden closets, TV cabinets and storage, dividers, partitions and panelling, and wooden floors and ceilings.',
    },
  ],
  construction: [
    {
      q: 'Can you refurbish while the building trades?',
      a: 'Yes. Refurbishment and fit-out in operational environments is documented work, sequenced to minimise lost revenue — health and safety focus included.',
    },
    {
      q: 'Do you handle flooring as well as build works?',
      a: 'Yes — carpet and carpet tile, epoxy, vinyl, solid and engineered wood, laminated and wood flooring run through the same team as the construction.',
    },
    {
      q: 'How is cost controlled?',
      a: 'Cost control and critical path analysis are stated practices on every project, with a dedicated project manager from visit to handover.',
    },
  ],
}