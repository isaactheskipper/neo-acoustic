# Neo Acoustic & Interiors — website concept

A full multi-page website redesign for **Neo Acoustic & Interiors** (Nairobi): a design-system-driven
Vite + React 19 + TypeScript build with 16 routes, a qualified-enquiry brief builder, a demo enquiry
workspace, an interactive acoustic guide, per-page SEO, and Playwright journey tests.

This is a **concept build from verified public research only** — see `RESEARCH.md` for the source
material and the list of facts deliberately *not* invented (prices, dates, staff numbers, etc.).
All photography is illustrative; see `ASSET_SOURCES.md`.

## Documents

| File | What it is |
|---|---|
| `RESEARCH.md` | Verified company facts, services, projects, contacts; explicit unverified list |
| `IMPROVEMENT_AUDIT.md` | Audit of the previous concept and the plan this build follows |
| `KENS_TO_NEO_DESIGN_MAPPING.md` | Evidence-based mapping of the Kens Metal design system onto Neo (wave 2) |
| `QA_REPORT.md` | Build/lint/test/screenshot results and known limitations |
| `ASSET_SOURCES.md` | Imagery policy (illustrative stand-ins) and the full asset inventory |

## Quick start

```bash
npm install
npm run dev        # dev server
npm run build      # type-check + production bundle → dist/
npm run preview    # serve the production build
npm run lint       # ESLint
npx playwright test  # 16 journey tests (desktop + mobile)
npm run shoot      # 42 screenshots + console-error / overflow sweep
```

## Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | Company story |
| `/services`, `/services/:slug` | Services overview + 4 service pages |
| `/projects`, `/projects/:slug` | Project index + 4 case studies |
| `/industries` | Industries served |
| `/how-we-work` | Process |
| `/insights`, `/insights/:slug` | Insights index + 3 articles |
| `/acoustic-guide` | Interactive acoustic explainer |
| `/contact` | Contact form + call / WhatsApp / email |
| `/brief` | Multi-step project brief builder → enquiry with `NAI-YYYY-NNNN` reference |
| `/studio` | Demo enquiry workspace (local repository viewer) |
| `/company` | Printable company profile |
| `*` | 404 |

## Architecture

- **Design system** — `src/styles/tokens.css` defines the palette (charcoal `#252522`, warm stone
  `#D5C5AA`, ivory `#F4F0E8`, bronze `#967653`, deep neutral `#171815`) on the Kens Metal role
  architecture (ink / paper / signal / on-dark / line, fluid type and spacing scales); General Sans
  (display) + Instrument Sans (body) are self-hosted from `public/fonts/`;
  `base.css` / `components.css` / `forms.css` / `print.css` build on those variables. See
  `KENS_TO_NEO_DESIGN_MAPPING.md`.
- **Typed data layer** — `src/data/` (`company`, `services`, `projects`, `industries`, `articles`,
  `guide`); pages render from data, not inline copy.
- **Enquiry repository** — `src/lib/enquiries.ts` abstracts persistence (currently `localStorage`
  demo mode, swap-ready for a real API).
- **Routing & shell** — `react-router-dom` with route-level code splitting (`src/App.tsx`); shared
  `Header` (sticky, services mega-menu), `MobileNav` (dark full-screen drawer), `PageHero`
  (breadcrumbs + spec rows), `SectionHead`, `CtaBand`; focus-on-route-change, skip link.
- **SEO** — `src/components/Seo.tsx` sets per-page titles/descriptions/OG; LocalBusiness JSON-LD is
  generated only from verified fields.
- **Motion** — `motion` with reduced-motion fallbacks (`src/components/Reveal.tsx`).

## Testing & QA

- `tests/journeys.spec.ts` — the nine customer journeys from the brief, run at desktop (1440) and
  mobile (iPhone 12) viewports; see `QA_REPORT.md` for the latest results.
- `scripts/shoot.mjs` — captures every key page at 7 widths (1920→360) and fails loudly on console
  errors or horizontal overflow; output lands in `screenshots/`.
- Journey tests run against the production build via `vite preview` on port 4173.

## Launch checklist (before going live)

1. Swap the `localStorage` enquiry repository in `src/lib/enquiries.ts` for a real API/mail route.
2. Remove `/studio` from navigation (it is a demo surface).
3. Replace illustrative photography with client-owned images and drop the disclaimers per
   `ASSET_SOURCES.md`.
4. Add the missing verified facts as the client supplies them (see `RESEARCH.md` unverified list).