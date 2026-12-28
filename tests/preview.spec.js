import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { demos } from '../src/demos/catalog.js'
import { readBook } from '../scripts/handbook.mjs'

const { items } = readBook()
const pages = items.filter(({ id }) => demos[id])
const route = ({ code, id }) => './#/' + (code ? 'rule/' : 'skill/') + id
const stage = (page) => page.locator('.preview-bed .lab')
const expand = (page) => page.getByRole('button', { name: /Expand preview for/ })
const open = async (page, slug) => {
  await page.goto('./#/skill/' + slug)
  await expect(stage(page)).toBeVisible()
}

test('a skill opens a real working preview, preserves it across resizing and expansion, and resets on request', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await open(page, 'ai-input')
  const box = page.getByLabel('Support message')
  await page.getByRole('button', { name: 'Plan a launch' }).click()
  await expect(box).toHaveValue(/short checklist/)
  await box.fill('First line\nSecond line')
  const width = async () => (await stage(page).boundingBox()).width
  expect(await width()).toBeGreaterThan(700)
  await page.getByRole('button', { name: 'Phone width', exact: true }).click()
  expect(await width()).toBeLessThanOrEqual(375)
  await page.getByRole('button', { name: 'Full width', exact: true }).click()
  await expand(page).click()
  const modal = page.getByRole('dialog')
  await expect(modal).toBeVisible()
  expect((await modal.boundingBox()).width).toBeGreaterThan(1200)
  expect((await modal.boundingBox()).height).toBeGreaterThan(630)
  await expect(stage(page)).toHaveCount(1)
  await expect(box).toHaveValue('First line\nSecond line')
  await box.fill('Edited in expanded view')
  await page.keyboard.press('Escape')
  await expect(expand(page)).toBeFocused()
  await expect(box).toHaveValue('Edited in expanded view')
  await page.getByRole('button', { name: 'Reset preview' }).click()
  await expect(box).toHaveValue('')
})

test('Try example opens a full phone view with a working path to the inline article', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 770 })
  await page.goto('./#/chapter/ui-design')
  await page.getByRole('button', { name: 'Try example for Progress Ring' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  const bounds = await dialog.boundingBox()
  expect(bounds.width).toBeGreaterThanOrEqual(370)
  expect(bounds.height).toBeGreaterThanOrEqual(750)
  await dialog.getByRole('slider', { name: 'Rows read' }).press('Home')
  await expect(dialog.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
  await dialog.getByRole('link', { name: /Read skill/ }).click()
  await expect(page.locator('h1')).toHaveText('Progress Ring')
  await expect(dialog).toHaveCount(0)
  await expect(stage(page)).toBeVisible()
  await page.getByLabel('Total unknown').check()
  await expect(stage(page).getByRole('progressbar')).not.toHaveAttribute('aria-valuenow')
})

test('the booking exercise distinguishes bad times and a full room without a network call', async ({
  page,
}) => {
  const calls = []
  page.on('request', (r) => {
    if (['fetch', 'xhr'].includes(r.resourceType())) calls.push(r.url())
  })
  await open(page, 'fastapi')
  const outcome = stage(page).getByRole('status')
  await expect(outcome).toContainText('201')
  await stage(page).getByRole('checkbox').check()
  await expect(outcome).toContainText('409')
  await stage(page).getByRole('slider', { name: 'End hour' }).press('Home')
  await expect(outcome).toContainText('422')
  expect(calls).toEqual([])
})

test('all inline examples fit a 320 pixel screen and load in the reader', async ({ page }) => {
  test.setTimeout(Math.max(150000, pages.length * 1000))
  await page.setViewportSize({ width: 320, height: 720 })
  const problems = []
  page.on('pageerror', (error) => problems.push(error.message))
  for (const item of pages) {
    await page.goto(route(item))
    await expect(page.locator('h1')).toHaveText(item.title)
    await expect(stage(page)).toBeVisible()
    const issue = await page
      .locator(
        'html,.preview-window,.preview-bar,.preview-bed,.lab,.lab .sample,.case-study,.studio-demo,.case-work,.practice,.practice-input,.practice-output,.compare-demo,.skill-figure',
      )
      .evaluateAll((els) =>
        els
          .filter((el) => el.scrollWidth > el.clientWidth + 2)
          .map((el) => [el.className, el.scrollWidth, el.clientWidth]),
      )
    if (issue.length) problems.push([item.id, ...issue])
  }
  expect(problems).toEqual([])
})

for (const mode of ['dark', 'light', 'paper']) {
  test(
    mode + ' previews pass automated accessibility checks including controls and contrast',
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.addInitScript(
        (mode) => localStorage.setItem('handbook:theme', JSON.stringify(mode)),
        mode,
      )
      test.setTimeout(Math.max(240000, pages.length * 1650))
      const violations = []
      await page.setViewportSize({ width: 1080, height: 880 })
      for (const item of pages) {
        await page.goto(route(item))
        await expect(page.locator('h1')).toHaveText(item.title)
        await expect(stage(page)).toBeVisible()
        const result = await new AxeBuilder({ page })
          .include('.preview-window')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze()
        for (const v of result.violations)
          violations.push([item.id, v.id, v.nodes[0].target, v.nodes[0].failureSummary])
      }
      expect(violations).toEqual([])
    },
  )
}

test('the examples gallery previews nearby cards and keeps their controls out of the reading order', async ({
  page,
}) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('./#/examples')
  const cards = page.locator('.example-card')
  await expect(cards).toHaveCount(pages.length)
  const first = cards.first()
  await expect(first.locator('.example-poster .lab')).toBeVisible()
  await expect(first.getByRole('slider')).toHaveCount(0)
  await expect(cards.last().locator('.lab')).toHaveCount(0)
  await expect(first.getByRole('heading')).toHaveText('Progress Ring')
  const start = await first.boundingBox()
  const second = await cards.nth(1).boundingBox()
  expect(second.x).toBeGreaterThan(start.x)
  expect(second.y).toBe(start.y)
  for (const width of [375, 1024, 320, 1280]) {
    await page.setViewportSize({ width, height: 820 })
    const poster = first.locator('.example-poster')
    const image = poster.locator('.preview-device')
    await expect
      .poll(async () => {
        const frame = await poster.boundingBox()
        const content = await image.boundingBox()
        return (
          content.width > 100 &&
          content.width <= frame.width + 1 &&
          content.height <= frame.height + 1
        )
      })
      .toBe(true)
  }
  await cards.nth(68).scrollIntoViewIfNeeded()
  await expect(cards.nth(68).locator('.lab')).toBeVisible()
  await first.scrollIntoViewIfNeeded()
  await expect(first.locator('.lab')).toBeVisible()
  await page.getByRole('button', { name: 'List view' }).click()
  await expect(cards).toHaveCount(0)
  await expect(page.locator('.entry')).toHaveCount(pages.length)
  await page.getByRole('button', { name: 'Grid view' }).click()
  await page.getByRole('textbox', { name: 'Find an example…' }).fill('Animated Tabs')
  await expect(first.locator('.example-poster .lab')).toBeVisible()
  await first.getByRole('button', { name: /Try example/ }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('tab', { name: 'Files' }).click()
  await expect(dialog.getByRole('tabpanel')).toContainText('tokens.css')
  expect(
    await page
      .locator('[id]')
      .evaluateAll((els) => els.map((el) => el.id).filter((id, i, ids) => ids.indexOf(id) !== i)),
  ).toEqual([])
  await page.keyboard.press('Escape')
  const image = await first.locator('.example-poster').boundingBox()
  await page.mouse.click(image.x + image.width / 2, image.y + image.height / 2)
  await expect(page.locator('h1')).toHaveText('Animated Tabs')
  await expect(stage(page)).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('textbox', { name: 'Find an example…' })).toHaveValue('Animated Tabs')
  await expect(first.getByRole('heading')).toHaveText('Animated Tabs')
  expect(errors).toEqual([])
})

test('the actual example archive is downloadable on the project subpath', async ({ page }) => {
  await open(page, 'ai-input')
  const link = page.getByRole('link', { name: 'Download example', exact: true })
  await expect(link).toHaveAttribute('href', './examples/ai-input.zip')
  const download = page.waitForEvent('download')
  await link.click()
  const file = await download
  expect(file.suggestedFilename()).toBe('ai-input.zip')
  expect(await file.failure()).toBeNull()
  await expand(page).click()
  await expect(
    page.getByRole('dialog').getByRole('link', { name: 'Download example' }),
  ).toHaveAttribute('href', './examples/ai-input.zip')
})
