# Wave 4 — Quality, functionality and dark-mode audit checklist

Date: 18 December 2026 · Scope: full website (`/home/isaac/neo-acoustic-redesign`).

Findings below come from reading every route/component, the CSS layers, the enquiry store and the
existing Playwright suite, plus rendered measurements in Chrome at 1920 → 360 px.

## A. Projects page — cards and images

| # | Defect found | Root cause | Intended correction |
|---|---|---|---|
| A1 | Card heights differed between rows at 768 px (512 px vs 496 px), and at 440/393/375/360 px (566/641/657/653 vs 612/663/696/691 px). | `.journal-grid` uses auto-height implicit rows; each row sizes independently, so longer descriptions in row 2 create a taller second row. | Give the grid equal track sizing (`grid-auto-rows: 1fr`), stretch every grid item/card, and keep a consistent card structure with the CTA pinned to the bottom. |
| A2 | Projects page cards had no "Read the case" label; the bottom row only showed the service list, unlike the homepage cards. | Projects.tsx used a different card footer from Home.tsx. | Standardise the card footer to `Read the case` + arrow at the bottom; move services to a dedicated metadata line above it. |
| A3 | Mobile Projects grid was still two columns at 440–360 px (cards only 153–189 px wide, 101–125 px images, descriptions 10–13 lines tall). | `.journal-grid` had no mobile single-column rule (only `.card--feature` collapsed at 980 px). | Collapse `.journal-grid` to one readable column below 700 px; keep two columns at tablet/desktop. |
| A4 | Image containers relied on implicit flex sizing and had no per-image positioning hook; media ratios varied only in source files. | No `flex: none`, width rule or per-project `object-position`. | Fix `.card__media` to a uniform 3:2 box with fixed dimensions, `object-fit: cover`, `object-position` from project data where composition needs it, and no stretching. |
| A5 | Title/description starts could misalign between cards when a title wrapped to two lines. | No reserved title rhythm. | Reserve a consistent two-line title minimum and let the description flex to fill the card while the metadata/CTA stay pinned bottom. |

## B. Projects page — filters and mobile spacing

| # | Defect found | Root cause | Intended correction |
|---|---|---|---|
| B1 | Category filtering was a wrapping chip row (200 px tall at 393 px across four rows) with no category dropdown, contrary to the required dropdown + search + grid flow. | Projects.tsx rendered five `.chip` buttons with an inline-styled toolbar; no `.catalog-toolbar` CSS existed. | Replace with one labelled native Category `<select>` styled in the site's field language (same 56 px height as search), keeping the search field, combined filtering, empty state and clear-filters action. |
| B2 | Mobile toolbar composition had no controlled vertical rhythm; inline styles made spacing accidental. | All layout/spacing was inline on `.catalog-toolbar` and the search wrapper. | Move toolbar layout to CSS: desktop dropdown + search in a row (16 px gap); mobile stacked column with 14 px dropdown→search gap and 28 px search→grid gap. |
| B3 | Dropdown/search/empty-state needed verification in both themes and with keyboard. | Native selects/inputs had light-only backgrounds and hardcoded focus colours. | Tokenised field/search surfaces and focus rings; test open/select, combined filters, empty state, clear, and keyboard use in light + dark. |

## C. Project Brief Builder — step-by-step and controls

| Step | Questions / controls found | Status in wave 3 | Defect / gap | Correction |
|---|---|---|---|---|
| 1 Type | 7 project-type radio cards; conditional "Describe your project" text input for Other; required radio + conditional required text | Radio markup was real radios with visible check disc and keyboard support | Radio group error was not linked to inputs; validation focus could query stale DOM before React flushed; error `<p>` had no live role | Add group `aria-describedby`, error ids/role, post-render focus manager; keep single-choice radios only. |
| 2 Services | 5 service checkbox cards; required at least one | Checkboxes with visible selected state | Group error not linked | Add `aria-describedby`/error id and post-render focus; keep multi-select checkboxes only. |
| 3 Specifications | Description textarea (min 15 chars, required); conditional Acoustic environment select, Acoustic problem select, Space type text, Joinery items multi-choice, Construction scope select, optional live-building select | Uses native selects, text input/textarea, aria-describedby on selects; joinery used `button[aria-pressed]` | Joinery multi-choice was buttons, not checkboxes; fieldsets used `<span>` instead of `<legend>`; error spans not all tied to inputs; hints/errors replace each other | Convert joinery to real checkbox labels with a visible check mark and keyboard focus; use `<legend>` for every group; connect errors via `aria-describedby`/ids and keep messages live; add autocomplete where appropriate. |
| 4 Location | Town or area text input; required | TextField | No autocomplete hint; hint/error id linking was partial | Add `autoComplete` support, link hint/error ids. |
| 5 Budget | Budget radio groups (6) + Timeline radio groups (4); both required | Real radios in card labels; no group error link; legends were spans | Add fieldsets with legends, group-described errors, post-render focus; verify single-choice keyboard. |
| 6 References | Drag-and-drop zone; hidden file input accepting JPEG/PNG/WebP/PDF; max 5 files, 5 MB each; up to 1 MB stored in browser, larger noted only | Upload button was a `<label>` (not keyboard focusable by itself); no live role on file errors; no focus target | Make "Choose files" a real button triggering the hidden input, add focus/description linkage, live error region, keep drag-and-drop and remove buttons (44 px), verify rejection messages and limits. |
| 7 Contact | Name (required), Email (required, regex), Phone (optional, tel) | TextFields | No `autoComplete`/`inputMode`; errors not tied to hint ids when both exist | Add autocomplete/inputMode and error/hint linkage; verify validation and focus. |
| 8 Review & submit | Live summary groups, per-row Edit, reference list, demo notice, Save brief button | Review Edit buttons fixed to 44 px earlier; but summary "Edit" targets, review grouping and submit handling needed audit | Submit validation errors didn't focus first invalid after step change; `sent` only saved ref/file count (no WhatsApp message content); success did not scroll/focus; draft was removed then immediately rewritten as empty by autosave; storage write errors were swallowed; WhatsApp link had no brief context | Validate all steps and move to first invalid with focus after render; capture submission summary before clearing; prefill verified WhatsApp handoff with reference + brief summary; clear draft key genuinely via skip-autosave flag; catch storage failures and show honest error; scroll/focus success panel. |

### Navigation and scrolling defects (Phase 6)

| # | Defect found | Root cause | Intended correction |
|---|---|---|---|
| N1 | Continue, Previous, rail jumps and review Edit all called `window.scrollTo({ top: 0 })`, sending the visitor to the top of the website instead of the next question. | Hardcoded scroll-to-top in `next/back/goTo/submit`. | Remove all scroll-to-top calls from step navigation. After the new step renders, scroll the active `.qb-step` (question heading + first cards/fields) into view with `scroll-margin-top: calc(var(--header-h) + 24px)`, using smooth motion unless reduced motion is set. |
| N2 | Validation failure focused the first invalid control synchronously before React had flushed `aria-invalid`. | DOM query immediately after `setErrors`. | Use an effect/requestAnimationFrame focus manager that focuses the first invalid control after render and scrolls it into view clear of the sticky header. |
| N3 | First invalid control on a failed review submit returned to the wrong step without moving focus. | Same state/DOM timing issue. | Persist a focus request across step change; focus and scroll after render. |

### Attachments and submission verification

| # | Item | Intended correction |
|---|---|---|
| F1 | Accepted types/size/limit | Verify JPEG/PNG/WebP/PDF accepted, `.txt` and >5 MB rejected, 5-file limit enforced, removal works, small files keep data URL and larger files are metadata-only. |
| F2 | Storage/persistence | Draft saves to `nai-brief-draft-v2` and reloads/prefills; submit clears draft key genuinely; enquiry stores in `nai-enquiries-v1` with `source: brief-builder`, `specs`, `files`, `contact`; storage failure is reported instead of claiming success. |
| F3 | Submission payload | Verify every original field and conditional answer is present in the stored enquiry; reference format `NAI-YYYY-NNNN`; success copy states browser-only storage and that nothing was sent. |
| F4 | WhatsApp handoff | Keep verified `https://wa.me/254736686529`; prefill the message with the reference and brief details so the handoff carries the correct information while remaining a manual WhatsApp action. |

## D. Website-wide light and dark mode

| # | Defect found | Root cause | Intended correction |
|---|---|---|---|
| D1 | No theme system; all colours were light-only with 89 hardcoded colour values. | Tokens had one static palette and many components mixed text `--ink` with dark surfaces and `--paper` with foregrounds. | Introduce theme-scoped semantic tokens in `tokens.css` (fixed brand palette + light/dark roles for background, surface, text, muted, lines, accent, field, selection, success/danger, inverse bands). Migrate CSS to tokens; no duplicated page styles. |
| D2 | No theme switch, no persistence, no OS-preference handling, and risk of wrong-theme flash on first paint. | No theme provider or pre-paint script. | Add `ThemeProvider` + shared `ThemeToggle` (sun in light, moon in dark, rotating icon, rounded, focusable, accessible label), sync across header and mobile nav, persist explicit choice (`neo-theme`), follow OS until explicit choice, and add an inline pre-paint script in `index.html`. |
| D3 | Hardcoded `#ece3d2`, `rgba(255,255,255,…)`, `#fff`, `#fffdf9`, `#fff`/`#1a1b17` mixes in forms, buttons, cards, hovers and status chips. | Light-only values outside tokens. | Add tokens for field surfaces, selected/raised/hover/review/dropzone/icon tiles, input focus, success/danger soft, shadows and selection; audit every component for contrast in both themes. |
| D4 | Dark palette must be architectural, not inverted: main `#171815`, secondary `#22231F`, elevated `#30312D`, text `#F4F0E8`, secondary text `#C9C2B7`, bronze accent `#B99A73`. | — | Apply those exact dark values to semantic roles; keep dark bands/utility bar/footer/spec sheet legible with fixed on-dark tokens; verify body/header/cards/fields/dropdowns/tables/mobile drawer/footer/statuses in both themes. |

## E. Website-wide button consistency (Rotating Detail)

| # | Defect found | Root cause | Intended correction |
|---|---|---|---|
| E1 | Primary buttons were split between the old `.btn-signal` (square arrow, darker hover) and the newer brief-builder `.btn-detail`; Rotating Detail was only used inside `/brief`. | Partial wave-3 application. | Apply one shared `.btn-detail` treatment to primary CTAs across the site: bronze ground, ivory label, circular icon container far right, charcoal arrow; hover warms to stone, charcoal label, charcoal circle + ivory arrow, arrow travels and rotates 45° over ~400 ms; focus-visible, active, disabled and reduced-motion states preserved. Keep quiet/outline/ghost variants for secondary actions. |

## F. Responsive and accessibility checks

| # | Check | Intended correction/verification |
|---|---|---|
| G1 | Every route at 1920, 1440, 1024, 768, 440, 393, 375, 360. | Zero horizontal overflow, no clipped text, header/mobile nav/theme toggle usable, card grids balanced, sticky header clearance, theme colours readable. |
| G2 | Projects page spacing/dimensions measured, not assumed. | Assert dropdown→search 12–16 px, search→grid 24–32 px on mobile; card/image dimensions equal; no overflow. |
| G3 | Forms accessibility: labels, legends, radio/checkbox semantics, errors/hints, focus, touch targets. | Add legends, described-by links, live regions, fieldset error announcements, 44 px interactive targets, visible focus rings in both themes. |
| G4 | Reduced motion. | Disable step animation, scroll animation, card lifts, button arrow rotation/travel and meter transitions under `prefers-reduced-motion`. |

## G. Automated QA and reporting

| # | Deliverable | Status |
|---|---|---|
| H1 | Projects tests: equal heights, image ratios, filters/search/combined/empty/reset, responsive, overflow. | Planned in `tests/quality.spec.ts` |
| H2 | Brief tests: all steps, radio/checkbox semantics, selects, validation, conditionals, Continue/Previous scroll, persistence, attachments, summary, review edit, submit, WhatsApp. | Planned in `tests/quality.spec.ts` + existing `tests/journeys.spec.ts` |
| H3 | Theme tests: OS preference, explicit toggle, persistence across routes/reload, mobile nav toggle, all routes in both themes. | Planned in `tests/quality.spec.ts` |
| H4 | `npm run build`, `npm run lint`, full Playwright suite, screenshot scripts (light + dark, desktop + mobile widths). | To run |
| H5 | Update `QA_REPORT.md` with defects, root causes, corrections, verification results, remaining limitations. | To update |
