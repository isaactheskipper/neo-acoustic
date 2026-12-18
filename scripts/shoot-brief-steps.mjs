/* Brief-builder step sweep: walks all eight steps at the required widths in
   light and dark themes, captures each step, checks theme application and
   sticky-header clearance, and asserts zero console errors / horizontal overflow.
   node scripts/shoot-brief-steps.mjs  →  screenshots/brief-step-NN-<width>[-dark].png */
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const CHROME = process.env.CHROME_PATH ?? '/usr/bin/google-chrome'
const BASE = 'http://localhost:4173'
const WIDTHS = [
  [1920, 1080],
  [1440, 900],
  [1024, 768],
  [768, 1024],
  [440, 900],
  [393, 873],
  [375, 812],
  [360, 780],
]
const THEMES = [
  { name: 'light', bg: 'rgb(244, 240, 232)', suffix: '' },
  { name: 'dark', bg: 'rgb(23, 24, 21)', suffix: '-dark' },
]
/* Full-page captures on the desktop and mobile reference widths;
   every width is still walked and checked for overflow / console errors. */
const FULL_CAPTURE = new Set([1440, 393])
/* At the remaining widths, capture the opening, middle and review steps. */
const SPOT_STEPS = new Set([1, 4, 8])

const TINY_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
)

mkdirSync('screenshots', { recursive: true })

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] })
const errors = []
let captured = 0

for (const theme of THEMES) {
  for (const [w, h] of WIDTHS) {
    const page = await browser.newPage({ viewport: { width: w, height: h } })
    const label = `brief@${w} ${theme.name}`
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`${label}: ${m.text()}`)
    })
    page.on('pageerror', (e) => errors.push(`${label}: pageerror ${e.message}`))
    await page.addInitScript(({ key, value }) => {
      try {
        localStorage.setItem(key, value)
      } catch {
        /* ignore */
      }
    }, { key: 'neo-theme', value: theme.name })

    const shot = async (step) => {
      if (!(FULL_CAPTURE.has(w) || SPOT_STEPS.has(step))) return
      await page.waitForTimeout(650)
      const gap = await page.evaluate(() => {
        const stepEl = document.querySelector('.qb-step')?.getBoundingClientRect()
        const header = document.querySelector('.site-header')?.getBoundingClientRect()
        return stepEl && header ? stepEl.top - header.bottom : null
      })
      if (gap === null || gap < 4) {
        errors.push(`brief-step-${step}@${w} ${theme.name}: question top not clear of header (${gap})`)
      }
      if (FULL_CAPTURE.has(w)) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
        await page.waitForTimeout(150)
      }
      await page.screenshot({
        path: `screenshots/brief-step-${String(step).padStart(2, '0')}-${w}${theme.suffix}.png`,
        fullPage: FULL_CAPTURE.has(w),
      })
      captured += 1
    }
    const check = async (step) => {
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      if (overflow > 0) errors.push(`brief-step-${step}@${w} ${theme.name}: horizontal overflow ${overflow}px`)
    }

    await page.goto(BASE + '/brief', { waitUntil: 'networkidle' })
    const applied = await page.evaluate(() => ({
      theme: document.documentElement.dataset.theme,
      bg: getComputedStyle(document.body).backgroundColor,
    }))
    if (applied.theme !== theme.name) errors.push(`${label}: data-theme is ${applied.theme}`)
    if (applied.bg !== theme.bg) errors.push(`${label}: body bg is ${applied.bg}`)

    // Step 1 — project type
    await check(1)
    await shot(1)
    await page.locator('.qb-type-card', { hasText: 'Commercial office' }).click()
    await page.getByRole('button', { name: /Continue/ }).click()

    // Step 2 — services (multi-select)
    await check(2)
    await shot(2)
    await page.locator('.qb-type-card', { hasText: 'Acoustic Solutions' }).click()
    await page.locator('.qb-type-card', { hasText: 'Custom Joinery & Woodwork' }).click()
    await page.locator('.qb-type-card', { hasText: 'Interior Design & Fit-Outs' }).click()
    await page.getByRole('button', { name: /Continue/ }).click()

    // Step 3 — specifications with conditional questions
    await check(3)
    await shot(3)
    await page.getByLabel('Describe the project').fill('Open-plan floor above a restaurant; speech carries across the desks.')
    await page.getByLabel('Acoustic environment').selectOption('Open-plan office')
    await page.getByLabel('The acoustic problem').selectOption({ index: 1 })
    await page.getByLabel('Type of space').fill('Open-plan office floor')
    await page.locator('.qb-check-chip', { hasText: 'Kitchen cabinets' }).click()
    await page.getByRole('button', { name: /Continue/ }).click()

    // Step 4 — location
    await check(4)
    await shot(4)
    await page.getByLabel('Town or area').fill('Westlands, Nairobi')
    await page.getByRole('button', { name: /Continue/ }).click()

    // Step 5 — budget & timeline
    await check(5)
    await shot(5)
    await page.locator('.qb-type-card--value', { hasText: 'KES 2m – 5m' }).click()
    await page.locator('.qb-type-card--value', { hasText: 'Within 1–3 months' }).click()
    await page.getByRole('button', { name: /Continue/ }).click()

    // Step 6 — references (upload one small file through the real Choose files button)
    await check(6)
    await shot(6)
    const [chooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page.getByRole('button', { name: 'Choose files', exact: true }).click(),
    ])
    await chooser.setFiles({ name: 'floor-plan.png', mimeType: 'image/png', buffer: TINY_PNG })
    await page.waitForTimeout(250)
    await page.getByRole('button', { name: /Continue/ }).click()

    // Step 7 — contact
    await check(7)
    await shot(7)
    await page.getByLabel('Name').fill('Test Visitor')
    await page.getByLabel('Email').fill('test@example.com')
    await page.getByRole('button', { name: /Continue/ }).click()

    // Step 8 — review
    await check(8)
    await shot(8)

    await page.close()
  }
}

await browser.close()
console.log(`Captured ${captured} brief-step screenshots across ${THEMES.length} themes and ${WIDTHS.length} widths.`)
console.log(errors.length ? 'ISSUES:\n' + errors.join('\n') : 'No console errors, no horizontal overflow, themes applied, all captured questions clear of the header.')
