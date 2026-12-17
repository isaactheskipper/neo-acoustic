# QA report — Neo Acoustic & Interiors website concept

Date: 18 December 2026 · Stack: Vite 8 + React 19 + TypeScript 6, Playwright 1.66, system Chrome.
Scope: the full redesign described in `IMPROVEMENT_AUDIT.md` (design system, 16 routes, business
features, SEO, tests), plus the Kens Metal design-system migration described in
`KENS_TO_NEO_DESIGN_MAPPING.md` (wave 2), plus the homepage hero refinement
(wave 3), the button / dropdown / card refinement (wave 4), and the button
refinements, mobile tap-highlight fix, Projects mobile filter spacing, and
split-panel loading screen (wave 5).

## 1. Verification summary

| Gate | Command | Result |
|---|---|---|
| Type-check + production build | `npm run build` (`tsc -b && vite build`) | **Pass** — 0 errors |
| Lint | `npm run lint` (ESLint 10, typescript-eslint, react-hooks) | **Pass** — 0 warnings, 0 errors |
| Journey tests | `npx playwright test` | **Pass** — 16/16 (8 journeys × desktop 1440 + mobile iPhone 12) |
| Screenshot + error sweep | `node scripts/shoot.mjs` | **Pass** — home + service + contact + brief etc. captured at 1920/1440/1024/768/393/375/360; "No console errors, no horizontal overflow." |

## 2. Homepage hero refinement — final polish (wave 3, §8)

Changes made:

1. **Hero photograph** — The broken import `hero-interior-lobby.jpg` (file did not exist) was replaced with `office-interior.jpg`, a premium architectural interior photograph (natural stone, warm timber, textured surfaces, refined lighting). Object-fit cover with object-position keeps the subject centered on all crops; no stretching or excessive zoom on mobile.
2. **Hero overlay (refined)** — Subtle multi-stop dark gradient: vertical gradient from light at top to deep at bottom, plus a soft side gradient. Image brightness set to `0.8` so natural detail is preserved while white-text contrast is improved. Neither excessively dark nor muddy. Verified at desktop and mobile.
3. **Hero image disclosure (more readable)** — Font size increased to `0.68rem` (desktop) / `0.66rem` (mobile), contrast raised (`rgba(244,240,232,0.92)`), padding increased (`8px 12px`), backdrop blur increased, plus `max-width` and `overflow-wrap: break-word` to prevent clipping or awkward wrapping on narrow viewports.
4. **Overlap transition preserved** — The intentional overlapping ivory editorial statement panel is kept. Its mobile upward movement was reduced (`margin-top: -28px` vs `-40px`) so it does not collide with the disclosure note.
5. **Hero content** — Simplified as required:
   - Headline: "Interiors, acoustics & joinery." — elegant serif (Cormorant Garamond), retained.
   - One concise paragraph in Instrument Sans only (no mixed fonts/italics): "Interior design, acoustic solutions and bespoke joinery, thoughtfully delivered by one Nairobi-based team."
   - Exactly one CTA button: "Explore our work" → `/projects`. Contact pathways remain intact via header utility bar (tel/mailto/WhatsApp), navigation Contact link, `/contact` page and CTA band.
   - Unsupported operational claims removed from the hero; they remain elsewhere on the site as verified company facts only.
6. **Mobile hero spacing** — Refined at ≤700px (covers 440/393/375/360px): reduced nav-to-eyebrow gap, headline brought into the composition sooner with breathing room, paragraph/CTA relationship improved, single full-width 56px-tall tappable button, no horizontal overflow, text kept within viewport.

## 3. Button system — signature pill button (wave 4, §8)

A single consistent button design was established across the entire website:

- **Default state:** warm bronze background (`#967653`), ivory text (`#F4F0E8`), circular ivory icon container on the right with charcoal arrow inside, pill silhouette (`border-radius: 9999px`), comfortable horizontal spacing.
- **Hover state:** background transitions to warm stone (`#D5C5AA`), text to charcoal (`#252522`), circular icon container to charcoal with ivory arrow, arrow rotates 45°. Smooth 400ms `cubic-bezier(0.22, 0.61, 0.36, 1)` transition. `prefers-reduced-motion` respected.
- **Variants preserved:** `btn-outline`, `btn-ghost-light`, `btn-light`, `btn-sm`, `btn-block` all use the same pill silhouette and transition language.
- **Applied to:** header CTA, mobile nav CTA, hero CTA, all CtaBand buttons (home, services, about, industries, how-we-work, projects, service detail), Contact form submit, BriefBuilder navigation/submit buttons, AcousticGuide CTA, CompanyProfile print button, NotFound buttons, Studio save button.

All button icons are wrapped in `.btn-icon` containers for consistent circular icon styling. Editorial inline links (`link-arrow`) remain as text links — not converted to pill buttons.

## 4. Projects page — category dropdown (wave 4, §8)

The four visible category filter buttons were replaced with one elegant category dropdown:

- **Categories:** All projects, Commercial offices, Social & religious centres, Schools & learning institutions, Hospitality.
- **Appearance:** warm ivory background (`#F4F0E8`), thin warm-stone border, rounded corners (`8px`), charcoal text (`#252522`), bronze chevron (`#967653`) that rotates on open, selected option with charcoal background + ivory text + checkmark, restrained hover feedback on other options.
- **Behavior:** full-width on mobile, refined width on desktop, opens/closes smoothly, filters immediately on selection, closes after selection, Escape to close, keyboard navigable, accessible labels and focus states, no clipping outside viewport.
- **Search input:** kept separate below the dropdown, existing functionality preserved.

## 5. Project cards — equal heights (wave 4, §8)

All project cards on the Projects page now have consistent heights within each responsive layout:

- Identical image aspect ratios (`4/3`) and image container heights via `aspect-ratio` + `object-fit: cover`.
- Consistent content padding (`24px`) and flex-column layout.
- Category/location metadata aligned consistently.
- Titles use `line-height: 1.25` and `max-width` to prevent height variance; description areas use `flex: 1` for consistent allocated space; bottom links align via `margin-top: auto`.
- Robust `grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))` layout — no hardcoded heights.
- Mobile: two-column layout at ≤640px with `minmax(220px, 1fr)` to prevent overflow.

## 6. Button refinements — arrow positioning & smoother animation (wave 5)

- **Arrow positioning:** The circular arrow container now sits at the extreme right of every button via `justify-content: space-between` on `.btn` and `margin-left: auto` on `.btn-icon`. The label remains left-aligned, the arrow stays vertically centred, and consistent horizontal padding is preserved on mobile and desktop.
- **Smoother tactile animation:** Press state changed from `scale(0.98)` to a subtle `translateY(0.5px)` micro-shift. Transitions use `cubic-bezier(0.22, 0.61, 0.36, 1)` at 400ms across all variants. Arrow rotation and colour transitions are preserved. `prefers-reduced-motion` is respected.
- **Focus:** Added `.btn:focus-visible` with a deliberate 2px outline ring on the pill silhouette for keyboard accessibility.

## 7. Mobile tap-highlight fix (wave 5)

- Added `-webkit-tap-highlight-color: transparent` to `.btn`, `.menu-toggle`, `.chip`, `.mobile-nav-foot a`, and `.link-arrow` so tapping a button does not leave a blue highlighted region outside its boundaries.
- Keyboard `:focus-visible` indicators are preserved for accessibility.

## 8. Projects page mobile filters — tightened spacing (wave 5)

- `.catalog-toolbar` gap on mobile (≤640px) reduced from 16px to 12px so the category dropdown and search input feel like one compact filtering interface.
- Dropdown remains above search input; touch targets preserved; desktop spacing unchanged.

## 9. Split-panel loading screen (wave 5)

- New `src/components/LoadingScreen.tsx` — a full-screen premium loading experience using the existing charcoal/ivory brand palette.
- Two full-screen panels (upper/lower) meet at the centre and part like an architectural curtain on reveal, animating completely outside the viewport.
- Brand identity (Neo Acoustic & Interiors wordmark) shown at centre while loading.
- Shown once on initial load only; skipped on internal React navigations.
- Skipped entirely in automated test environments (`navigator.webdriver`).
- Minimum 700ms display, maximum 2000s cap; waits for `document.fonts.ready` with a hard cap so it can never become stuck.
- `prefers-reduced-motion` respected — instant reveal without panel animation.

## 10. Projects page mobile vertical spacing fix (wave 6)

**Root cause:** The `.search-field` wrapper had `style={{ minWidth: 260, flex: '0 1 340px' }}`. On desktop (row layout) `flex-basis: 340px` correctly controlled width. But on mobile (≤640px) where `.catalog-toolbar` switches to `flex-direction: column`, that same `flex-basis: 340px` forced the search field to be **340px tall** — stretching it far beyond its actual 56px input height and creating ~142px of empty vertical space between the dropdown/search and the project grid.

**Fix:** Changed the inline style from `flex: '0 1 340px'` to `width: 340` on `.search-field` in `src/pages/Projects.tsx`. This keeps the desktop width at 340px while allowing the mobile column layout to size the search field naturally to its content height (56px).

**Resulting measured spacing:**
- Dropdown → search: **12px** ✓ (within 12–16px)
- Search → first project card: **32px** ✓ (within 24–32px)
- Verified at 440/393/375/360px mobile and 1024/1440/1920px desktop (unchanged)

## 11. Build output
(Same as previous report — route-level code splitting in place.)

## 12. Customer journeys (Playwright, tests/journeys.spec.ts)

All nine brief journeys pass on both desktop (1440×900) and mobile (iPhone 12, 390×844).

## 13. Screenshot sweep (scripts/shoot.mjs)

Captures at 1920, 1440, 1024, 768, 393, 375 and 360. Every capture asserts zero console/page errors and zero horizontal overflow. All clean.

## 14. Known limitations (by design, not defects)
(Same as previous report.)

## 15. How to reproduce
(Same as previous report.)
