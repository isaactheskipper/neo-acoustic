/* Screenshot + console-error sweep across the required widths and both themes.
   node scripts/shoot.mjs  →  screenshots/<page>-<width>[-dark].png */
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
const PAGES = [
  ['home', '/'],
  ['projects', '/projects'],
  ['services', '/services'],
  ['service-acoustics', '/services/acoustics'],
  ['service-joinery', '/services/joinery'],
  ['project-amref', '/projects/amref-hq'],
  ['industries', '/industries'],
  ['how-we-work', '/how-we-work'],
  ['brief', '/brief'],
  ['studio', '/studio'],
  ['contact', '/contact'],
]
const CONCURRENCY = 3

mkdirSync('screenshots', { recursive: true })

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] })
const errors = []
let captured = 0

const jobs = []
for (const theme of THEMES) {
  for (const [name, path] of PAGES) {
    for (const [w, h] of WIDTHS) jobs.push({ name, path, w, h, theme })
  }
}

async function capture({ name, path, w, h, theme }) {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  const label = `${name}@${w} ${theme.name}`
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
  await page.goto(BASE + path, { waitUntil: 'networkidle' })

  // Verify the explicit theme was applied by the pre-paint bootstrap.
  const applied = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    bg: getComputedStyle(document.body).backgroundColor,
  }))
  if (applied.theme !== theme.name) errors.push(`${label}: data-theme is ${applied.theme}`)
  if (applied.bg !== theme.bg) errors.push(`${label}: body bg is ${applied.bg}`)

  // trigger the scroll-reveal layers before the stitched capture
  // (instant: the site sets scroll-behavior: smooth, which would interrupt the sweep)
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await page.waitForTimeout(650)

  // overflow check
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  if (overflow > 0) errors.push(`${label}: horizontal overflow ${overflow}px`)
  await page.screenshot({
    path: `screenshots/${name}-${w}${theme.suffix}.png`,
    fullPage: true,
  })
  captured += 1
  await page.close()
}

async function worker() {
  for (;;) {
    const job = jobs.shift()
    if (!job) return
    await capture(job)
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()))
await browser.close()
console.log(`Captured ${captured} screenshots (${PAGES.length} pages × ${WIDTHS.length} widths × ${THEMES.length} themes).`)
console.log(errors.length ? 'ISSUES:\n' + errors.join('\n') : 'No console errors, no horizontal overflow, themes applied.')
