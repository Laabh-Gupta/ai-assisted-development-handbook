import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readBook } from '../scripts/handbook.mjs'
import { skillInstallCommand } from '../src/search/sources.js'

const items = readBook().items
const recent = items.filter((item) => item.workshop || item.guide?.startsWith('field-'))
const sliderId = 'image-comparison-slider'
const daylight = (page) => page.getByRole('slider', { name: 'Daylight visible' })
const getLesson = (id) => items.find((item) => item.id === id)

test('a reader can browse by source and chapter, recover from an empty filter and check a pasted link', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('./')
  await page.getByRole('link', { name: 'New skills', exact: true }).click()
  await expect(page.locator('h1')).toHaveText('New skills')
  const source = page.getByRole('combobox', { name: 'Source' })
  const chapter = page.getByRole('combobox', { name: 'Chapter' })
  const rows = page.locator('.entry')
  await expect(rows).toHaveCount(recent.length)
  await source.selectOption('handbook')
  await expect(rows).toHaveCount(recent.filter((item) => item.workshop).length)
  await source.selectOption('21st')
  await expect(rows).toHaveCount(
    recent.filter((item) => !item.sourceSkill && !item.workshop).length,
  )
  await expect(rows.first()).toContainText('Image Comparison Slider')
  await chapter.selectOption('ai')
  await expect(rows).toHaveCount(0)
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(rows).toHaveCount(recent.length)
  await source.selectOption('obra')
  await chapter.selectOption('tools')
  const subset = recent.filter(
    (item) => item.chapter === 'tools' && item.sources[0].url.includes('/obra/'),
  )
  await expect(rows).toHaveCount(subset.length)
  await rows.first().locator('a.entry-main').click()
  await expect(page.locator('h1')).toHaveText(subset[0].title)
  await page.goBack()
  await expect(source).toHaveValue('obra')
  await expect(chapter).toHaveValue('tools')
  await page.getByRole('link', { name: 'All handbook skills' }).click()
  const input = page.getByRole('textbox', { name: 'Find a skill…' })
  await input.fill(
    'https://21st.dev/community/components/minhxthanh/image-comparison-slider/default',
  )
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('Image Comparison Slider')
  await input.fill(getLesson('hybrid-search').sources[0].url)
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('Hybrid search')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  )
})

test('the comparison has keyboard, pointer, preset and expansion controls', async ({ page }) => {
  await page.goto('./')
  const input = daylight(page)
  await input.press('End')
  await expect(input).toHaveAttribute('aria-valuetext', '100% daylight, 0% night')
  await page.locator('.new-skills h2 a').click()
  await expect(page.locator('h1')).toHaveText('Image Comparison Slider')
  await expect(input).toHaveValue('50')
  await input.press('ArrowRight')
  await expect(input).toHaveValue('51')
  const button = (name) => page.getByRole('button', { name, exact: true })
  await button('Night').click()
  await expect(input).toHaveValue('0')
  await button('Day').click()
  await expect(input).toHaveValue('100')
  await button('Split').click()
  await expect(input).toHaveValue('50')
  await input.scrollIntoViewIfNeeded()
  const rect = await input.boundingBox()
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2)
  await page.mouse.down()
  await page.mouse.move(rect.x + rect.width / 4, rect.y + rect.height / 2, { steps: 8 })
  await page.mouse.up()
  const moved = Number(await input.inputValue())
  expect(moved).toBeGreaterThan(18)
  expect(moved).toBeLessThan(32)
  await page.getByRole('button', { name: /Expand preview for/ }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(input).toHaveValue(String(moved))
  await page.keyboard.press('Escape')
  await button('Reset preview').click()
  await expect(input).toHaveValue('50')
  await expect(page.getByText('Copy install command')).toHaveCount(0)
  await expect(page.locator('.skill-attribution a')).toHaveAttribute(
    'href',
    getLesson(sliderId).sources[0].url,
  )
})

test('a local GitHub exercise responds to controls, compares to its start and copies the optional pinned command', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          window.copiedForTest = text
        },
      },
    }),
  )
  await page.goto('./#/skill/kpi-dashboard-design')
  const lesson = getLesson('kpi-dashboard-design')
  const report = page.locator('.practice-output')
  await expect(report).toContainText('20.0%')
  await page.getByRole('button', { name: 'Compare with start' }).click()
  await page.getByRole('slider', { name: 'This week' }).press('Home')
  await expect(report).toContainText('-100.0%')
  await expect(report.locator('.practice-old').last()).toContainText('20.0%')
  await page.getByRole('slider', { name: 'Last week' }).press('Home')
  await expect(report).toContainText('No baseline')
  await page.getByRole('button', { name: 'Reset preview' }).click()
  await expect(report).toContainText('20.0%')
  await page.getByRole('button', { name: 'Copy install command' }).click()
  expect(await page.evaluate(() => window.copiedForTest)).toBe(skillInstallCommand(lesson))
  await page.getByRole('button', { name: 'Copy prompt' }).click()
  const prompt = await page.evaluate(() => window.copiedForTest)
  expect(prompt).toContain(lesson.sources[0].url)
  expect(prompt).toContain(lesson.verify)
  expect(prompt).toContain('console.table(result)')
})

test('new collection controls and attribution remain readable in each theme', async ({ page }) => {
  test.setTimeout(90000)
  for (const theme of ['dark', 'paper', 'light']) {
    await page.goto('./#/new')
    await page.evaluate(
      (mode) => localStorage.setItem('handbook:theme', JSON.stringify(mode)),
      theme,
    )
    await page.reload()
    await page.locator('.source-filters select').selectOption('21st')
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
    for (const selector of ['.source-filters', '.skill-attribution']) {
      if (selector === '.skill-attribution') await page.goto('./#/skill/hybrid-search')
      await expect(page.locator(selector)).toBeVisible()
      const report = await new AxeBuilder({ page })
        .include(selector)
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()
      expect(report.violations.map((v) => [v.id, v.nodes[0].failureSummary])).toEqual([])
    }
  }
})

test('visual lessons show the active scenario on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await page.goto('./#/skill/tailwind-theme-variables')
  const sample = page.locator('.skill-figure')
  const button = sample.locator('.fig-action')
  await page.getByRole('slider', { name: 'Corner radius' }).press('End')
  await expect(button).toHaveCSS('border-radius', '24px')
  await page.getByRole('button', { name: 'Plum' }).click()
  await expect(button).toHaveCSS('background-color', 'rgb(112, 26, 117)')
  await page.goto('./#/skill/ios-accessibility-and-localisation')
  await page.getByRole('button', { name: 'Arabic' }).click()
  await page.getByRole('slider', { name: 'Text scale' }).press('End')
  await expect(sample.locator('[lang=ar]')).toHaveAttribute('dir', 'rtl')
  await expect(sample).toContainText('احجز الآن')
  await page.goto('./#/skill/hybrid-search')
  await page.getByRole('slider', { name: 'Keyword weight' }).press('Home')
  await expect(page.locator('.practice-output dd').last()).toContainText('Payment help')
  await expect(sample).toContainText('94')
  await page.getByRole('slider', { name: 'Keyword weight' }).press('End')
  await expect(page.locator('.practice-output dd').last()).toContainText('Error E14')
  await expect(sample).toContainText('96')
  await page.goto('./#/skill/expo-gesture-animation')
  await page.getByRole('button', { name: 'Up', exact: true }).click()
  await expect(sample.locator('.fig-sheet>div')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)')
})

test('a phone reader can explore each new source and verify a Redis batching estimate', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 820 })
  await page.goto('./#/new')
  const filter = page.getByRole('combobox', { name: 'Source' })
  const rows = page.locator('.entry')
  for (const owner of ['firebase', 'sveltejs', 'stripe', 'neondatabase', 'prisma', 'redis']) {
    const entries = recent.filter((item) =>
      item.sources[0].url.startsWith('https://github.com/' + owner + '/'),
    )
    expect(entries.length).toBeGreaterThan(0)
    await filter.selectOption(owner)
    await expect(rows).toHaveCount(entries.length)
    await expect(rows.first()).toContainText(entries[0].title)
  }
  await rows
    .filter({ hasText: 'Redis connection reuse and pipelining' })
    .locator('a.entry-main')
    .click()
  const report = page.locator('.practice-output')
  const bars = report.locator('.fig-plot b')
  await expect(bars).toHaveText(['120', '15'])
  await page.getByRole('slider', { name: 'Commands per batch' }).press('Home')
  await expect(bars).toHaveText(['120', '120'])
  await page.getByRole('slider', { name: 'Commands per batch' }).press('End')
  await expect(bars).toHaveText(['120', '5'])
  await expect(report.getByRole('status')).toContainText('115 ms')
  await expect(page.getByRole('link', { name: 'Pipelining', exact: true })).toHaveAttribute(
    'href',
    'https://redis.io/docs/latest/develop/using-commands/pipelining/',
  )
})

test('a basket can expose a stale total and the rollout separates fetching from activation', async ({
  page,
}) => {
  await page.goto('./#/skill/derived-values-in-svelte')
  const proof = page.locator('.skill-figure')
  const result = page.locator('.practice-output').getByRole('status')
  await expect(proof).toContainText('24 credits')
  await page.getByRole('button', { name: 'Initial snapshot', exact: true }).click()
  await expect(proof).toContainText('8 credits')
  await expect(result).toContainText('Stale total')
  await page.getByRole('slider', { name: 'Copies' }).press('Home')
  await page.getByRole('button', { name: 'Derived total', exact: true }).click()
  await expect(proof).toContainText('0 credits')
  await expect(result).toContainText('Matches basket')
  await page.goto('./#/skill/releasing-features-with-firebase-remote-config')
  await expect(result.locator('dd').last()).toHaveText('New toolbar')
  await page.getByRole('button', { name: 'Just fetched', exact: true }).click()
  await expect(result.locator('dd')).toHaveText(['Yes', 'New toolbar', 'Old toolbar'])
  await page.getByRole('button', { name: 'Offline', exact: true }).click()
  await expect(result.locator('dd')).toHaveText(['Yes', 'Unavailable', 'Old toolbar'])
})
