import { test, expect } from '@playwright/test'

/* The customer journeys from the master brief, run against the production build.
   Updated for the Kens-transferred design system (2026-12 redesign). */

test('1. homepage reaches a service page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Interiors, acoustics & joinery.')
  // On small screens an overlay link covers the row; force reaches the title link.
  await page.locator('a.service-row-title', { hasText: 'Interior Design' }).first().click({ force: true })
  await expect(page).toHaveURL(/\/services\/interior-design$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Interior Design')
})

test('2. homepage reaches a project case study', async ({ page }) => {
  await page.goto('/')
  await page.locator('a.card', { hasText: 'AMREF HQ' }).first().click()
  await expect(page).toHaveURL(/\/projects\/amref-hq$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AMREF HQ')
})

test('3. project brief builder completes end to end', async ({ page }) => {
  await page.goto('/brief')
  // Step 1: project type
  await page.locator('.qb-type-card', { hasText: 'Commercial office' }).click()
  await page.getByRole('button', { name: /Continue/ }).click()
  // Step 2: services
  await page.locator('.qb-type-card', { hasText: 'Acoustic Solutions' }).click()
  await page.getByRole('button', { name: /Continue/ }).click()
  // Step 3: specifications (conditional acoustic questions appear)
  await page.getByLabel('Describe the project').fill('Open-plan floor above a restaurant; speech carries across the desks.')
  await page.getByLabel('Acoustic environment').selectOption('Open-plan office')
  await page.getByLabel('The acoustic problem').selectOption({ index: 1 })
  await page.getByRole('button', { name: /Continue/ }).click()
  // Step 4: location
  await page.getByLabel('Town or area').fill('Westlands, Nairobi')
  await page.getByRole('button', { name: /Continue/ }).click()
  // Step 5: budget & timeline
  await page.locator('.qb-type-card', { hasText: 'KES 2m – 5m' }).click()
  await page.locator('.qb-type-card', { hasText: 'Within 1–3 months' }).click()
  await page.getByRole('button', { name: /Continue/ }).click()
  // Step 6: references (optional)
  await page.getByRole('button', { name: /Continue/ }).click()
  // Step 7: contact
  await page.getByLabel('Name').fill('Test Visitor')
  await page.getByLabel('Email').fill('test@example.com')
  await page.getByRole('button', { name: /Continue/ }).click()
  // Step 8: review & submit
  await expect(page.getByRole('heading', { name: 'Review your brief' })).toBeVisible()
  await page.getByRole('button', { name: /Save brief/ }).click()
  await expect(page.getByText(/Reference NAI-\d{4}-\d{4}/)).toBeVisible()
})

test('4. contact form validates before sending', async ({ page }) => {
  await page.goto('/contact')
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByText('Write the name we should reply to.')).toBeVisible()
  await expect(page.getByText(/email address with an @/)).toBeVisible()
  await expect(page.getByText(/Describe the space and what needs doing/)).toBeVisible()
})

test('5+6. a demo enquiry is captured and visible in the workspace', async ({ page }) => {
  await page.goto('/contact')
  await page.getByLabel('Name').fill('Demo Sender')
  await page.getByLabel('Email').fill('sender@example.com')
  await page.getByLabel('The space and what needs doing').fill('Chapel with a long reverberant tail; speech smears at the back.')
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  const status = page.getByText(/Saved in this browser as NAI-\d{4}-\d{4}/)
  await expect(status).toBeVisible()
  const ref = (await status.innerText()).match(/NAI-\d{4}-\d{4}/)?.[0]
  await page.goto('/studio')
  await expect(page.locator('.studio__item').first()).toContainText(ref ?? 'NAI-')
  await page.locator('.studio__item').first().click()
  await expect(page.getByText('Demo Sender')).toBeVisible()
  expect(ref).toBeTruthy()
})

test('7. call, WhatsApp and email links are real', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.locator('a[href="tel:+254736686529"]:visible').first()).toBeVisible()
  await expect(page.locator('a[href^="https://wa.me/254736686529"]:visible').first()).toBeVisible()
  await expect(page.locator('a[href="mailto:info@neobuild.co.ke"]:visible').first()).toBeVisible()
})

test('8. mobile navigation opens, expands the accordion and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('button', { name: 'Services', exact: true }).click()
  await page.locator('#mobile-nav a', { hasText: 'Acoustic Solutions' }).first().click()
  await expect(page).toHaveURL(/\/services\/acoustics$/)
})

test('9. routes survive direct open and refresh', async ({ page }) => {
  await page.goto('/services/acoustics')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Acoustic Solutions')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Acoustic Solutions')
  await page.goto('/studio')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Enquiry workspace')
  await page.goto('/no-such-page')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('isn’t part of the building')
})