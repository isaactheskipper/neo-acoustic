import { test, expect, type Page } from '@playwright/test'

/* Wave 4 quality suite: Projects catalogue geometry and filtering, the eight-step
   Brief Builder (controls, validation, scrolling, uploads, submission and the
   WhatsApp handoff), the shared light/dark theme, responsive sweeps and the
   Rotating Detail primary CTA treatment. */

const DRAFT_KEY = 'nai-brief-draft-v2'
const ENQUIRY_KEY = 'nai-enquiries-v1'
const THEME_KEY = 'neo-theme'

const TINY_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
)

const ROUTES = [
  '/',
  '/about',
  '/services',
  '/services/interior-design',
  '/services/acoustics',
  '/services/joinery',
  '/services/construction',
  '/projects',
  '/projects/amref-hq',
  '/projects/citam-church',
  '/projects/mpesa-academy',
  '/projects/el-boran-hotel',
  '/industries',
  '/how-we-work',
  '/insights',
  '/insights/soundproofing-vs-absorption',
  '/insights/classroom-acoustics',
  '/insights/fit-out-in-live-buildings',
  '/contact',
  '/brief',
  '/studio',
  '/company',
  '/acoustic-guide',
  '/no-such-page',
]

const WIDTHS = [1920, 1440, 1024, 768, 440, 393, 375, 360]

/* ---------- Brief Builder helpers ---------- */

async function continueStep(page: Page) {
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
}

async function chooseService(page: Page, id: string) {
  await page.locator('.qb-type-card').filter({ has: page.locator(`input[name="services"][value="${id}"]`) }).click()
}

async function chooseBudget(page: Page, value: string) {
  await page.locator('.qb-type-card--value').filter({ hasText: value }).click()
}

async function chooseType(page: Page, value: string) {
  await page.locator('.qb-type-card').filter({ has: page.locator(`input[name="propertyType"][value="${value}"]`) }).click()
}

async function stepHeading(page: Page, text: string) {
  await expect(page.getByRole('heading', { level: 2, name: text, exact: true })).toBeVisible()
}

async function uploadViaButton(page: Page, files: { name: string; mimeType: string; buffer: Buffer }[]) {
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.getByRole('button', { name: 'Choose files', exact: true }).click(),
  ])
  await chooser.setFiles(files)
}

/* Walk steps 1-5 and land on step 6 (references). */
async function fillBriefToReferences(page: Page) {
  await page.goto('/brief')
  await stepHeading(page, 'What kind of project is this?')
  await chooseType(page, 'office')
  await continueStep(page)
  await stepHeading(page, 'Which lines do you need?')
  await chooseService(page, 'acoustics')
  await chooseService(page, 'joinery')
  await chooseService(page, 'interior-design')
  await chooseService(page, 'construction')
  await continueStep(page)
  await stepHeading(page, 'Describe the work')
  await page.locator('#qb-desc').fill('Open-plan floor above a restaurant; speech carries across the desks.')
  await page.locator('#qb-env').selectOption('Open-plan office')
  await page.locator('#qb-problem').selectOption({ index: 1 })
  await page.locator('#qb-space').fill('Open-plan office floor')
  await page.locator('.qb-check-chip').filter({ hasText: 'Kitchen cabinets' }).click()
  await page.locator('.qb-check-chip').filter({ hasText: 'Closets or storage' }).click()
  await page.locator('#qb-scope').selectOption('Fit-out in an existing shell')
  await page.locator('#qb-live').selectOption('Yes')
  await continueStep(page)
  await stepHeading(page, 'Where is the project?')
  await page.locator('#qb-loc').fill('Westlands, Nairobi')
  await continueStep(page)
  await stepHeading(page, 'Range and timing')
  await chooseBudget(page, 'KES 2m – 5m')
  await chooseBudget(page, 'Within 1–3 months')
  await continueStep(page)
  await stepHeading(page, 'Add reference files')
}

async function fillBriefToReview(page: Page, withFile = false) {
  await fillBriefToReferences(page)
  if (withFile) {
    await uploadViaButton(page, [{ name: 'floor-plan.png', mimeType: 'image/png', buffer: TINY_PNG }])
    await expect(page.locator('.qb-file-list li')).toHaveCount(1)
  }
  await continueStep(page)
  await stepHeading(page, 'How should we reach you?')
  await page.locator('#qb-name').fill('Test Visitor')
  await page.locator('#qb-email').fill('test@example.com')
  await page.locator('#qb-phone').fill('+254 700 000 001')
  await continueStep(page)
  await stepHeading(page, 'Review your brief')
}

async function activeStepInView(page: Page) {
  return page.evaluate(() => {
    const step = document.querySelector<HTMLElement>('.qb-step')
    const header = document.querySelector<HTMLElement>('.site-header')
    if (!step || !header) return null
    return {
      gap: step.getBoundingClientRect().top - header.getBoundingClientRect().bottom,
      scrollY: window.scrollY,
      heading: document.activeElement?.tagName === 'H2',
    }
  })
}

/* ---------- 1. Projects: cards, images and responsive geometry ---------- */

test('Projects: equal rows, uniform 3:2 images, pinned footer and toolbar rhythm at all widths', async ({ page }) => {
  await page.goto('/projects')
  await expect(page.locator('.project-card')).toHaveCount(4)

  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 })
    await page.waitForTimeout(60)
    const info = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll<HTMLElement>('.project-card')).map((card) => {
        const rect = card.getBoundingClientRect()
        const media = card.querySelector<HTMLElement>('.card__media')!.getBoundingClientRect()
        const img = card.querySelector<HTMLImageElement>('img')!
        const foot = card.querySelector<HTMLElement>('.card__foot')!.getBoundingClientRect()
        const title = card.querySelector<HTMLElement>('h2')!.getBoundingClientRect()
        const style = getComputedStyle(img)
        return {
          x: Math.round(rect.x),
          height: rect.height,
          mediaW: media.width,
          mediaH: media.height,
          footGap: rect.bottom - foot.bottom,
          titleOffset: title.top - rect.top,
          objectFit: style.objectFit,
          objectPosition: style.objectPosition,
        }
      })
      const select = document.querySelector<HTMLElement>('#project-category')!.getBoundingClientRect()
      const search = document.querySelector<HTMLElement>('#project-search')!.getBoundingClientRect()
      const grid = document.querySelector<HTMLElement>('.journal-grid--projects')!.getBoundingClientRect()
      const selectControl = document.querySelector<HTMLElement>('.catalog-control')!.getBoundingClientRect()
      const searchControl = document.querySelector<HTMLElement>('.catalog-control--search')!.getBoundingClientRect()
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        cards,
        selectH: select.height,
        searchH: search.height,
        gapDropdownToSearch: searchControl.top - selectControl.bottom,
        gapSearchToGrid: grid.top - searchControl.bottom,
      }
    })

    expect(info.overflow, `overflow at ${width}`).toBeLessThanOrEqual(0)
    expect(info.selectH, `select height at ${width}`).toBeCloseTo(56, 0)
    expect(info.searchH, `search height at ${width}`).toBeCloseTo(56, 0)
    const rows = new Map<number, number[]>()
    for (const card of info.cards) {
      expect(card.objectFit).toBe('cover')
      expect(card.mediaH).toBeGreaterThan(0)
      expect(card.mediaW / card.mediaH, `image ratio at ${width}`).toBeCloseTo(1.5, 1)
      const list = rows.get(card.x) ?? []
      list.push(card.height)
      rows.set(card.x, list)
    }
    // Two columns on desktop/tablet; a single readable column below 700 px.
    expect(rows.size, `columns at ${width}`).toBe(width <= 700 ? 1 : 2)
    const heights = info.cards.map((c) => c.height)
    expect(Math.max(...heights) - Math.min(...heights), `equal card heights at ${width}`).toBeLessThan(1.5)
    for (const card of info.cards) {
      expect(card.footGap).toBeCloseTo(info.cards[0].footGap, 0)
      expect(card.titleOffset).toBeCloseTo(info.cards[0].titleOffset, 0)
    }
    expect(info.cards.map((c) => c.objectPosition)).toEqual([
      '50% 44%',
      '50% 38%',
      '50% 34%',
      '50% 56%',
    ])
    if (width <= 700) {
      expect(info.gapDropdownToSearch).toBeGreaterThanOrEqual(12)
      expect(info.gapDropdownToSearch).toBeLessThanOrEqual(16)
      expect(info.gapSearchToGrid).toBeGreaterThanOrEqual(24)
      expect(info.gapSearchToGrid).toBeLessThanOrEqual(32)
    }
  }
})

test('Projects: native Category select + search combine, show empty state, clear and reset', async ({ page }) => {
  await page.goto('/projects')
  const select = page.getByLabel('Category', { exact: true })
  const search = page.getByLabel('Search', { exact: true })
  await expect(select).toHaveJSProperty('tagName', 'SELECT')
  await expect(search).toHaveAttribute('type', 'search')
  await expect(page.locator('.catalog-toolbar button.chip')).toHaveCount(0)

  await select.selectOption('Hospitality')
  await expect(page.locator('.project-card')).toHaveCount(1)
  await expect(page.locator('.project-card h2')).toHaveText('El Boran Hotel')

  // Combined filtering: category + search.
  await select.selectOption('Commercial offices')
  await search.fill('AMREF')
  await expect(page.locator('.project-card')).toHaveCount(1)
  await expect(page.locator('.project-card h2')).toHaveText('AMREF HQ')

  // Clear the search with the labelled control, keeping the category.
  await page.getByRole('button', { name: 'Clear search' }).click()
  await expect(search).toHaveValue('')
  await expect(select).toHaveValue('Commercial offices')
  await expect(page.locator('.project-card')).toHaveCount(1)

  // No match -> status empty state + clear filters restores every project.
  await search.fill('zzzz-no-such-project')
  await expect(page.locator('.project-card')).toHaveCount(0)
  const empty = page.locator('.empty-state')
  await expect(empty).toHaveAttribute('role', 'status')
  await expect(empty).toContainText('No projects match')
  await empty.getByRole('button', { name: 'Clear filters' }).click()
  await expect(select).toHaveValue('All')
  await expect(search).toHaveValue('')
  await expect(page.locator('.project-card')).toHaveCount(4)

  // Native keyboard selection works and stays labelled.
  await select.focus()
  await page.keyboard.press('ArrowDown')
  await expect(select).toHaveValue('Commercial offices')
  await expect(page.locator('.project-card')).toHaveCount(1)
})

/* ---------- 2. Brief Builder: semantics, validation and focus ---------- */

test('Brief Builder: fieldsets/legends, proper radio/checkbox controls and first-error focus on early steps', async ({ page }) => {
  await page.goto('/brief')
  await stepHeading(page, 'What kind of project is this?')

  const typeGroup = page.getByRole('group', { name: 'Project type' })
  await expect(typeGroup).toBeVisible()
  await expect(typeGroup.locator('input[type="radio"]')).toHaveCount(7)
  await expect(typeGroup.locator('input[type="checkbox"]')).toHaveCount(0)

  // Empty step 1: inline error linked to the fieldset and first radio focused after render.
  await continueStep(page)
  await expect(page.locator('.qb-validation-summary')).toHaveAttribute('role', 'alert')
  await expect(page.locator('#qb-property-error')).toBeVisible()
  await expect(typeGroup).toHaveAttribute('aria-describedby', 'qb-property-error')
  const firstType = typeGroup.locator('input[type="radio"]').first()
  await expect(firstType).toHaveAttribute('aria-invalid', 'true')
  await expect(firstType).toHaveAttribute('aria-describedby', 'qb-property-error')
  await expect(firstType).toBeFocused()

  // Conditional "Other" text field validates and receives focus.
  await chooseType(page, 'other')
  await continueStep(page)
  const other = page.locator('#qb-other')
  await expect(other).toBeVisible()
  await expect(other).toHaveAttribute('aria-invalid', 'true')
  await expect(other).toHaveAttribute('aria-describedby', 'qb-other-error')
  await expect(other).toBeFocused()
  await other.fill('Recording booth in a music venue')
  await continueStep(page)

  // Step 2: services are real checkboxes in a named group.
  await stepHeading(page, 'Which lines do you need?')
  const serviceGroup = page.getByRole('group', { name: 'Services required' })
  await expect(serviceGroup.locator('input[type="checkbox"]')).toHaveCount(5)
  await expect(serviceGroup.locator('input[type="radio"]')).toHaveCount(0)
  await continueStep(page)
  await expect(page.locator('#qb-services-error')).toBeVisible()
  await expect(serviceGroup).toHaveAttribute('aria-describedby', 'qb-services-error')
  await expect(serviceGroup.locator('input[type="checkbox"]').first()).toBeFocused()
  await expect(serviceGroup.locator('input[type="checkbox"]').first()).toHaveAttribute('aria-invalid', 'true')
  await chooseService(page, 'acoustics')
  await chooseService(page, 'joinery')
  await chooseService(page, 'interior-design')
  await chooseService(page, 'construction')
  await expect(serviceGroup.locator('input[type="checkbox"]:checked')).toHaveCount(4)
  await continueStep(page)

  // Step 3: all conditional questions appear; joinery is a real checkbox group.
  await stepHeading(page, 'Describe the work')
  await expect(page.locator('#qb-env')).toBeVisible()
  await expect(page.locator('#qb-problem')).toBeVisible()
  await expect(page.locator('#qb-space')).toBeVisible()
  await expect(page.locator('#qb-scope')).toBeVisible()
  const joineryGroup = page.getByRole('group', { name: 'Joinery items required' })
  await expect(joineryGroup.locator('input[type="checkbox"]')).toHaveCount(7)
  await expect(joineryGroup.locator('button[aria-pressed]')).toHaveCount(0)
  await expect(page.locator('.qb-step button.chip')).toHaveCount(0)

  // Description error + hint linkage, focus moves to textarea.
  await continueStep(page)
  const desc = page.locator('#qb-desc')
  await expect(desc).toHaveAttribute('aria-invalid', 'true')
  await expect(desc).toHaveAttribute('aria-describedby', 'qb-desc-error qb-desc-hint')
  await expect(desc).toBeFocused()
  await desc.fill('Open-plan floor above a restaurant; speech carries across the desks.')
  await page.locator('#qb-env').selectOption('Open-plan office')
  await page.locator('#qb-problem').selectOption({ index: 1 })

  // Next invalid field in DOM order: missing space type.
  await continueStep(page)
  const space = page.locator('#qb-space')
  await expect(space).toHaveAttribute('aria-invalid', 'true')
  await expect(space).toBeFocused()
  await space.fill('Open-plan office floor')

  // Next invalid group: joinery; first checkbox focused and linked to group error.
  await continueStep(page)
  await expect(page.locator('#qb-joinery-error')).toBeVisible()
  await expect(joineryGroup).toHaveAttribute('aria-describedby', 'qb-joinery-error qb-joinery-hint')
  const firstJoinery = joineryGroup.locator('input[type="checkbox"]').first()
  await expect(firstJoinery).toBeFocused()
  await expect(firstJoinery).toHaveAttribute('aria-invalid', 'true')
  await expect(firstJoinery).toHaveAttribute('aria-describedby', 'qb-joinery-error qb-joinery-hint')

  await joineryGroup.locator('.qb-check-chip').filter({ hasText: 'TV wall or panelling' }).click()
  await joineryGroup.locator('.qb-check-chip').filter({ hasText: 'Wooden floors' }).click()
  await expect(joineryGroup.locator('input[type="checkbox"]:checked')).toHaveCount(2)
  await expect(firstJoinery).not.toHaveAttribute('aria-invalid', 'true')
  await page.locator('#qb-scope').selectOption('Fit-out in an existing shell')
  await continueStep(page)

  // Step 4: location hint+error describedby, autocomplete and focus.
  await stepHeading(page, 'Where is the project?')
  const loc = page.locator('#qb-loc')
  await expect(loc).toHaveAttribute('autocomplete', 'address-level2')
  await continueStep(page)
  await expect(loc).toHaveAttribute('aria-invalid', 'true')
  await expect(loc).toHaveAttribute('aria-describedby', 'qb-loc-error qb-loc-hint')
  await expect(loc).toBeFocused()
})

/* ---------- 3. Brief Builder: scrolling, Previous, rail and review editing ---------- */

test('Brief Builder: Continue/Previous scroll to the question, keep answers and review Edit returns with focus', async ({ page }) => {
  await page.goto('/brief')
  await stepHeading(page, 'What kind of project is this?')
  await chooseType(page, 'office')
  await continueStep(page)

  // Continue: new step is rendered, heading receives focus and sits clear of the sticky header.
  await stepHeading(page, 'Which lines do you need?')
  await expect(page.getByRole('heading', { level: 2, name: 'Which lines do you need?', exact: true })).toBeFocused()
  await expect
    .poll(async () => {
      const info = await activeStepInView(page)
      return info?.gap ?? -1
    })
    .toBeGreaterThanOrEqual(8)
  const afterContinue = await activeStepInView(page)
  expect(afterContinue!.gap).toBeLessThanOrEqual(80)
  expect(afterContinue!.scrollY).toBeGreaterThan(80)

  await chooseService(page, 'acoustics')
  await chooseService(page, 'joinery')
  await chooseService(page, 'interior-design')
  await chooseService(page, 'construction')
  await continueStep(page)
  await stepHeading(page, 'Describe the work')

  // Previous returns to the previous question without going to page top, keeping answers.
  await page.getByRole('button', { name: 'Previous', exact: true }).click()
  await stepHeading(page, 'Which lines do you need?')
  await expect(page.locator('input[name="services"][value="acoustics"]')).toBeChecked()
  await expect(page.locator('input[name="services"][value="joinery"]')).toBeChecked()
  await expect(page.locator('input[name="services"][value="interior-design"]')).toBeChecked()
  await expect(page.locator('input[name="services"][value="construction"]')).toBeChecked()
  await expect
    .poll(async () => (await activeStepInView(page))?.gap ?? -1)
    .toBeGreaterThanOrEqual(8)
  const afterBack = await activeStepInView(page)
  expect(afterBack!.gap).toBeLessThanOrEqual(80)
  expect(afterBack!.scrollY).toBeGreaterThan(80)

  // Continue again, then complete steps 3-7.
  await continueStep(page)
  await stepHeading(page, 'Describe the work')
  await expect(page.locator('#qb-desc')).toHaveValue('')
  await page.locator('#qb-desc').fill('Open-plan floor above a restaurant; speech carries across the desks.')
  await page.locator('#qb-env').selectOption('Open-plan office')
  await page.locator('#qb-problem').selectOption({ index: 1 })
  await page.locator('#qb-space').fill('Open-plan office floor')
  await page.locator('.qb-check-chip').filter({ hasText: 'Kitchen cabinets' }).click()
  await page.locator('#qb-scope').selectOption('Fit-out in an existing shell')
  await continueStep(page)
  await page.locator('#qb-loc').fill('Westlands, Nairobi')
  await continueStep(page)
  await chooseBudget(page, 'KES 2m – 5m')
  await chooseBudget(page, 'Within 1–3 months')
  await continueStep(page)
  await continueStep(page) // no files
  await stepHeading(page, 'How should we reach you?')
  const name = page.locator('#qb-name')
  const email = page.locator('#qb-email')
  const phone = page.locator('#qb-phone')
  await expect(name).toHaveAttribute('autocomplete', 'name')
  await expect(email).toHaveAttribute('autocomplete', 'email')
  await expect(email).toHaveAttribute('inputmode', 'email')
  await expect(phone).toHaveAttribute('autocomplete', 'tel')
  await expect(phone).toHaveAttribute('inputmode', 'tel')

  // Contact validation: email error describedby and focus; email regex rejects malformed value.
  await name.fill('Test Visitor')
  await email.fill('not-an-email')
  await continueStep(page)
  await expect(email).toHaveAttribute('aria-invalid', 'true')
  await expect(email).toHaveAttribute('aria-describedby', 'qb-email-error')
  await expect(email).toBeFocused()
  await expect(page.locator('#qb-email-error')).toBeVisible()

  await email.fill('test@example.com')
  await phone.fill('+254 700 000 001')
  await continueStep(page)
  await stepHeading(page, 'Review your brief')

  // Live summary shows the answers and references.
  const summary = page.locator('.qb-review')
  await expect(summary).toContainText('Commercial office')
  await expect(summary).toContainText('Acoustic Solutions')
  await expect(summary).toContainText('Westlands, Nairobi')
  await expect(summary).toContainText('KES 2m – 5m')
  await expect(summary).toContainText('Test Visitor')
  await expect(summary).toContainText('None attached.')

  // Every per-row Edit action meets the 44px touch target.
  const editButtons = page.locator('.qb-review .qb-edit')
  const editCount = await editButtons.count()
  expect(editCount).toBeGreaterThan(3)
  for (let i = 0; i < editCount; i += 1) {
    const box = await editButtons.nth(i).boundingBox()
    expect(box!.height).toBeGreaterThanOrEqual(43.9)
  }

  // Per-row Edit moves to the right step, focuses its heading and preserves data.
  const typeRow = page.locator('.qb-summary-list > div').filter({ has: page.locator('dt', { hasText: /^Project type$/ }) })
  await typeRow.getByRole('button', { name: 'Edit', exact: true }).click()
  await stepHeading(page, 'What kind of project is this?')
  await expect(page.getByRole('heading', { level: 2, name: 'What kind of project is this?', exact: true })).toBeFocused()
  await chooseType(page, 'residential')
  // Walk forward again through the preserved steps.
  for (let i = 0; i < 7; i += 1) await continueStep(page)
  await stepHeading(page, 'Review your brief')
  const updatedSummary = page.locator('.qb-review')
  await expect(updatedSummary).toContainText('Residential')
  await expect(updatedSummary).not.toContainText('Commercial office')

  // Summary rail: the current review stop and completed stops are enabled.
  await expect(page.locator('.qb-rail li')).toHaveCount(8)
  await expect(page.locator('.qb-rail li').nth(7).locator('button')).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('.qb-rail li').nth(7).locator('button')).toBeEnabled()
  await expect(page.locator('.qb-rail li').nth(0).locator('button')).toBeEnabled()
})

/* ---------- 4. Brief Builder: attachments ---------- */

test('Brief Builder: attachments accept real types, reject invalid/oversize, cap at five, remove and persist', async ({ page }) => {
  await fillBriefToReferences(page)
  await expect(page.locator('.qb-step')).toContainText('Step 06 / 08')

  const choose = page.getByRole('button', { name: 'Choose files', exact: true })
  await expect(choose).toHaveJSProperty('tagName', 'BUTTON')
  await choose.focus()
  await expect(choose).toBeFocused()
  const box = await choose.boundingBox()
  expect(box!.height).toBeGreaterThanOrEqual(43.9)

  const fileInput = page.locator('#qb-files')
  await expect(fileInput).toHaveAttribute('type', 'file')
  await expect(fileInput).toHaveAttribute('multiple', '')
  expect(await fileInput.getAttribute('accept')).toContain('.pdf')
  await expect(page.locator('#qb-file-error')).toHaveAttribute('aria-live', 'assertive')

  // Unsupported type rejected with a live error; nothing added.
  await uploadViaButton(page, [{ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') }])
  await expect(page.locator('#qb-file-error')).toContainText('only JPEG, PNG, WebP or PDF files')
  await expect(page.locator('.qb-file-list li')).toHaveCount(0)

  // Oversize file (>5MB) rejected.
  await uploadViaButton(page, [
    { name: 'huge.png', mimeType: 'image/png', buffer: Buffer.alloc(5 * 1024 * 1024 + 1024, 1) },
  ])
  await expect(page.locator('#qb-file-error')).toContainText('larger than 5 MB')
  await expect(page.locator('.qb-file-list li')).toHaveCount(0)

  // Small PNG is stored as a data URL; 1.2MB PDF is metadata-only; JPEG/WebP/PDF accepted.
  await uploadViaButton(page, [{ name: 'floor-plan.png', mimeType: 'image/png', buffer: TINY_PNG }])
  await expect(page.locator('.qb-file-list li')).toHaveCount(1)
  await expect(page.locator('.qb-file-list')).toContainText('floor-plan.png')

  await uploadViaButton(page, [
    { name: 'large-plan.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(1200 * 1024, 2) },
  ])
  await expect(page.locator('.qb-file-list li')).toHaveCount(2)
  await expect(page.locator('.qb-file-list')).toContainText('noted only (demo size cap)')

  await uploadViaButton(page, [
    { name: 'sketch.jpg', mimeType: 'image/jpeg', buffer: TINY_PNG },
    { name: 'elevation.webp', mimeType: 'image/webp', buffer: TINY_PNG },
    { name: 'scope.pdf', mimeType: 'application/pdf', buffer: TINY_PNG },
  ])
  await expect(page.locator('.qb-file-list li')).toHaveCount(5)

  const storedDraft = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), DRAFT_KEY) as {
    files: { name: string; stored: boolean; dataUrl?: string }[]
  }
  expect(storedDraft.files).toHaveLength(5)
  const smallPng = storedDraft.files.find((f) => f.name === 'floor-plan.png')!
  expect(smallPng.stored).toBe(true)
  expect(smallPng.dataUrl).toMatch(/^data:image\/png;base64,/)
  const largePdf = storedDraft.files.find((f) => f.name === 'large-plan.pdf')!
  expect(largePdf.stored).toBe(false)
  expect(largePdf.dataUrl).toBeUndefined()

  // Sixth file hits the five-file limit.
  await uploadViaButton(page, [{ name: 'sixth.png', mimeType: 'image/png', buffer: TINY_PNG }])
  await expect(page.locator('#qb-file-error')).toContainText('limit of 5 files reached')
  await expect(page.locator('.qb-file-list li')).toHaveCount(5)

  // Remove control has an accessible name and 44px target; error clears after removal.
  const remove = page.getByRole('button', { name: 'Remove floor-plan.png', exact: true })
  const removeBox = await remove.boundingBox()
  expect(removeBox!.width).toBeGreaterThanOrEqual(44)
  expect(removeBox!.height).toBeGreaterThanOrEqual(44)
  await remove.click()
  await expect(page.locator('.qb-file-list li')).toHaveCount(4)
  await expect(page.locator('#qb-file-error')).toHaveText('')

  // Draft persists attachments and answers across a reload.
  await page.reload()
  await stepHeading(page, 'What kind of project is this?')
  await expect(page.locator('input[name="propertyType"][value="office"]')).toBeChecked()
  const afterReload = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), DRAFT_KEY) as {
    files: { name: string }[]
  }
  expect(afterReload.files.map((f) => f.name)).toEqual(['large-plan.pdf', 'sketch.jpg', 'elevation.webp', 'scope.pdf'])
})

/* ---------- 5. Brief Builder: submission and WhatsApp handoff ---------- */

test('Brief Builder: submission validates, stores the full enquiry, clears the draft and builds the WhatsApp handoff', async ({ page }) => {
  await fillBriefToReview(page, true)

  const summary = page.locator('.qb-review')
  await expect(summary).toContainText('Project type')
  await expect(summary).toContainText('Commercial office')
  await expect(summary).toContainText('Custom Joinery & Woodwork')
  await expect(summary).toContainText('Kitchen cabinets')
  await expect(summary).toContainText('floor-plan.png')
  await expect(summary).toContainText('Environment')
  await expect(summary).toContainText('Open-plan office')
  await expect(summary).toContainText('Fit-out in an existing shell')
  await expect(summary).toContainText('Yes')

  await page.getByRole('button', { name: 'Save brief & get reference', exact: true }).click()
  const success = page.locator('.qb-success')
  await expect(success).toBeVisible()
  await expect(success).toHaveAttribute('role', 'status')
  const refText = await success.locator('h2').innerText()
  const ref = refText.match(/NAI-\d{4}-\d{4}/)?.[0]
  expect(ref).toBeTruthy()
  await expect(success).toBeFocused()
  await expect(success).toContainText('stored in this browser')
  await expect(success).toContainText('Nothing has been sent')
  await expect(success).toContainText('1 reference file')

  // Success panel is scrolled clear of the sticky header after render.
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const panel = document.querySelector<HTMLElement>('.qb-success')!
        const header = document.querySelector<HTMLElement>('.site-header')!
        return panel.getBoundingClientRect().top - header.getBoundingClientRect().bottom
      }),
    )
    .toBeGreaterThanOrEqual(8)
  const panelClearance = await page.evaluate(() => {
    const panel = document.querySelector<HTMLElement>('.qb-success')!.getBoundingClientRect()
    const header = document.querySelector<HTMLElement>('.site-header')!.getBoundingClientRect()
    return { gap: panel.top - header.bottom, top: panel.top, bottom: panel.bottom, vh: window.innerHeight }
  })
  expect(panelClearance.gap).toBeLessThanOrEqual(80)
  expect(panelClearance.top).toBeGreaterThanOrEqual(0)
  expect(panelClearance.top).toBeLessThan(panelClearance.vh)

  // WhatsApp handoff preserves the verified number and carries the reference + brief.
  const waLink = success.locator('a[href^="https://wa.me/254736686529"]')
  await expect(waLink).toHaveAttribute('target', '_blank')
  await expect(waLink).toHaveAttribute('rel', /noopener/)
  const href = await waLink.getAttribute('href')
  const message = decodeURIComponent(new URL(href!).searchParams.get('text') ?? '')
  expect(message).toContain(`reference ${ref}`)
  expect(message).toContain('Project type: Commercial office')
  expect(message).toContain('Acoustic Solutions')
  expect(message).toContain('Custom Joinery & Woodwork')
  expect(message).toContain('Interior Design & Fit-Outs')
  expect(message).toContain('Construction & Renovations')
  expect(message).toContain('Description: Open-plan floor above a restaurant; speech carries across the desks.')
  expect(message).toContain('Acoustic environment: Open-plan office')
  expect(message).toContain('Joinery items: Kitchen cabinets, Closets or storage')
  expect(message).toContain('Construction scope: Fit-out in an existing shell')
  expect(message).toContain('Building stays operational: Yes')
  expect(message).toContain('Location: Westlands, Nairobi')
  expect(message).toContain('Budget: KES 2m – 5m')
  expect(message).toContain('Timeline: Within 1–3 months')
  expect(message).toContain('Name: Test Visitor')
  expect(message).toContain('Email: test@example.com')
  expect(message).toContain('Phone: +254 700 000 001')
  expect(message).toContain('Reference files noted: floor-plan.png')

  // Draft key is genuinely cleared and not rewritten by the autosave effect.
  await page.waitForTimeout(250)
  expect(await page.evaluate((key) => localStorage.getItem(key), DRAFT_KEY)).toBeNull()

  // Full submission persisted in the browser-only enquiry store.
  const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '[]'), ENQUIRY_KEY) as Array<{
    ref: string
    source: string
    service: string
    propertyType: string
    description: string
    location: string
    budget: string
    timeline: string
    contact: { name: string; email: string; phone?: string }
    files: { name: string; size: number; type: string; stored: boolean; dataUrl?: string }[]
    specs?: { label: string; value: string }[]
  }>
  const row = stored.find((r) => r.ref === ref)
  expect(row).toBeTruthy()
  expect(stored).toHaveLength(4)
  expect(row!.source).toBe('brief-builder')
  expect(row!.service).toBe(
    'Acoustic Solutions + Custom Joinery & Woodwork + Interior Design & Fit-Outs + Construction & Renovations',
  )
  expect(row!.propertyType).toBe('Commercial office')
  expect(row!.description).toBe('Open-plan floor above a restaurant; speech carries across the desks.')
  expect(row!.location).toBe('Westlands, Nairobi')
  expect(row!.budget).toBe('KES 2m – 5m')
  expect(row!.timeline).toBe('Within 1–3 months')
  expect(row!.contact).toEqual({ name: 'Test Visitor', email: 'test@example.com', phone: '+254 700 000 001' })
  expect(row!.files).toHaveLength(1)
  expect(row!.files[0].name).toBe('floor-plan.png')
  expect(row!.files[0].stored).toBe(true)
  expect(row!.files[0].dataUrl).toMatch(/^data:image\/png;base64,/)
  expect(row!.specs).toEqual(
    expect.arrayContaining([
      { label: 'Acoustic environment', value: 'Open-plan office' },
      { label: 'Space type', value: 'Open-plan office floor' },
      { label: 'Joinery items', value: 'Kitchen cabinets, Closets or storage' },
      { label: 'Construction scope', value: 'Fit-out in an existing shell' },
      { label: 'Building stays operational', value: 'Yes' },
    ]),
  )

  // Reload starts a clean brief (draft not resurrected).
  await page.reload()
  await stepHeading(page, 'What kind of project is this?')
  await expect(page.locator('input[name="propertyType"]:checked')).toHaveCount(0)
  expect(await page.evaluate((key) => localStorage.getItem(key), DRAFT_KEY)).toBeNull()
})

test('Brief Builder: storage failure shows an honest error, stays on review and keeps the draft', async ({ page }) => {
  await fillBriefToReview(page)
  await page.evaluate(() => {
    const original = Storage.prototype.setItem
    Storage.prototype.setItem = function patchedSetItem(key: string, value: string) {
      if (key === 'nai-enquiries-v1') throw new DOMException('QuotaExceededError')
      return original.call(this, key, value)
    }
  })
  await page.getByRole('button', { name: 'Save brief & get reference', exact: true }).click()
  await expect(page.locator('#qb-submit-error')).toBeVisible()
  await expect(page.locator('#qb-submit-error')).toContainText('could not be saved in this browser')
  await expect(page.locator('#qb-submit-error')).toContainText('Nothing was sent')
  await expect(page.locator('.qb-success')).toHaveCount(0)
  await stepHeading(page, 'Review your brief')
  await expect(page.getByRole('button', { name: 'Save brief & get reference', exact: true })).toBeEnabled()

  const draft = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), DRAFT_KEY) as {
    name: string
    description: string
  }
  expect(draft.name).toBe('Test Visitor')
  expect(draft.description).toContain('Open-plan floor above a restaurant')

  const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '[]'), ENQUIRY_KEY) as Array<{
    source: string
    contact?: { name: string }
  }>
  expect(stored.length).toBeLessThanOrEqual(3)
  expect(stored.every((r) => r.source === 'demo')).toBe(true)
  expect(stored.some((r) => r.contact?.name === 'Test Visitor')).toBe(false)
})

/* ---------- 6. Theme: OS preference, toggle, persistence and drawer sync ---------- */

test('Theme: follows OS first, toggle persists across reload/routes, and header + mobile nav stay in sync', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await expect(page.locator('main h1').first()).toBeVisible()
  const root = page.locator('html')
  await expect(root).toHaveAttribute('data-theme', 'dark')
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(23, 24, 21)')
  const headerToggle = page.locator('.site-header .theme-toggle')
  await expect(headerToggle).toBeVisible()
  await expect(headerToggle).toHaveAttribute('aria-label', 'Switch to light mode')
  const toggleBox = await headerToggle.boundingBox()
  expect(toggleBox!.width).toBeGreaterThanOrEqual(44)
  expect(toggleBox!.height).toBeGreaterThanOrEqual(44)
  expect(await headerToggle.evaluate((el) => getComputedStyle(el).borderRadius)).toBe('50%')
  expect(await headerToggle.locator('.theme-toggle__sun').evaluate((el) => getComputedStyle(el).opacity)).toBe('0')
  expect(await headerToggle.locator('.theme-toggle__moon').evaluate((el) => getComputedStyle(el).opacity)).toBe('1')
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#171815')

  // Toggle to light: explicit choice persists and ignores OS dark.
  await headerToggle.click()
  await expect(root).toHaveAttribute('data-theme', 'light')
  expect(await page.evaluate((key) => localStorage.getItem(key), THEME_KEY)).toBe('light')
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(244, 240, 232)')
  await expect(headerToggle).toHaveAttribute('aria-label', 'Switch to dark mode')
  await expect
    .poll(async () => headerToggle.locator('.theme-toggle__sun').evaluate((el) => getComputedStyle(el).opacity))
    .toBe('1')
  await expect
    .poll(async () => headerToggle.locator('.theme-toggle__moon').evaluate((el) => getComputedStyle(el).opacity))
    .toBe('0')
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#F4F0E8')

  // Explicit light survives reload and route change while OS is still dark.
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(root).toHaveAttribute('data-theme', 'light')
  await page.goto('/projects')
  await expect(page.locator('main h1').first()).toBeVisible()
  await expect(root).toHaveAttribute('data-theme', 'light')

  // Toggle to dark and move through the site.
  await page.locator('.site-header .theme-toggle').click()
  await expect(root).toHaveAttribute('data-theme', 'dark')
  await page.goto('/contact')
  await expect(page.locator('main h1').first()).toBeVisible()
  await expect(root).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(root).toHaveAttribute('data-theme', 'dark')

  // Mobile drawer has the shared toggle and changes the same state.
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  const drawer = page.locator('#mobile-nav')
  await expect(drawer).toHaveAttribute('aria-hidden', 'false')
  const drawerToggle = drawer.locator('.theme-toggle')
  await expect(drawerToggle).toBeVisible()
  await expect(drawerToggle).toHaveAttribute('aria-label', 'Switch to light mode')
  await expect(drawerToggle).toContainText('Dark mode')
  await drawerToggle.click()
  await expect(root).toHaveAttribute('data-theme', 'light')
  await expect(drawerToggle).toHaveAttribute('aria-label', 'Switch to dark mode')
  await expect(drawerToggle).toContainText('Light mode')
  await expect(page.locator('.site-header .theme-toggle')).toHaveAttribute('aria-label', 'Switch to dark mode')
  expect(await page.evaluate((key) => localStorage.getItem(key), THEME_KEY)).toBe('light')
  await page.locator('#mobile-nav .mobile-close').click()
  await expect(drawer).toHaveAttribute('aria-hidden', 'true')

  // With no stored choice, following the live OS change works; then an explicit choice overrides it.
  await page.evaluate((key) => localStorage.removeItem(key), THEME_KEY)
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await expect(page.locator('main h1').first()).toBeVisible()
  await expect(root).toHaveAttribute('data-theme', 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(root).toHaveAttribute('data-theme', 'dark')
  await page.locator('.site-header .theme-toggle').click()
  await expect(root).toHaveAttribute('data-theme', 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(root).toHaveAttribute('data-theme', 'light')
})

test('Theme: all routes render cleanly in both themes and initial saved theme is applied before paint bootstrap', async ({ page }) => {
  test.setTimeout(120_000)
  // Pre-paint script present in the head, before module scripts.
  await page.goto('/')
  const prepaint = await page.evaluate((key) => {
    const scripts = Array.from(document.querySelectorAll('head script'))
    return scripts.some((s) => (s.textContent ?? '').includes(key) && (s.textContent ?? '').includes('dataset.theme'))
  }, THEME_KEY)
  expect(prepaint).toBe(true)

  // Saved dark theme applies at DOMContentLoaded even under a light OS preference (no flash).
  await page.emulateMedia({ colorScheme: 'light' })
  await page.addInitScript((key) => {
    try {
      localStorage.setItem(key, 'dark')
    } catch {
      /* ignore */
    }
  }, THEME_KEY)
  await page.goto('/projects', { waitUntil: 'domcontentloaded' })
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark')
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(23, 24, 21)')

  // Fresh context without stored key: all routes render in light and dark.
  const fresh = await page.context().browser()!.newContext({ viewport: { width: 1280, height: 900 } })
  const page2 = await fresh.newPage()
  const errors: string[] = []
  page2.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`)
  })
  page2.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))
  await page2.emulateMedia({ reducedMotion: 'reduce' })

  for (const route of ROUTES) {
    await page2.goto(route, { waitUntil: 'domcontentloaded' })
    await expect(page2.locator('main h1').first(), `h1 on ${route}`).toBeVisible()
    await expect(page2.locator('.site-header .theme-toggle')).toBeVisible()
    // Freeze colour transitions so theme state is asserted synchronously after each toggle.
    await page2.addStyleTag({
      content: '*, *::before, *::after { transition: none !important; animation: none !important; }',
    })
    for (const theme of ['light', 'dark'] as const) {
      const current = await page2.evaluate(() => document.documentElement.dataset.theme)
      if (current !== theme) await page2.locator('.site-header .theme-toggle').click()
      await expect(page2.locator('html')).toHaveAttribute('data-theme', theme)
      const state = await page2.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        bg: getComputedStyle(document.body).backgroundColor,
        color: getComputedStyle(document.body).color,
        headerBg: getComputedStyle(document.querySelector('.site-header')!).backgroundColor,
      }))
      expect(state.overflow, `overflow on ${route} (${theme})`).toBeLessThanOrEqual(0)
      expect(state.bg, `body bg on ${route} (${theme})`).toBe(
        theme === 'light' ? 'rgb(244, 240, 232)' : 'rgb(23, 24, 21)',
      )
      expect(state.color, `body text on ${route} (${theme})`).toBe(
        theme === 'light' ? 'rgb(37, 37, 34)' : 'rgb(244, 240, 232)',
      )
      expect(state.headerBg, `header bg on ${route} (${theme})`).toBe(state.bg)
    }
  }
  expect(errors).toEqual([])
  await fresh.close()
})

test('Theme palette + contrast: text, cards, fields, tables, footer and buttons stay readable in both themes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })

  const checkPage = async (path: string, selectors: { selector: string; min: number }[]) => {
    await page.goto(path)
    await expect(page.locator('main h1').first()).toBeVisible()
    // Measure static palette contrast: pause colour fades so the computed
    // values reflect the settled theme even on a busy headless frame.
    await page.addStyleTag({
      content: '*, *::before, *::after { transition: none !important; animation: none !important; }',
    })
    for (const theme of ['light', 'dark'] as const) {
      await page.evaluate((t) => {
        document.documentElement.dataset.theme = t
      }, theme)
      await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())))
      const results = await page.evaluate((sels) => {
        const parse = (value: string) => {
          const rgb = value.match(/rgba?\(([^)]+)\)/)
          if (rgb) {
            const p = rgb[1].split(/[ ,/]+/).filter(Boolean).map(Number)
            return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }
          }
          const srgb = value.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)/)
          if (srgb) {
            return {
              r: Number(srgb[1]) * 255,
              g: Number(srgb[2]) * 255,
              b: Number(srgb[3]) * 255,
              a: srgb[4] ? Number(srgb[4]) : 1,
            }
          }
          return null
        }
        const lum = (c: { r: number; g: number; b: number }) => {
          const f = (v: number) => {
            const s = v / 255
            return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
          }
          return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b)
        }
        const ratio = (a: { r: number; g: number; b: number }, b: { r: number; g: number; b: number }) => {
          const l1 = lum(a)
          const l2 = lum(b)
          return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
        }
        const backgroundOf = (el: Element) => {
          let cur: Element | null = el
          const layers: { r: number; g: number; b: number; a: number }[] = []
          while (cur) {
            const style = getComputedStyle(cur)
            const bg = parse(style.backgroundColor)
            if (bg && bg.a > 0) {
              layers.push(bg)
              if (bg.a >= 0.999) break
            }
            cur = cur.parentElement
          }
          if (layers.length === 0) return null
          // Composite translucent layers over the underlying opaque layer.
          let out = layers[layers.length - 1]
          if (out.a < 0.999) return null
          for (let i = layers.length - 2; i >= 0; i -= 1) {
            const top = layers[i]
            out = {
              r: top.r * top.a + out.r * (1 - top.a),
              g: top.g * top.a + out.g * (1 - top.a),
              b: top.b * top.a + out.b * (1 - top.a),
              a: 1,
            }
          }
          return out
        }
        return sels.map(({ selector }) => {
          const el = document.querySelector(selector)
          if (!el) return { selector, missing: true }
          const style = getComputedStyle(el)
          const fg = parse(style.color)
          const bg = backgroundOf(el)
          if (!fg || fg.a < 0.99 || !bg) return { selector, missing: true }
          return { selector, ratio: ratio(fg, bg) }
        })
      }, selectors)

      for (const res of results) {
        expect(res.missing, `selector ${res.selector} on ${path} (${theme})`).not.toBe(true)
        const rule = selectors.find((s) => s.selector === res.selector)!
        expect(res.ratio!, `${res.selector} contrast on ${path} (${theme})`).toBeGreaterThanOrEqual(rule.min)
      }
    }
  }

  // Exact palette tokens in both themes.
  await page.goto('/')
  await page.evaluate(() => {
    document.documentElement.dataset.theme = 'dark'
  })
  const darkTokens = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement)
    return ['--theme-bg', '--theme-surface', '--theme-elevated', '--theme-text', '--theme-muted', '--theme-accent'].map((token) =>
      cs.getPropertyValue(token).trim().toLowerCase(),
    )
  })
  expect(darkTokens).toEqual(['#171815', '#22231f', '#30312d', '#f4f0e8', '#c9c2b7', '#b99a73'])
  await page.evaluate(() => {
    document.documentElement.dataset.theme = 'light'
  })
  const lightTokens = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement)
    return ['--theme-bg', '--theme-text', '--theme-accent'].map((token) => cs.getPropertyValue(token).trim().toLowerCase())
  })
  expect(lightTokens).toEqual(['#f4f0e8', '#252522', '#967653'])

  await checkPage('/', [
    { selector: '.site-header .nav-trigger', min: 4.5 },
    { selector: '.site-header .brand__name', min: 4.5 },
    { selector: '.section-head h2', min: 4.5 },
    { selector: '.site-footer .footer-col a', min: 4.5 },
    { selector: '.hero .btn-detail', min: 3 },
    { selector: '.site-footer .footer-est', min: 4.5 },
  ])
  await checkPage('/projects', [
    { selector: '.catalog-label', min: 4.5 },
    { selector: '.catalog-select', min: 4.5 },
    { selector: '#project-search', min: 4.5 },
    { selector: '.project-card h2', min: 4.5 },
    { selector: '.project-card .card__desc', min: 4.5 },
    { selector: '.card__services', min: 4.5 },
    { selector: '.catalog-note', min: 4.5 },
  ])
  await checkPage('/contact', [
    { selector: '.field-hint', min: 4.5 },
    { selector: '#c-name', min: 4.5 },
    { selector: '.btn-detail', min: 3 },
  ])
  await checkPage('/brief', [
    { selector: '.qb-step-head h2', min: 4.5 },
    { selector: '.qb-type-name', min: 4.5 },
    { selector: '.qb-type-desc', min: 4.5 },
    { selector: '.qb-step-head .qb-intro', min: 4.5 },
    { selector: '.qb-rail-label', min: 4.5 },
    { selector: '.qb-actions .btn-detail', min: 3 },
  ])
  await checkPage('/studio', [
    { selector: '.studio__item strong', min: 4.5 },
    { selector: '.studio__meta', min: 4.5 },
    { selector: '.spec-table th', min: 4.5 },
    { selector: '.spec-table td', min: 4.5 },
    { selector: '.status-chip--review', min: 4.5 },
  ])
  await checkPage('/company', [
    { selector: 'main h1', min: 4.5 },
    { selector: 'main p', min: 4.5 },
    { selector: '.spec-table th', min: 4.5 },
    { selector: '.spec-table td', min: 4.5 },
  ])
})

/* ---------- 7. Rotating Detail primary CTA treatment ---------- */

test('Rotating Detail CTA: primary buttons share bronze/ivory/rotating-icon treatment, hover/focus/disabled and reduced motion', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.btn-signal')).toHaveCount(0)
  const heroCta = page.locator('.hero .btn-detail').first()
  await expect(heroCta).toBeVisible()

  const base = await heroCta.evaluate((el) => {
    const st = getComputedStyle(el)
    const icon = el.querySelector<HTMLElement>('.btn-detail-icon')!
    const iconStyle = getComputedStyle(icon)
    const svg = icon.querySelector('svg')!
    return {
      bg: st.backgroundColor,
      color: st.color,
      height: el.getBoundingClientRect().height,
      radius: iconStyle.borderRadius,
      iconW: icon.getBoundingClientRect().width,
      iconBg: iconStyle.backgroundColor,
      iconColor: iconStyle.color,
      svgTransition: getComputedStyle(svg).transitionDuration,
    }
  })
  expect(base.bg).toBe('rgb(150, 118, 83)')
  expect(base.color).toBe('rgb(244, 240, 232)')
  expect(base.height).toBeGreaterThanOrEqual(50)
  expect(base.radius).toBe('50%')
  expect(base.iconW).toBeCloseTo(38, 0)
  expect(base.iconBg).not.toBe('rgb(150, 118, 83)')
  expect(base.iconColor).toBe('rgb(244, 240, 232)')
  expect(parseFloat(base.svgTransition)).toBeGreaterThanOrEqual(0.3)

  await heroCta.hover()
  await page.waitForTimeout(520)
  const hovered = await heroCta.evaluate((el) => {
    const st = getComputedStyle(el)
    const icon = el.querySelector<HTMLElement>('.btn-detail-icon')!
    const svg = icon.querySelector('svg')!
    const transform = getComputedStyle(svg).transform
    let angle = 0
    if (transform !== 'none') {
      const m = transform.match(/matrix\(([^)]+)\)/)
      if (m) {
        const [a, b] = m[1].split(',').map(Number)
        angle = (Math.atan2(b, a) * 180) / Math.PI
      }
    }
    return {
      bg: st.backgroundColor,
      color: st.color,
      iconBg: getComputedStyle(icon).backgroundColor,
      iconColor: getComputedStyle(icon).color,
      transform,
      angle,
    }
  })
  expect(hovered.bg).toBe('rgb(213, 197, 170)')
  expect(hovered.color).toBe('rgb(37, 37, 34)')
  expect(hovered.iconBg).toBe('rgb(37, 37, 34)')
  expect(hovered.iconColor).toBe('rgb(244, 240, 232)')
  expect(hovered.transform).not.toBe('none')
  expect(Math.abs(hovered.angle)).toBeGreaterThan(35)

  // Every primary CTA across key pages carries the icon circle; no old signal buttons remain.
  for (const route of ['/', '/projects', '/contact', '/brief', '/acoustic-guide', '/no-such-page']) {
    await page.goto(route)
    await expect(page.locator('.btn-signal')).toHaveCount(0)
    const ctas = page.locator('.btn-detail')
    const count = await ctas.count()
    expect(count, `btn-detail on ${route}`).toBeGreaterThan(0)
    for (let i = 0; i < count; i += 1) {
      await expect(ctas.nth(i).locator('.btn-detail-icon svg')).toHaveCount(1)
    }
  }

  // Disabled primary controls keep the resting bronze treatment and do not animate on hover.
  await page.goto('/contact')
  const submit = page.locator('form button.btn-detail')
  await submit.evaluate((el) => {
    ;(el as HTMLButtonElement).disabled = true
  })
  await submit.hover()
  await page.waitForTimeout(150)
  const disabledStyle = await submit.evaluate((el) => ({
    bg: getComputedStyle(el).backgroundColor,
    transform: getComputedStyle(el).transform,
  }))
  expect(disabledStyle.bg).toBe('rgb(150, 118, 83)')
  expect(disabledStyle.transform).toBe('none')

  // Dark mode keeps the same primary treatment (not inverted).
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('.hero .btn-detail').first()).toHaveCSS('background-color', 'rgb(150, 118, 83)')

  // Reduced motion removes CTA movement/rotation and step animation.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const reduced = page.locator('.hero .btn-detail').first()
  await reduced.hover()
  await page.waitForTimeout(150)
  const reducedStyle = await reduced.evaluate((el) => ({
    transform: getComputedStyle(el).transform,
    svg: getComputedStyle(el.querySelector('.btn-detail-icon svg')!).transform,
    duration: getComputedStyle(el.querySelector('.btn-detail-icon svg')!).transitionDuration,
  }))
  expect(reducedStyle.transform).toBe('none')
  expect(reducedStyle.svg).toBe('none')
  expect(parseFloat(reducedStyle.duration)).toBeLessThanOrEqual(0.01)

  await page.goto('/brief')
  await expect(page.locator('.qb-step').first()).toHaveCSS('animation-name', 'none')
})

/* ---------- 8. Responsive sweep ---------- */

test('Responsive: every route holds at every required width in light and dark without overflow, clipping or header collisions', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'width sweep runs once on the desktop project')
  test.setTimeout(120_000)
  await page.emulateMedia({ reducedMotion: 'reduce' })

  const failures: string[] = []
  for (const route of ROUTES) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('main h1').first()).toBeVisible()
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      for (const theme of ['light', 'dark'] as const) {
        const result = await page.evaluate(
          ({ theme: nextTheme, route: currentRoute, width: vw }) => {
            document.documentElement.dataset.theme = nextTheme
            const toggle = document.querySelector<HTMLElement>('.site-header .theme-toggle')
            const brand = document.querySelector<HTMLElement>('.site-header .brand')
            const actions = document.querySelector<HTMLElement>('.site-header .header-actions')
            const menu = document.querySelector<HTMLElement>('.menu-toggle')
            const header = document.querySelector<HTMLElement>('.site-header')
            const h1 = document.querySelector<HTMLElement>('main h1')
            const rect = (el: HTMLElement | null) => el?.getBoundingClientRect()
            const toggleRect = rect(toggle)
            const brandRect = rect(brand)
            const actionsRect = rect(actions)
            const menuRect = rect(menu)
            const headerRect = rect(header)
            const h1Rect = rect(h1)
            const problems: string[] = []
            if (document.documentElement.scrollWidth - document.documentElement.clientWidth > 0) {
              problems.push(`overflow ${document.documentElement.scrollWidth - document.documentElement.clientWidth}px`)
            }
            if (!toggleRect || toggleRect.width < 44 || toggleRect.height < 44) problems.push('theme toggle below 44px')
            if (toggleRect && toggleRect.right > vw + 1) problems.push('theme toggle clipped right')
            if (brandRect && toggleRect && brandRect.right > toggleRect.left + 1) problems.push('brand overlaps header actions')
            if (actionsRect && actionsRect.right > vw + 1) problems.push('header actions clipped')
            if (vw <= 1100 && (!menuRect || menuRect.width < 44 || menuRect.height < 44)) {
              problems.push('menu toggle hidden or below 44px')
            }
            if (headerRect && h1Rect && h1Rect.top < headerRect.bottom - 1 && window.scrollY === 0) {
              // Heading may be intentionally behind the hero overlap only after scroll; at scroll 0 ensure not hidden.
              const style = getComputedStyle(h1!)
              if (style.visibility === 'hidden' || style.display === 'none') problems.push('h1 hidden behind header')
            }
            return problems.map((p) => `${currentRoute} @${vw} ${nextTheme}: ${p}`)
          },
          { theme, route, width },
        )
        failures.push(...result)
      }
    }
  }
  expect(failures).toEqual([])
})
