import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readBook } from '../scripts/handbook.mjs'
import { demos } from '../src/demos/catalog.js'

const book = readBook()
const path = (item) =>
  './#/' + (item.code ? 'rule' : item.chapter ? 'skill' : 'recipe') + '/' + item.id
const heading = (page) => page.getByRole('heading', { level: 1 })
const demoButtons = (page) => page.getByRole('button', { name: /Try example for/ })
const dialog = (page) => page.getByRole('dialog')

test('each chapter, skill, rule and recipe has a working direct link', async ({ page }) => {
  test.setTimeout(120000)
  const failures = []
  page.on('pageerror', (error) => failures.push(error.message))
  page.on('response', (res) => {
    if (!res.ok() && res.status() !== 304) failures.push(res.url())
  })
  await page.goto('./')
  await expect(page.locator('.chapter-card')).toHaveCount(book.chapters.length)
  for (const chapter of book.chapters) {
    await page.goto('./#/chapter/' + chapter.id)
    await expect(heading(page)).toHaveText(chapter.title)
    await expect(page.locator('.entry')).toHaveCount(chapter.ids.length)
    await expect(demoButtons(page)).toHaveCount(chapter.ids.filter((id) => demos[id]).length)
  }
  for (const item of [...book.items, ...book.recipes]) {
    await page.goto(path(item))
    await expect(heading(page)).toHaveText(item.title)
    await expect(page.getByRole('button', { name: 'Copy prompt' })).toHaveCount(1)
    await expect(demoButtons(page)).toHaveCount(demos[item.id] ? 1 : 0)
    if (item.code) {
      await expect(page.locator('ol.steps li')).toHaveCount(item.steps.length)
      await expect(page.locator('.prompt p')).toHaveText(item.prompt)
    }
    if (!item.chapter) await expect(page.locator('.reading-link')).toHaveCount(item.related.length)
  }
  expect(failures).toEqual([])
})

test('every interactive example opens, fits a small phone, and returns focus on Escape', async ({
  page,
}) => {
  test.setTimeout(120000)
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  await page.setViewportSize({ width: 320, height: 690 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./#/examples')
  const buttons = demoButtons(page)
  await expect(buttons).toHaveCount(Object.keys(demos).length)
  for (const item of book.items.filter((item) => demos[item.id])) {
    const button = page.getByRole('button', { name: 'Try example for ' + item.title, exact: true })
    await button.click()
    await expect(dialog(page)).toBeVisible()
    await expect(dialog(page).locator('h2')).toHaveText(item.title)
    await expect(page.locator('.lab').first()).toBeVisible()
    const overflow = await page
      .locator('dialog,.lab,.lab .sample')
      .evaluateAll((els) =>
        els.filter((el) => el.scrollWidth > el.clientWidth + 2).map((el) => el.className),
      )
    if (overflow.length) errors.push([item.id, ...overflow])
    await page.keyboard.press('Escape')
    await expect(dialog(page)).toHaveCount(0)
    await expect(button).toBeFocused()
  }
  expect(errors).toEqual([])
})

test('grid, list and theme choices persist after reload', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'List view' }).click()
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'List view' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('.plate img')).toHaveJSProperty('complete', true)
  expect(await page.locator('.plate img').evaluate((img) => img.naturalWidth)).toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Grid view' }).click()
  await expect(page.locator('.chapter-grid')).not.toHaveClass(/as-list/)
})

test('search supports normal text, a rule code, keyboard navigation and copy', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (text) => (window.testCopy = text) },
    }),
  )
  await page.goto('./')
  await expect(heading(page)).toBeVisible()
  await page.keyboard.press('/')
  const search = page.getByRole('combobox')
  await expect(search).toBeFocused()
  await search.fill('unfindable123')
  await expect(page.getByText('0 results')).toBeVisible()
  await search.fill('redis')
  await expect(page.getByRole('option').first()).toContainText('Redis')
  await search.press('ArrowDown')
  await expect(search).toHaveAttribute('aria-activedescendant', 'match-1')
  await search.fill('perf-01')
  await search.press('Enter')
  await expect(page).toHaveURL(/#\/rule\/perf-01$/)
  await page.getByRole('button', { name: 'Copy prompt' }).click()
  expect(await page.evaluate(() => window.testCopy)).toBe(
    book.items.find((i) => i.id === 'perf-01').prompt,
  )
  await page.getByRole('button', { name: 'Copy link' }).click()
  expect(await page.evaluate(() => window.testCopy)).toEqual(page.url())
  await page.keyboard.press('Control+k')
  await expect(search).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog(page)).toHaveCount(0)
})
test('saving, reading, resuming and removing bookmarks work across reloads', async ({ page }) => {
  await page.goto('./#/chapter/ui-design')
  await page.getByRole('button', { name: 'Interface examples 6' }).click()
  await expect(page.locator('.entry')).toHaveCount(6)
  await page.getByRole('textbox', { name: 'Find a skill…' }).fill('ring')
  await page.getByRole('heading', { name: 'Progress Ring', exact: true }).click()
  await page.getByRole('button', { name: 'Save Progress Ring' }).click()
  await page.getByRole('button', { name: 'Mark as read' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Read', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.getByRole('link', { name: 'Contents', exact: true }).first().click()
  await expect(page.locator('.resume')).toContainText('Progress Ring')
  await page.getByRole('link', { name: 'Bookmarks' }).click()
  await expect(page.locator('.entry')).toHaveCount(1)
  await page.getByRole('button', { name: 'Remove bookmark for Progress Ring' }).click()
  await expect(page.getByText('Your reading list is empty')).toBeVisible()
})
test('the narrow menu, recipe and source viewer work under a subdirectory', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 768 })
  await page.goto('./')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page.getByRole('link', { name: 'Production Rules', exact: true }).click()
  await page
    .getByRole('link', { name: /Cache Repeated Reads with Redis/i })
    .last()
    .click()
  await expect(heading(page)).toHaveText('Cache Repeated Reads with Redis')
  await page.reload()
  await page.getByRole('button', { name: 'Python example' }).click()
  await expect(dialog(page).locator('code')).toContainText('def ')
  await page.keyboard.press('Escape')
  await expect(dialog(page)).toHaveCount(0)
})
test('reading stays available when storage and clipboard permissions are denied', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined })
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw Error('disabled for test')
      },
    })
  })
  await page.goto('./#/rule/ux-01')
  await page.getByRole('button', { name: 'Copy prompt' }).click()
  await expect(page.getByRole('textbox', { name: 'Text to copy' })).toHaveValue(
    book.items.find((i) => i.id === 'ux-01').prompt,
  )
  await page.keyboard.press('Escape')
  await expect(page.getByText(/Storage is unavailable/)).toBeVisible()
})
test('common pages pass the automated WCAG A and AA checks', async ({ page }) => {
  test.setTimeout(120000)
  const problems = []
  for (const route of [
    '',
    'chapter/ui-design',
    'skill/animated-tabs',
    'rule/perf-01',
    'recipe/redis-cache-aside',
    'bookmarks',
    'examples',
  ]) {
    await page.goto('./#/' + route)
    await heading(page).waitFor()
    await page.evaluate(() => document.fonts.ready)
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    for (const v of result.violations)
      problems.push([route, v.id, v.nodes.slice(0, 3).map((n) => n.target)])
  }
  expect(problems).toEqual([])
})

test('skill index and colophon links lead to working entries', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('link', { name: '116 skills' }).click()
  await expect(heading(page)).toHaveText('Skill index')
  await expect(page.locator('.entry')).toHaveCount(116)
  await page.getByLabel('Chapter', { exact: true }).selectOption('ui-design')
  await expect(page.locator('.entry')).toHaveCount(13)
  await page.goBack()
  await page.locator('.colophon summary').click()
  await page.getByRole('link', { name: 'GlowCard effect' }).click()
  await expect(heading(page)).toHaveText('GlowCard')
})
