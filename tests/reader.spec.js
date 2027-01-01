import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readBook } from '../scripts/handbook.mjs'
import { demos } from '../src/demos/catalog.js'
import { starters } from './starter-data.mjs'
import { buildPrompt } from '../src/prompts.js'

const book = readBook()
function expectedPrompt(id) {
  return buildPrompt(
    book.items.find((item) => item.id === id),
    starters.get(id),
  )
}
const capture = (page) =>
  page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (text) => (window.testCopy = text) },
    })
  })
const path = (item) =>
  './#/' + (item.code ? 'rule' : item.chapter ? 'skill' : 'recipe') + '/' + item.id
const heading = (page) => page.getByRole('heading', { level: 1 })
const demoButtons = (page) => page.getByRole('button', { name: /Try example for/ })
const dialog = (page) => page.getByRole('dialog')

test('the top bar stays visible and clears jump targets on all screen sizes', async ({ page }) => {
  const header = page.getByRole('banner')
  for (const width of [1366, 820, 390]) {
    await page.setViewportSize({ width, height: 720 })
    await page.goto('./')
    await page.locator('.stats a[href="#chapters"]').click()
    await expect(page.locator('#chapters')).toBeFocused()
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
    const bar = await header.boundingBox()
    expect(bar.y).toBe(0)
    expect((await page.locator('#chapters').boundingBox()).y).toBeGreaterThanOrEqual(bar.height)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    expect((await header.boundingBox()).y).toBe(0)
    await page.getByRole('button', { name: 'Search handbook' }).click()
    await expect(page.getByRole('combobox')).toBeFocused()
    await page.keyboard.press('Escape')
  }
})

test('the chapter and reader sidebars fit below the top bar', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 720 })
  const header = page.getByRole('banner')
  for (const [route, sidebar] of [
    ['chapter/ui-design', '.chapter-side'],
    ['rule/perf-01', '.reader-side'],
  ]) {
    await page.goto('./#/' + route)
    await expect(page.locator(sidebar)).toBeVisible()
    await page.evaluate(() => window.scrollTo(0, 600))
    const side = await page.locator(sidebar).boundingBox()
    expect(side.y).toBeGreaterThanOrEqual((await header.boundingBox()).height)
    expect(side.y + side.height).toBeLessThanOrEqual(720)
  }
})

test('each chapter, skill, rule and recipe has a working direct link', async ({ page }) => {
  test.setTimeout(Math.max(120000, book.items.length * 1100))
  const failures = []
  await capture(page)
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
    await expect(page.getByRole('button', { name: /Expand preview for/ })).toHaveCount(
      demos[item.id] ? 1 : 0,
    )
    if (demos[item.id]) await expect(page.locator('.preview-window .lab')).toBeVisible()
    if (item.code) {
      await expect(page.locator('ol.steps li')).toHaveCount(item.steps.length)
      await expect(page.locator('.prompt-preview')).toContainText(item.prompt)
    }
    if (!item.chapter) await expect(page.locator('.reading-link')).toHaveCount(item.related.length)
    const starter = starters.get(item.id)
    await expect(page.locator('.sample-block .commands')).toHaveText(starter.commands)
    await expect(page.locator('.sample-block .code')).toHaveText(starter.code)
    await page.getByRole('button', { name: 'Copy prompt' }).click()
    const copied = await page.evaluate(() => window.testCopy)
    expect(copied).toBe(await page.locator('.prompt-preview').textContent())
    expect(copied).toContain(starter.commands)
    expect(copied).toContain(starter.code)
    if (starter.usage) expect(copied).toContain(starter.usage.code)
    if (item.chapter) expect(copied).toBe(expectedPrompt(item.id))
    if (item.id === 'redis-cache-aside') expect(copied).toContain('class CacheUnavailable')
    if (item.id === 'background-jobs') expect(copied).toContain('def apply_event')
  }
  expect(failures).toEqual([])
})

test('every interactive example opens, fits a small phone, and returns focus on Escape', async ({
  page,
}) => {
  test.setTimeout(Math.max(120000, book.items.length * 1100))
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  await page.setViewportSize({ width: 320, height: 690 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./#/examples')
  const buttons = demoButtons(page)
  await expect(buttons).toHaveCount(Object.keys(demos).length)
  for (const item of book.items.filter((item) => demos[item.id])) {
    // Keep the accessible name check scoped to the expected card in a four-digit catalogue.
    const button = page
      .locator('.example-card[data-page="' + item.id + '"]')
      .getByRole('button', { name: 'Try example for ' + item.title, exact: true })
    await button.click()
    await expect(dialog(page)).toBeVisible()
    await expect(dialog(page).locator('h2')).toHaveText(item.title)
    await expect(dialog(page).locator('.lab')).toBeVisible()
    const overflow = await page
      .locator('dialog,dialog .lab,dialog .lab .sample')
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
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  for (const next of ['light', 'paper', 'dark']) {
    await page.getByRole('button', { name: 'Switch to ' + next + ' mode' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', next)
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', next)
  }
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
  await capture(page)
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
  expect(await page.evaluate(() => window.testCopy)).toBe(expectedPrompt('perf-01'))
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
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: 'Switch to light mode' }).click()
  await page.getByRole('button', { name: 'Switch to paper mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper')
  await page.getByRole('button', { name: 'Copy prompt' }).click()
  await expect(page.getByRole('textbox', { name: 'Text to copy' })).toHaveValue(
    expectedPrompt('ux-01'),
  )
  await page.keyboard.press('Escape')
  await expect(page.getByText(/Storage is unavailable/)).toBeVisible()
  await page.getByRole('tab', { name: 'Code' }).click()
  await page.getByRole('button', { name: 'Copy code' }).click()
  await expect(page.getByRole('textbox', { name: 'Text to copy' })).toHaveValue(
    starters.get('ux-01').code,
  )
})
test('common pages pass the automated WCAG A and AA checks', async ({ page }) => {
  test.setTimeout(Math.max(120000, book.items.length * 1100))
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
  const skills = book.items.filter((item) => !item.code)
  await page.getByRole('link', { name: skills.length + ' skills' }).click()
  await expect(heading(page)).toHaveText('Skill index')
  await expect(page.locator('.entry')).toHaveCount(skills.length)
  await page.getByLabel('Chapter', { exact: true }).selectOption('ui-design')
  await expect(page.locator('.entry')).toHaveCount(
    skills.filter((item) => item.chapter === 'ui-design').length,
  )
  await page.goBack()
  await page.locator('.colophon summary').click()
  await page.getByRole('link', { name: 'GlowCard effect' }).click()
  await expect(heading(page)).toHaveText('GlowCard')
})

test('the cover credits Laabh Gupta and links to the portfolio', async ({ page }) => {
  await page.goto('./')
  const credit = page.locator('.publication')
  await expect(credit).toContainText('By Laabh Gupta')
  await expect(credit.getByRole('link', { name: 'Laabh Gupta' })).toHaveAttribute(
    'href',
    'https://laabh-portfolio.netlify.app/',
  )
  await expect(page.locator('footer').getByRole('link', { name: 'Laabh Gupta' })).toBeVisible()
})

test('copy commands, code or the complete prompt with page-local context', async ({ page }) => {
  await capture(page)
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('./#/skill/progress-ring')
  const starter = starters.get('progress-ring')
  await page.getByRole('button', { name: 'Code & prompt' }).click()
  await expect(page.locator('#use-in-project')).toBeFocused()
  await page.getByRole('button', { name: 'ProgressRing.jsx' }).click()
  await expect(page.getByRole('tab', { name: 'Code' })).toBeFocused()
  await page.getByRole('button', { name: 'Copy usage' }).click()
  expect(await page.evaluate(() => window.testCopy)).toBe(starter.usage.code)
  await page.getByRole('tab', { name: 'Commands' }).click()
  await page.getByRole('button', { name: 'Copy commands' }).click()
  expect(await page.evaluate(() => window.testCopy)).toBe(starter.commands)
  const tab = (name) => page.getByRole('tab', { name, exact: true })
  await tab('Commands').press('ArrowRight')
  await expect(tab('Code')).toBeFocused()
  await page.getByRole('button', { name: 'Copy code' }).click()
  expect(await page.evaluate(() => window.testCopy)).toBe(starter.code)
  await tab('Code').press('End')
  await expect(tab('Prompt')).toBeFocused()
  await page.locator('.add-context summary').click()
  const field = page.getByLabel('Stack, target file and constraints')
  const note = 'Keep the import component in src/Upload.tsx'
  await field.fill(note)
  await page.getByRole('button', { name: 'Copy prompt' }).click()
  const full = await page.evaluate(() => window.testCopy)
  expect(full).toContain(note)
  expect(full).toContain(starter.code)
  expect(full).toContain(starter.commands)
  expect(full).toBe(await page.locator('.prompt-preview').textContent())
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await page.goto('./#/rule/perf-01')
  await expect(page.locator('.prompt-preview')).not.toContainText(note)
  await page.goBack()
  await expect(field).toHaveValue('')
})

test('saved themes are honoured and unrecognised values fall back to dark', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'handbook:theme',
      JSON.stringify(new URL(location.href).searchParams.get('theme')),
    )
  })
  for (const saved of ['light', 'paper', 'old-theme']) {
    await page.goto('./?theme=' + saved)
    await expect(heading(page)).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme',
      saved === 'old-theme' ? 'dark' : saved,
    )
  }
})

test('paper and light remain readable on narrow screens in every prompt tab', async ({ page }) => {
  test.setTimeout(Math.max(120000, book.items.length * 1100))
  await page.setViewportSize({ width: 360, height: 800 })
  const issues = []
  await page.goto('./')
  for (const mode of ['light', 'paper']) {
    await page.getByRole('button', { name: 'Switch to ' + mode + ' mode' }).click()
    for (const route of ['', 'skill/ai-input', 'rule/sec-01', 'recipe/database-backups']) {
      await page.goto('./#/' + route)
      await heading(page).waitFor()
      await page.evaluate(() => document.fonts.ready)
      if (route) {
        for (const name of ['Commands', 'Code', 'Prompt']) {
          await page.getByRole('tab', { name, exact: true }).click()
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBeLessThanOrEqual(360)
        }
        await page.locator('.add-context summary').click()
      }
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()
      for (const v of result.violations)
        issues.push([
          mode,
          route,
          v.id,
          v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
        ])
    }
  }
  expect(issues).toEqual([])
})
