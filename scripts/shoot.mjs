/* Screenshot + console-error sweep across the required widths.
   node scripts/shoot.mjs  →  screenshots/<page>-<width>.png */
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const CHROME = process.env.CHROME_PATH ?? '/usr/bin/google-chrome'
const BASE = 'http://localhost:4173'
const WIDTHS = [
  [1920, 1080],
  [1440, 900],
  [1024, 768],
  [768, 1024],
  [393, 873],
  [375, 812],
  [360, 780],
]
const PAGES = [
  ['home', '/'],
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

mkdirSync('screenshots', { recursive: true })

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] })
const errors = []
for (const [name, path] of PAGES) {
  for (const [w, h] of WIDTHS) {
    const page = await browser.newPage({ viewport: { width: w, height: h } })
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`${name}@${w}: ${m.text()}`)
    })
    page.on('pageerror', (e) => errors.push(`${name}@${w}: pageerror ${e.message}`))
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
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
    await page.waitForTimeout(700)
    // overflow check
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    if (overflow > 0) errors.push(`${name}@${w}: horizontal overflow ${overflow}px`)
    await page.screenshot({ path: `screenshots/${name}-${w}.png`, fullPage: true })
    await page.close()
  }
}
await browser.close()
console.log(errors.length ? 'ISSUES:\n' + errors.join('\n') : 'No console errors, no horizontal overflow.')