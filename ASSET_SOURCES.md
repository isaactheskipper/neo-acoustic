# Asset sources — imagery policy and inventory

**Every photograph on this site is an AI-generated, illustrative stand-in.** Neo Acoustic & Interiors
publishes no project photography, so no image here depicts an actual company project, staff member
or site. This document records that policy, where it is enforced, and the full inventory.

## Policy

1. **No invented evidence.** Generated images are never presented as photographs of real AMREF HQ,
   Summit Apartments, the chapel or school work. Where images appear on case-study or services
   pages, the page carries a visible disclaimer.
2. **Disclaimers on every surface that could mislead.** Currently enforced in:
   - `src/pages/Home.tsx` — "Project imagery is illustrative: the company publishes no project
     photography."
   - `src/pages/Projects.tsx` — "All imagery on this site is illustrative: the company publishes no
     project photography…"
   - `src/data/projects.ts` — the data module carries the same comment at its head so future edits
     inherit the rule.
3. **Swap-ready.** Images live behind typed data modules (`src/data/services.ts`,
   `src/data/projects.ts`). Replacing a stand-in with a real client photograph is a one-line data
   change plus removal of the disclaimer on that page — no component edits.
4. **Web-weight budget.** Each file is ≤1600px wide and 40–300 KB (most under 180 KB; library total
   ≈3.0 MB for all 29 files, of which only 17 are referenced by pages).

## Inventory

29 files in `src/assets/images/`. "Used" means imported by a page or data module today.

### Used on pages (17)

| File | Used by | Subject |
|---|---|---|
| `interior-detail.jpg` | Home (hero) | Warm interior detail |
| `architecture-blueprint.jpg` | Home (intro band) | Blueprint / drawings |
| `construction-workers.jpg` | Home, About | Workers on site |
| `carpenter-tools.jpg` | About | Workshop tools |
| `interior-living-warm.jpg` | Services data | Interior design & fit-outs |
| `studio-mixing-desk.jpg` | Services data | Studio acoustics |
| `kitchen-cabinetry.jpg` | Services data | Cabinetry / joinery |
| `office-meeting.jpg` | Projects data | Meeting room |
| `office-workspace.jpg` | Projects data | Open-plan office |
| `office-interior.jpg` | Projects data | Office interior |
| `church-interior.jpg` | Projects data | Church interior |
| `auditorium-hall.jpg` | Projects data | Auditorium |
| `classroom-learning.jpg` | Projects data | Classroom |
| `classroom.jpg` | Projects data | Classroom |
| `hotel-exterior.jpg` | Projects data | Hotel exterior |
| `hotel-room.jpg` | Projects data | Hotel room |
| `hotel-bedroom.jpg` | Projects data | Hotel bedroom |

Note: project cards deliberately use generic room/venue types, not the named project, because the
real projects have no published photography. The disclaimers above make this explicit.

### Unused, kept for future pages (12)

`acoustic-lounge`, `bedroom-suite`, `construction-site`, `hero-luxury-living-room`,
`interior-apartment`, `interior-sofa-lounge`, `interior-wood-accents`, `kitchen-modern`,
`office-lounge`, `recording-studio`, `warehouse-floor`, `woodwork-workshop`.

### Non-photographic assets

- `public/favicon.svg` — brand mark drawn for this project (letterform tile in the site palette).
- Fonts — Manrope and Inter via Fontsource (`@fontsource/manrope`, `@fontsource/inter`), bundled as
  real woff2 files at build time; no CDN dependency.
- No third-party stock photography is used anywhere.

## Before launch

When the client supplies real photography: drop files into `src/assets/images/`, update the two
data modules, and delete the disclaimer lines listed in the policy section. Until then the site
must keep shipping these disclaimers.