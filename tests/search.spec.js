import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function searchBox(page) {
  await page.getByRole('button', { name: 'Search handbook' }).click()
  const input = page.getByRole('combobox', { name: /Search chapters/ })
  await expect(input).toBeFocused()
  return input
}

test('a problem description shows a plain-language match and separate related links', async ({
  page,
}) => {
  await page.goto('./')
  const input = await searchBox(page)
  const requests = []
  page.on('request', (req) => {
    if (['fetch', 'xhr'].includes(req.resourceType())) requests.push(req.url())
  })
  await page.getByRole('button', { name: 'Stop double payments' }).click()
  await expect(input).toBeFocused()
  const options = page.getByRole('option')
  await expect(options.first()).toContainText('Make retried writes idempotent')
  await expect(options.first()).toContainText('charged twice')
  const more = page.getByRole('group', { name: 'Related topics' })
  await expect(more.getByRole('option').first()).toBeVisible()
  await input.fill('When I enter letters in a search box it sends a request for every keypress')
  await expect(options.first()).toContainText('PERF-02')
  await input.fill('no one can see my private api key')
  await expect(options.first()).toContainText('SEC-02')
  await input.fill('ANIMTED TBAS')
  await expect(options.first()).toContainText('Animated Tabs')
  await input.press('ArrowUp')
  await expect(options.last()).toHaveAttribute('aria-selected', 'true')
  await input.press('ArrowDown')
  await expect(input).toHaveAttribute('aria-activedescendant', 'match-0')
  await input.press('Enter')
  await expect(page.locator('h1')).toHaveText('Animated Tabs')
  expect(requests).toEqual([])
})

test('scope controls keep the question and clear unrelated hits', async ({ page }) => {
  await page.goto('./')
  const input = await searchBox(page)
  const modal = page.getByRole('dialog')
  await input.fill('redis')
  await modal.getByRole('button', { name: 'Walkthroughs' }).click()
  await expect(modal.getByRole('option')).toHaveCount(1)
  await expect(modal.getByRole('option')).toHaveAttribute('href', '#/recipe/redis-cache-aside')
  await modal.getByRole('button', { name: 'Rules' }).click()
  await expect(modal.getByRole('option').first()).toHaveAttribute('href', '#/rule/perf-01')
  await input.fill('cards that glow on hover')
  await expect(modal.getByRole('status')).toContainText('0 results')
  await modal.getByRole('button', { name: 'Search all topics' }).click()
  await expect(input).toHaveValue('cards that glow on hover')
  await expect(modal.getByRole('option').first()).toHaveAttribute('href', '#/skill/glowcard')
  await modal.getByRole('button', { name: 'Clear search' }).click()
  await expect(input).toHaveValue('')
  await expect(modal.getByRole('status')).toHaveText('Browse chapters')
  await expect(modal.getByRole('option')).toHaveCount(9)
})

test('chapter, index and example searches rank results and keep filters on Back', async ({
  page,
}) => {
  await page.goto('./#/chapter/production')
  await page.getByRole('button', { name: /Performance and Efficiency/ }).click()
  const filter = page.getByRole('textbox', { name: 'Find a rule or skill…' })
  const question = 'I want to load photos only if someone scrolls near them'
  await filter.fill(question)
  const entries = page.locator('.entry-main')
  await expect(entries.first()).toContainText('PERF-03')
  await expect(entries.first().locator('p')).toContainText(/scrolls near|become visible/)
  const nearby = page.getByRole('region', { name: 'Related topics' })
  await expect(nearby.getByRole('link')).toHaveCount(1)
  await expect(nearby.getByRole('link')).toHaveAttribute('href', '#/rule/perf-04')
  await entries.first().click()
  await expect(page).toHaveURL(/#\/rule\/perf-03$/)
  await page.goBack()
  await expect(filter).toHaveValue(question)
  await expect(page.getByRole('button', { name: /Performance and Efficiency/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await filter.fill('cards that glow on hover')
  await expect(entries).toHaveCount(0)
  await expect(nearby).toHaveCount(0)
  await page.getByRole('button', { name: 'Search whole handbook' }).click()
  const input = page.getByRole('combobox', { name: /Search chapters/ })
  await expect(input).toHaveValue('cards that glow on hover')
  await input.press('Enter')
  await expect(page.locator('h1')).toHaveText('GlowCard')
  await page.goto('./#/skills')
  await page.getByRole('textbox', { name: 'Find a skill…' }).fill('answer questions from PDFs')
  await expect(entries.first().getByRole('heading')).toHaveText('RAG')
  await expect(entries.first().locator('p')).toContainText('PDF')
  await expect(nearby.getByRole('link', { name: /LangChain/i })).toBeVisible()
  await page.goto('./#/examples')
  await page
    .getByRole('textbox', { name: 'Find an example…' })
    .fill('circle showing upload percentage')
  await expect(entries.first().getByRole('heading')).toHaveText('Progress Ring')
  await page.getByRole('button', { name: 'Bookmark Progress Ring' }).click()
  await page.goto('./#/bookmarks')
  const saved = page.getByRole('textbox', { name: 'Search bookmarks…' })
  await saved.fill('upload percentage')
  await expect(entries).toHaveCount(1)
  await expect(entries.first().getByRole('heading')).toHaveText('Progress Ring')
  await saved.fill('chat with a PDF')
  await expect(entries).toHaveCount(0)
})

test('search stays readable on small phones in each theme with accessible controls', async ({
  page,
}) => {
  test.setTimeout(70000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 630 })
  await page.goto('./')
  const problems = []
  for (const mode of ['light', 'paper', 'dark']) {
    await page.getByRole('button', { name: 'Switch to ' + mode + ' mode' }).click()
    const input = await searchBox(page)
    for (const term of ['', 'how to avoid duplicate orders after a retry', 'unfindable123']) {
      await input.fill(term)
      const dialog = page.getByRole('dialog')
      const wide = await dialog
        .locator('.dialog-content,.scope-bar,.search-line,#matches,[role=option]')
        .evaluateAll((els) =>
          els.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.className),
        )
      if (wide.length) problems.push([mode, term, wide])
      const audit = await new AxeBuilder({ page })
        .include('.search-modal')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()
      for (const violation of audit.violations)
        problems.push([
          mode,
          term,
          violation.id,
          violation.nodes[0].failureSummary,
          violation.nodes[0].target,
        ])
    }
    await input.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
  }
  expect(problems).toEqual([])
})
