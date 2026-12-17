# Improvement audit — Neo Acoustic & Interiors website concept

Audit of the project as found on 17 December 2026, before the transformation described in
`RESEARCH.md` / the master brief. The previous state was a single-page concept built on the
`design-taste-frontend` skill kit (one `index.html`-style page, kit CSS/JS in `public/assets`).

## 1. Current website strengths

- **Verified research base.** `RESEARCH.md` holds company facts, services, projects, contacts and
  an explicit "unverified" list gathered from the public site — the content foundation every new
  page reuses. Nothing was invented in the first pass.
- **Real image library.** 29 generated photographs in `src/assets/images/`, compressed and
  matched to service/project subjects; already sized for web (≤1600px, 44–175 KB each).
- **Working stack choices.** Vite + React 19 + TypeScript with `react-router-dom`, `motion` and
  `lucide-react` already installed but not yet used — the routing and animation dependencies the
  new platform needs were present from the start.
- **A tested layout discipline.** The first pass was validated with an automated layout checker
  (section heights, edges, contrast, touch targets, reduced motion); its failures informed the
  checklist used in `QA_REPORT.md`.

## 2. Visual design weaknesses (of the previous single-page concept)

- One page only: no service pages, no case studies, no industries, no process, no insights —
  the business story stops at the homepage.
- Palette (cobalt-on-sand) and serif display face were dealt by a randomiser, not chosen for this
  brand; the brief calls for charcoal / warm stone / ivory / bronze with a corporate sans pairing.
- No brand mark of its own beyond a letter tile; no consistent component language (cards, buttons,
  forms came from the kit, not from a system tuned for this client).
- Photographs carried no labelling as illustrative imagery — unacceptable once case-study pages
  exist (see `ASSET_SOURCES.md`).

## 3. Typography problems

- Previous concept: Source Serif 4 + Libre Franklin, dealt by tooling. The brief mandates
  **Manrope** (headings/statements) + **Inter** (body, UI) loaded as real font files.
- No deliberate scale existed across pages; the new system defines display / h1 / h2 / h3 / lead /
  body / label / metadata roles with contrast between them (skill rule: weight hierarchy, 16px
  body minimum, 1.5–1.75 line height, 65–75ch measure).

## 4. Missing business information (to add, verified only)

- Industries served as a navigable section; how-we-work page; company profile (printable);
  insights/education content; acoustic explainer; per-service capability lists; structured data.
- Still missing from public sources (do not invent): prices, completion dates, post-completion
  measurements, staff numbers, certifications, awards, second testimonial, project photography.

## 5. Missing customer journeys

- Home → service page → enquiry; project case study → consultation; education (acoustic guide) →
  tailored enquiry; contact paths (call / WhatsApp / email / form). None existed; all are built.
- A qualified-enquiry capture (project brief builder) and a place where submitted enquiries land
  (demo workspace) — the operational half the old concept ignored.

## 6. Missing functionality

- Routing (13+ pages), enquiry persistence, multi-step brief builder with validation and review,
  demo enquiry management workspace, printable company profile, interactive acoustic guide,
  click-to-call / WhatsApp / email pathways, per-page SEO metadata and JSON-LD.

## 7. Technical weaknesses

- Single `App.tsx` with every section inline; no data layer; no routing; kit JS loaded by
  dynamic `import()` after mount (fragile ordering); copy linting depended on a rendered-DOM dump.
- No tests, no screenshots, no QA artefacts; images unlabelled as stand-ins.
- New architecture: typed data modules, a repository abstraction for enquiries (localStorage demo
  mode, swap-ready for a real API), route-level code splitting, Playwright journeys, CSS
  variables for the whole design system.

## 8. Proposed implementation priorities

1. Design system: tokens (charcoal/stone/ivory/bronze), Manrope + Inter via Fontsource, base
   components (header/footer/buttons/cards/forms), accessibility and reduced-motion rules.
2. Routing + shell: 13 pages, navigation with mobile menu, breadcrumbs, 404.
3. Content pages from verified research (services ×4, projects ×4 + index, industries, process,
   about, insights ×3, contact, company profile).
4. Business features: brief builder → local enquiry store → demo workspace; acoustic guide.
5. SEO: titles, descriptions, OG, canonical strategy, LocalBusiness JSON-LD (verified fields).
6. QA: Playwright journeys + screenshots at 1920/1440/1024/768/393/375/360; `QA_REPORT.md`.

## Design-system reconciliation (ui-ux-pro-max)

The skill's `--design-system` search returned **Minimalism & Swiss**, hero-centric pattern, one
primary CTA, subtle 200–250ms hover, and its accessibility checklist — all adopted. Its suggested
slate/safety-orange palette and Poppins/Open Sans pairing were **not** adopted: the master brief
fixes charcoal `#252522`, warm stone `#D5C5AA`, ivory `#F4F0E8`, bronze `#967653`, deep neutral
`#171815` and the Manrope/Inter pairing. Swiss minimalism and that palette are compatible; the
brief's brand direction wins where they differ. A landing-structure search for corporate service
firm pages returned no database match (retried once, broader); the homepage journey follows the
brief's own ten-section plan instead.