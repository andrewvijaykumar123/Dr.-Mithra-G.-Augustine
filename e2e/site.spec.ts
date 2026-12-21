import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => { throw e })
})

test('home renders without overflow or console errors', async ({ page }, info) => {
  const errors: string[] = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mithra')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(0)
  await page.waitForTimeout(2800)
  await page.screenshot({ path: `screenshots/${info.project.name}-hero.png` })
  expect(errors).toEqual([])
})

test('every section is present and screenshots at full page', async ({ page }, info) => {
  await page.goto('./')
  for (const id of ['story', 'timeline', 'mcc', 'transforming', 'beyond', 'honours', 'photos', 'videos', 'press', 'voices', 'words', 'legacy', 'memorial', 'share', 'sources']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }
  await page.waitForTimeout(500)
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(0)
  await page.screenshot({ path: `screenshots/${info.project.name}-timeline.png` })
})

test('timeline cards expand by keyboard', async ({ page }) => {
  await page.goto('./')
  const btn = page.getByRole('button', { name: /Born in Guntur/ })
  await btn.scrollIntoViewIfNeeded()
  await btn.focus()
  await page.keyboard.press('Enter')
  await expect(btn).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText('Sources disagree')).toBeVisible()
})

test('press search filters results', async ({ page }) => {
  await page.goto('./')
  await page.getByPlaceholder('Search headlines and summaries').fill('Matters')
  await expect(page.getByRole('status').filter({ hasText: 'articles shown' })).toContainText('1 of 4')
})

test('video loads only after interaction', async ({ page }) => {
  await page.goto('./')
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: /Play video/ }).first().click()
  await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/BHrRJraMqI0"]')).toHaveCount(1)
})

test('deep links work on refresh', async ({ page }) => {
  await page.goto('./#/archive')
  await expect(page.getByRole('heading', { name: 'The full archive' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'The full archive' })).toBeVisible()
  await page.goto('./#/sources')
  await expect(page.getByRole('table')).toBeVisible()
})

test('reduced motion keeps all content visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await expect(page.getByText('Scholar. Educator. Visionary. Mentor.')).toBeVisible()
})

test('no serious accessibility violations on home', async ({ page }) => {
  await page.goto('./')
  await page.waitForTimeout(1800)
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
  expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
})

test('intro curtain plays once per visit and can be skipped', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }))
  await page.goto('./')
  await expect(page.getByTestId('intro')).toBeAttached()
  await page.keyboard.press('Escape')
  await expect(page.getByTestId('intro')).toHaveCount(0, { timeout: 5000 })
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mithra')
  await page.reload()
  await expect(page.getByTestId('intro')).toHaveCount(0)
})

test('timeline pins and travels sideways on desktop', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024, 'pinned layout is desktop only')
  await page.goto('./')
  await page.evaluate(() => window.scrollTo(0, (document.getElementById('timeline')?.offsetTop ?? 0) + 2200))
  await page.waitForTimeout(600)
  const x = await page.locator('#timeline ol').first().evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41)
  expect(x).toBeLessThan(-200)
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('mobile menu opens and navigates', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) >= 1280, 'full nav is shown on wide screens')
  await page.goto('./')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(page.locator('#mobile-menu')).toBeVisible()
  await page.locator('#mobile-menu').getByRole('button', { name: 'Honours' }).click()
  await expect(page.locator('#mobile-menu')).toHaveCount(0)
})

test('smooth scrolling responds to the mouse wheel and nav clicks', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024, 'wheel scrolling is a desktop behaviour')
  await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }))
  await page.goto('./')
  await page.keyboard.press('Escape')
  await expect(page.getByTestId('intro')).toHaveCount(0, { timeout: 5000 })
  await page.mouse.move(700, 400)
  await page.mouse.wheel(0, 1200)
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBeGreaterThan(1150)
  await page.mouse.wheel(0, -80)
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: 'Honours' }).first().click()
  await expect.poll(() => page.evaluate(() => Math.abs((document.getElementById('honours')?.getBoundingClientRect().top ?? 999) - 72)), { timeout: 6000 }).toBeLessThan(120)
})