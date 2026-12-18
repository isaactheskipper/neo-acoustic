# QA report — Neo Acoustic & Interiors website concept

Date: 17 December 2026 · Stack: Vite 8 + React 19 + TypeScript 6, Playwright 1.66, system Chrome.
Scope: the full redesign described in `IMPROVEMENT_AUDIT.md` (design system, 16 routes, business
features, SEO, tests), plus the Kens Metal design-system migration described in
`KENS_TO_NEO_DESIGN_MAPPING.md` (wave 2, §8).

## 1. Verification summary

| Gate | Command | Result |
|---|---|---|
| Type-check + production build | `npm run build` (`tsc -b && vite build`) | **Pass** — 0 errors, built in ~0.6 s |
| Lint | `npm run lint` (ESLint 10, typescript-eslint, react-hooks) | **Pass** — 0 warnings, 0 errors |
| Journey tests | `npx playwright test` | **Pass** — 16/16 (8 journeys × desktop 1440 + mobile iPhone 12) in 13.1 s |
| Screenshot + error sweep | `node scripts/shoot.mjs` | **Pass** — 42 captures, "No console errors, no horizontal overflow" |

## 2. Build output

Route-level code splitting is in place; every page is its own chunk. Largest chunks
(production build after the wave-2 migration):

| Chunk | Raw | Gzip |
|---|---|---|
| `index` (shell, router, React) | 289.4 KB | 91.9 KB |
| `Reveal` (motion) | 95.0 KB | 35.4 KB |
| `layout` (shared layout chunk) | 36.8 KB | 11.7 KB |
| `BriefBuilder` (largest page) | 25.5 KB | 8.0 KB |
| `drag-measure` (brief-builder utility) | 14.8 KB | 5.2 KB |
| `Home` (second-largest page) | 13.1 KB | 4.1 KB |
| every other page | ≤7.6 KB | ≤2.7 KB |

Images: 29 files, ≈3.0 MB total, only 17 referenced by pages; see `ASSET_SOURCES.md`.

## 3. Customer journeys (Playwright, tests/journeys.spec.ts)

All nine journeys pass on both desktop (1440×900) and mobile (iPhone 12, 390×844):

1. Homepage → service page (card link lands on `/services/interior-design`, h1 correct).
2. Homepage → project case study (`/projects/amref-hq`).
3. Project brief builder end to end — eight steps, radio + select inputs, review screen, submit,
   reference number `NAI-YYYY-NNNN` shown.
4. Contact form validation — empty submit surfaces all three field errors.
5+6. Enquiry capture round-trip — contact form saves to the local demo repository, the reference
   appears in `/studio` (enquiry workspace), detail view renders the sender's name.
7. Real contact pathways — `tel:+254736686529`, `wa.me/254736686529`, `mailto:info@neobuild.co.ke`.
8. Mobile navigation — hamburger opens, navigates to `/services/acoustics`.
9. Direct-open and refresh — deep links, reload, and the 404 route all render correctly.

## 4. Screenshot sweep (scripts/shoot.mjs)

Six representative pages × seven widths (1920, 1440, 1024, 768, 393, 375, 360) = 42 full-page
captures in `screenshots/` (plus two hero drafts, `_hero-*`). For each capture the script scrolls
the page to trigger reveal animations, then asserts:

- **zero console errors / page errors**;
- **zero horizontal overflow** (`scrollWidth ≤ clientWidth`).

Result: clean on all 42. Pages covered: `home`, `service-acoustics`, `project-amref`, `brief`,
`studio`, `contact`.

## 5. Design-system conformance

- Palette locked to the brief: charcoal `#252522`, warm stone `#D5C5AA`, ivory `#F4F0E8`,
  bronze `#967653`, deep neutral `#171815` — defined once as CSS variables in
  `src/styles/tokens.css`.
- Type: General Sans (display/headings/nav/buttons) + Instrument Sans (body/UI), self-hosted
  from `public/fonts/` (wave 2; see §8). Role scale (display → metadata) with 16px minimum
  body and 1.5–1.75 line height.
- Reduced motion respected (reveal animations degrade to instant); print stylesheet for the
  company profile page.
- Per-page SEO: unique titles/descriptions via the `Seo` component; LocalBusiness JSON-LD built
  only from verified fields in `src/data/company.ts`.

## 6. Known limitations (by design, not defects)

- **No backend.** Enquiries persist to `localStorage` through the `src/lib/enquiries.ts`
  repository abstraction; swap the implementation for a real API at launch. The `/studio`
  workspace is a demo surface.
- **Imagery is illustrative.** All photography is AI-generated stand-ins with visible disclaimers;
  full policy and inventory in `ASSET_SOURCES.md`.
- **Unverified facts excluded.** Prices, dates, staff numbers, certifications, awards and a second
  testimonial do not appear anywhere, per the research rules in `RESEARCH.md`.

## 7. How to reproduce

```bash
npm install
npm run build          # type-check + production bundle
npm run preview -- --port 4173 --strictPort &   # serve the build
npx playwright test    # 16 journey tests
node scripts/shoot.mjs # 42 screenshots + overflow/error sweep
```

## 8. Wave 2 — Kens Metal design-system migration (17 December 2026)

The full design system, layout language and brief-builder workflow were re-based on the
Kens Metal concept, with Neo's warm charcoal/ivory/bronze identity kept (see
`KENS_TO_NEO_DESIGN_MAPPING.md` for the evidence-based mapping). Re-verified after the migration:

| Gate | Result |
|---|---|
| `npm run build` | **Pass** — 0 errors, ~0.6 s |
| `npm run lint` | **Pass** — 0 warnings |
| `npx playwright test` | **Pass** — 16/16 desktop + mobile |
| `node scripts/shoot.mjs` | **Pass** — 42 captures, no console errors, no horizontal overflow |

What changed on top of wave 1:

- **Type:** General Sans + Instrument Sans, self-hosted in `public/fonts/`; the
  `@fontsource/inter` and `@fontsource/manrope` dependencies were removed as unused.
- **Tokens:** Kens' role architecture (ink / paper / signal / on-dark / line, fluid type and
  spacing scales, container widths, radii, motion curves) with Neo's hex values.
- **Shared components:** new `SectionHead`, `PageHero` (grid-paper background + breadcrumbs +
  aside spec rows), `CtaBand`, `MobileNav` (dark full-screen accordion drawer); `Breadcrumbs`
  was removed in favour of the breadcrumb row inside `PageHero`.
- **Brief builder:** rebuilt as 8 clickable step chips (Type → Services → Specs → Location →
  Budget → References → Contact → Review) with sticky dark live summary, service-conditional
  questions, drag-and-drop reference uploads and per-row edit on review; data in
  `src/data/briefBuilder.ts`, FAQs in `src/data/serviceFaqs.ts`.
- **Verified facts only:** the hero stat rail and aside rows use verified facts (founded
  March 2009, four service lines, in-house workshop, before/after testing) — nothing fabricated.

## 9. Wave 3 — Project Brief Builder redesign (18 December 2026)

Scope: the `/brief` route only — `src/pages/BriefBuilder.tsx`, `src/styles/forms.css`, additive
`STEP_TITLES` in `src/data/briefBuilder.ts`, additive brand tokens in `src/styles/tokens.css`, and
`scripts/shoot-brief-steps.mjs`. No other route, question, option, validation rule or data structure
was changed, and nothing was deployed.

### 9.1 Verification summary

| Gate | Command | Result |
|---|---|---|
| Type-check + production build | `npm run build` | **Pass** — 0 errors, built in 0.6 s |
| Lint | `npm run lint` | **Pass** — 0 warnings, 0 errors |
| Journey tests | `npx playwright test` | **Pass** — 16/16 (8 journeys × desktop 1440 + mobile iPhone 12) in 16.1 s |
| Eight-step brief sweep | `node scripts/shoot-brief-steps.mjs` | **Pass** — 34 captures, no console errors, no page errors, no horizontal overflow at any step or width |
| Functional audit (one-off Playwright script) | all 8 steps | **Pass** — every check: types, services, conditionals, validation, uploads, drag-and-drop, review, edit, persistence, submit, WhatsApp |

Updated bundle sizes: `BriefBuilder` 33.0 KB raw / 9.9 KB gzip, shared CSS 80.2 KB / 15.2 KB gzip.
No new dependencies and no new image assets were added.

### 9.2 What changed on `/brief`

- **Progress navigation.** Desktop gets a refined hairline rail with numbered stops: completed
  steps show a bronze check disc and bronze connector and can be clicked to go back; the current
  step is ringed in bronze with an ink-semibold label; upcoming steps stay quiet and disabled.
  Mobile replaces the old two-row grid of eight boxes with a compact header — `STEP nn / 08`,
  the current step title, and a 3px meter (bronze filled portion, neutral track) with
  `progressbar` semantics. The per-step editorial identifier now uses full titles from the
  additive `STEP_TITLES` export.
- **Option selection.** Project types and services are composed selectable options with a quiet
  architectural glyph (Lucide, 1.7 stroke), a General Sans title, an Instrument Sans description,
  and a bronze circular check that scales in. Selected state: stone-tinted surface, bronze border
  and inset ring, inverted bronze icon tile. Focus-visible outline is drawn from the hidden
  input via `:has(input:focus-visible)`. Grid is 2-up on tablet/desktop and a single full-width
  column below 620px so titles and descriptions stay readable. Budget/timeline value cards use a
  compact 3-up grid that drops to 2-up, then 1-up at 440px.
- **Editorial composition.** Each step has a small uppercase step identifier, a balanced
  General Sans question heading, concise intro copy, fine dividers, and a warm ivory panel with
  drafting-sheet corner marks over the site's grid-paper texture. Inputs, selects and textareas
  are 52px tall with 16px mobile type (no iOS focus zoom); joinery choices are 44px chips with
  readable labels; the upload zone is a dashed stone-tinted drop area with a 44px "Choose files"
  target and file rows with 44px remove buttons.
- **Live specification sheet.** Desktop keeps a sticky deep-neutral (`#171815`) sheet beside the
  form, typeset as a prepared specification in Cormorant Garamond ("Your brief") with bronze
  section labels and hairline rows grouped Project / Specification / Ground & budget / Contact /
  References. It updates on every change and labels missing rows as `Pending · step nn` instead
  of leaving blanks. On mobile it becomes a 54px-tall collapsible `<details>` panel with the
  same sheet inside. Pending value and pending-step contrast were raised to clear 4.5:1.
- **Rotating Detail buttons.** Continue, Submit Brief and the success-screen workspace link use
  the signature button: bronze ground, ivory label, circular icon container at the far right;
  on hover the ground becomes warm stone (`#d5c5aa`), the label turns charcoal, the icon
  container turns charcoal and the arrow travels and rotates 45°. Previous is the quieter
  variant with an outlined icon, and all actions have focus-visible rings.
- **Accessibility and motion.** `prefers-reduced-motion` now disables the step entrance
  animation, card hover lift, button hover lift, icon travel/rotation and all meter/selection
  transitions. Review "Edit" targets are 44×44px with tighter row padding; review rows,
  validation messages and field errors stay connected to their inputs (`aria-describedby` added
  to select fields too).
- **Preserved behaviour.** All eight steps and every original question/option remain:
  seven project types (including "Other" + description), five service choices, conditional
  specifications for interior/acoustics/joinery/construction/unsure, optional live-building
  question, location, budget and timeline, references, contact fields and review. Validation,
  step navigation, Previous/Continue, drag-and-drop and file picker uploads (format/size/limit
  checks, 1 MB storage cap, remove), per-row editing from review, live summary, autosaved draft
  (`nai-brief-draft-v2`), enquiry persistence (`nai-enquiries-v1`), reference generation and the
  WhatsApp handoff link (`wa.me/254736686529`) behave as before. The draft is emptied on submit
  exactly as in the previous implementation.

### 9.3 Functional audit detail

- Every project type selects correctly; "Other" reveals and validates the description field.
- Services hold multi-selection; interior, acoustic, joinery and construction follow-ups appear
  only for the relevant lines (verified hidden when not selected, visible when selected).
- Empty-submit validation blocks each step and focuses the first invalid control: step 1, step 2,
  step 3 (description + conditionals), step 4, step 5 (budget + timeline), step 7 (name + email
  format).
- References: drag-and-drop accepts a PNG via synthetic `DataTransfer`, rejects `notes.txt`
  with the format message, removing a row works, and the hidden file input still uploads.
- Review shows every entered value, including conditional rows, uploaded file name and phone;
  row "Edit" returns to the correct step with answers retained, and re-walking reflects the
  edited project type.
- Draft survives reload and prefills the form; submitting shows a reference
  (`NAI-YYYY-NNNN`), resets the draft to its empty state, stores a `brief-builder` enquiry with
  `specs`, `files` and `contact`, and renders the WhatsApp link.

### 9.4 Screenshots (scripts/shoot-brief-steps.mjs)

The script walks all eight steps at eight widths (1920, 1440, 1024, 768, 440, 393, 375, 360)
and asserts zero console errors, zero page errors and zero horizontal overflow at every step.

- **Full-page, all eight steps:** `screenshots/brief-step-01…08-1440.png` (desktop) and
  `screenshots/brief-step-01…08-393.png` (mobile).
- **Spot captures at the remaining widths** (steps 1, 4 and 8): 1920, 1024, 768, 440, 375, 360.
- Total: 34 brief-step captures. Inspected for spacing, label wrapping, touch-target size, sticky
  summary alignment and mobile overflow; the earlier review-link/chip-size issues found during
  this pass were fixed and re-captured.