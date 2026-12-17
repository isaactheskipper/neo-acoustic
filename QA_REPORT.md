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

All nine brief journeys pass on both desktop (1440×900) and mobile (iPhone 12, 390×844):

1. Homepage → service page (card link lands on `/services/interior-design`, h1 correct).
2. Homepage → project case study (`/projects/amref-hq`).
3. Project brief builder end to end — six steps, radio + select inputs, review screen, submit,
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