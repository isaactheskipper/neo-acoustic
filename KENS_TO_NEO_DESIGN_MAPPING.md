# Kens Metal → Neo Acoustic design mapping

Evidence base: direct inspection of the Kens Metal source at
`/home/isaac/Documents/Default Project/kens-metal-concept/src` (tokens.css, base.css,
components.css, pages.css, quoteBuilder.css, Header.tsx, MobileNav.tsx, PageHero.tsx,
SectionHead.tsx, CtaBand.tsx, Footer.tsx, Home.tsx, QuoteBuilder.tsx).
No values below are guessed; every measurement and hex is quoted from that source.

## 1. Typography — adopted verbatim

Kens Metal's actual font system (`src/styles/base.css` lines 8–49, `tokens.css` lines 36–38):

| Role | Kens Metal | Adopted for Neo Acoustic |
|---|---|---|
| Display / headings / nav / buttons | **General Sans** 400/500/600/700 (`/fonts/general-sans-*.woff2`) | Same files, copied into `public/fonts/` |
| Body / supporting copy | **Instrument Sans** 400–700 + italic (`/fonts/instrument-sans*.woff2`) | Same files |
| Mono / metadata labels | Instrument Sans styled as uppercase tracked "mono" role | Same role |

The full fluid type scale is transferred unchanged (`tokens.css` lines 41–53):
`--fs-xxs` 0.70→0.78rem, `--fs-body` 1→1.0625rem, `--fs-h1` 2.1→3.6rem,
`--fs-h2` 1.75→2.75rem, `--fs-display` 2.6→4.5rem, etc.
Heading treatment also transfers verbatim: weight 600, `letter-spacing: -0.032em`,
`line-height: 1.14`, `text-wrap: balance` (base.css lines 80–93).

The previous Neo pairing (Manrope/Inter via @fontsource) is removed.

## 2. Colour system — Kens structure, Neo identity

Kens' palette roles (`tokens.css` lines 3–28) and how each maps to Neo's warm
architectural identity. Neo keeps its charcoal/ivory/bronze brand; Kens' *role
architecture* (ink / paper / signal / on-dark / line) is what transfers.

| Kens role | Kens value | Neo value | Where used |
|---|---|---|---|
| `--ink` | `#0e100f` | `#1a1b17` (graphite-charcoal) | Dark bands, footer, hero scrim text, mega-menu intro |
| `--ink-2/3`, `--steel` | `#151816/#1d211e/#2a2f2b` | `#22231e/#2c2d26/#3a3b33` | Layered dark surfaces |
| `--paper` | `#f2efe7` | `#f4f0e8` (Neo ivory) | Page ground |
| `--paper-2/3`, `--concrete` | `#e9e5da/#ded9cc/#c9c5ba` | `#ece5d6/#e0d8c6/#cfc7b2` | Alt bands, panel fills |
| `--signal` | `#c8401e` (safety red-orange) | `#967653` (Neo bronze) | Accent rules, active nav underline, progress, selected states |
| `--signal-deep` | `#a8320f` | `#77573a` (4.5:1 on ivory) | Accent text, hover |
| `--signal-bright` | `#f08a4b` | `#c9a26f` | Accent on dark grounds |
| `--muted` / `--muted-2` | `#5a5d53/#6f7268` | `#4c4c45/#6d6b60` | Supporting copy |
| `--on-dark` / `--on-dark-muted` | `#f2efe7/#a9a69b` | `#f4f0e8/#b6b1a4` | Dark-ground text |
| `--line*` | rgba ink/paper lines | same rgba structure | Dividers everywhere |
| `--success`, `--danger` | `#1f6b45/#a8231b` | `#3e6b4f/#a03b2e` | Status, validation |

Adaptation rule honoured: bronze (not a hot signal colour) carries the accent role,
because copper-red on an interiors brand would read as industrial. Kens' *usage
discipline* transfers instead of its hex: accent appears on nav underlines, active
states, mono-labels, selection rings, one CTA per view — never as decoration.

## 3. Layout & spacing — adopted

- Containers: `--container: 1440px`, `--container-wide: 1520px` (header), `--container-narrow: 850px`;
  gutter `clamp(20px, 4vw, 48px)` (tokens.css lines 65–68).
- Section rhythm: `--section-y: clamp(72px, 8vw, 120px)`, `--section-y-sm: clamp(48px, 5.5vw, 80px)`.
- Header height `--header-h: 84px` (64px under 620px).
- Spacing scale 0.25→7.5rem (tokens.css lines 74–86).
- Radius scale: sharp 2px technical/metadata, 6px images/chips, 8px fields/buttons,
  10px cards, 12px panels (tokens.css lines 90–99).
- Motion: `--ease cubic-bezier(0.22,0.61,0.36,1)`, 0.16/0.28/0.6s durations.

## 4. Element-by-element mapping

| Kens Metal element (evidence) | Neo Acoustic adaptation |
|---|---|
| **Utility bar** — dark strip, location + certification + phone/email, 38px (components.css 6–56) | Same bar: "Muguga Green Road, Westlands, Nairobi" + "Building since March 2009" + phone/email |
| **Sticky paper header**, 84px, border-bottom, scroll shadow (components.css 59–100) | Identical structure; Neo wordmark + logo mark instead of Kens logo image |
| **Desktop nav** with signal underline on hover/active (components.css 113–161) | Same: Services (mega panel), Projects, Industries, How we work, About, Insights, Contact |
| **Mega menu** — dark intro column + light directory grid + foot CTA (Header.tsx 126–250, components.css 199–421) | Services mega panel: dark intro ("Four lines. One accountable team."), 4 service links with index numbers, foot CTA to the brief builder |
| **Header CTA** `btn-signal` (Header.tsx 264) | "Discuss your project" → `/brief` |
| **Mobile nav** — full-screen dark drawer, accordion sections, focus trap, contact foot (MobileNav.tsx) | Same component pattern: Services accordion (4 services), direct links, CTA, contact foot |
| **Home hero** — full-bleed photo, eyebrow row, display h1, lede + actions, 4-stat rail over image (Home.tsx 26–89, pages.css 6–146) | Same composition: architectural interior photo, "Nairobi / Building since March 2009" eyebrow, headline, lede, Explore projects + Discuss CTAs, stat rail (Founded 2009 · 4 service lines · In-house joinery · Tested acoustics) |
| **SectionHead** — mono-label + h2 left, aside paragraph + link-arrow right (SectionHead.tsx, components.css 883–920) | Adopted as a shared component on every section |
| **Service rows** — indexed editorial rows instead of a card grid (Home.tsx 199–222, pages.css 415–484) | Homepage services become indexed rows: 01–04, name, summary, capability chips, arrow |
| **Dark sector band** with interactive rows + sticky visual (pages.css 268–412) | Industries served as dark band rows (5 industries), each linking to its verified project |
| **Split** — media + body with mono-label, split-list spec rows (pages.css 487–556) | Company intro split; fact rows as spec list |
| **PageHero** — grid-paper background, breadcrumbs, label + h1 + lead, aside spec rows (PageHero.tsx, components.css 791–880) | All inner pages: breadcrumbs, service/company mono-labels, aside rows (e.g. services offered, location, record) |
| **Product cards** — 3:2 media, index chip, meta row, hover lift (components.css 940–1059) | Project cards: image-led, category meta, hover lift, "Read the case" foot |
| **CTA band** — dark, grid texture, oversized h2 + side copy + actions (CtaBand.tsx, components.css 1163–1214) | Same band: "Begin with a site visit and a measured brief." + brief/phone actions |
| **Footer** — dark, 4 columns, mono column heads, contact icons, legal row (Footer.tsx, components.css 636–788) | Same IA: brand + Services + Company + Contact, demo disclaimer retained |
| **Buttons** — `.btn` 50px min-height, General Sans, translateY hover, arrow nudge; `btn-signal/outline/ghost-light/sm/block` (base.css 334–423) | Adopted verbatim with bronze as the signal variant |
| **Link-arrow** — bottom-border text link with arrow gap growth (base.css 426–463) | Adopted verbatim |
| **Forms** — mono uppercase labels, 48px fields, ink focus ring, custom select chevron (base.css 466–569) | Adopted verbatim across contact + brief builder |
| **Quote builder** — 6-step clickable progress chips, panel + sticky dark live summary, type cards, dropzone, review groups, success block (QuoteBuilder.tsx, quoteBuilder.css) | Brief builder rebuilt on this exact pattern: 8 steps, clickable progress, sticky live summary, service-conditional questions, drag-and-drop uploads, review with per-row edit, demo confirmation |
| **Accordions** — `details/summary` with rotating plus icon (components.css 1245–1279) | Service page FAQs and acoustic guide use the same pattern |

## 5. Workflow mapping (quotation → project brief)

| Kens quotation flow | Neo brief builder |
|---|---|
| Step chips 01–06, completed ticks, click-back enabled | Step chips 01–08 (Type, Services, Specifications, Location, Budget & timeline, References, Contact, Review) |
| Conditional spec fields per project type | Conditional questions per service line (acoustic problem/environment, interior space type, joinery item, construction scope) |
| Sticky dark live summary panel; mobile `<details>` fallback | Same panel + mobile fallback |
| Validation per step, error summary, focus first invalid | Same, plus per-row Edit on review |
| Draft persistence | localStorage draft (existing behaviour kept) |
| Saved reference + optional WhatsApp handoff | Saved reference in demo store (`/studio`) + optional WhatsApp handoff; demo status is explicit everywhere |

## 6. What is NOT copied

- No industrial imagery, copper-red signal colour, or metal-industry copy.
- No fabricated statistics: the hero stat rail uses only verified facts
  (founded March 2009, four service lines, in-house workshop, before/after testing).
- No Supabase/dashboard layer: Neo keeps its local-only `/studio` demo workspace.