import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { readBook } from '../scripts/handbook.mjs'
import { starters } from './starter-data.mjs'
import { ruleExample, buildPrompt } from '../src/prompts.js'

const book = readBook()
const rules = book.items.filter((page) => page.code)
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('release metadata matches the visible version, loaded assets and published catalogue', async ({
  page,
}) => {
  await page.goto('./')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://laabh-gupta.github.io/ai-assisted-development-handbook/',
  )
  await expect(page.locator('.publication')).toContainText('v' + version)
  const release = page.getByRole('link', { name: 'What’s new · v' + version })
  await expect(release).toHaveAttribute('href', /\/CHANGELOG\.md$/)
  const response = await page.request.get('./version.json')
  expect(response.ok()).toBeTruthy()
  const meta = await response.json()
  expect(meta).toMatchObject({
    version,
    skills: book.items.length - rules.length,
    rules: rules.length,
    chapters: book.chapters.length,
  })
  const paths = await page
    .locator('script[src]')
    .evaluateAll((nodes) => nodes.map((node) => node.src))
  expect(paths).toContain(new URL(meta.entry, page.url()).href)
})

test('a forwarded bookmark opens the interactive skill under the Pages path', async ({ page }) => {
  const bookmark = './?from=bookmark#/skill/hybrid-search'
  await page.goto(bookmark)
  await expect(page.locator('h1')).toHaveText('Hybrid search')
  await expect(page).toHaveURL(bookmark)
  await page.getByRole('slider', { name: 'Keyword weight' }).press('Home')
  await expect(page.locator('.practice-output dd').last()).toContainText('Payment help')
})

test('SHIP-05 detects a different script even when both versions match', async ({ page }) => {
  await page.goto('./#/rule/ship-05')
  const example = page.locator('.workshop')
  const rows = example.locator('tbody tr')
  const metadata = rows.filter({ hasText: 'version.json' }).locator('td')
  const reader = rows.filter({ hasText: 'Reader' }).locator('td')
  await expect(reader.nth(1)).toHaveText(await metadata.nth(1).innerText())
  await expect(reader.nth(2)).not.toHaveText(await metadata.nth(2).innerText())
  await expect(example.locator('.ex-title')).toHaveText('Build mismatch')
  await example.getByRole('button', { name: 'Try a variation' }).click()
  await expect(reader.nth(2)).toHaveText(await metadata.nth(2).innerText())
  await expect(example.locator('.ex-title')).toHaveText('Release verified')
})

test('both clipboard prompts include only the chosen rule, its example and the optional project details', async ({
  page,
}) => {
  test.setTimeout(180000)
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (value) => {
          window.exampleCopy = value
        },
      },
    }),
  )
  await page.setViewportSize({ width: 375, height: 780 })
  for (const [i, rule] of rules.entries()) {
    const ctx = i % 5 === 0 ? 'For my local preview only ' + rule.code : ''
    await page.goto('./#/rule/' + rule.id)
    await expect(page.locator('h1')).toHaveText(rule.title)
    await expect(page.locator('.rule-recovery')).toHaveText(rule.recovery.replaceAll('`', ''))
    const lessons = page.getByRole('region', { name: 'Related skills' }).getByRole('link')
    await expect(lessons).toHaveCount(rule.practice.length)
    for (const [index, id] of rule.practice.entries()) {
      await expect(lessons.nth(index)).toHaveAttribute('href', '#/skill/' + id)
    }
    if (rule.expected) await expect(page.locator('.rule-result')).toContainText(rule.expected)
    const panel = page.locator('.prompt')
    await expect(panel.locator('.rule-prompt p')).toHaveText(rule.prompt)
    if (ctx) {
      await panel.locator('.add-context summary').click()
      await panel.locator('textarea').fill(ctx)
    }
    const sample = starters.get(rule.id)
    const expected = ruleExample(rule, sample, ctx)
    await panel.getByRole('button', { name: 'Copy example prompt', exact: true }).click()
    expect(await page.evaluate(() => window.exampleCopy), rule.id).toBe(expected)
    await panel.locator('.rule-prompt summary').click()
    expect(await panel.getByLabel('Example implementation prompt').textContent()).toBe(expected)
    await panel.getByRole('button', { name: 'Copy prompt', exact: true }).click()
    expect(await page.evaluate(() => window.exampleCopy), rule.id).toBe(
      buildPrompt(rule, sample, ctx),
    )
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      rule.id,
    ).toBe(true)
  }
})

test('follow a rule to a practical exercise and back on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('./#/rule/data-03')
  await page
    .getByRole('region', { name: 'Related skills' })
    .getByRole('link', { name: /Resolving conflicting edits/ })
    .click()
  await expect(page.locator('h1')).toHaveText('Resolving conflicting edits')
  await page.locator('details.related summary').click()
  await page
    .locator('details.related')
    .getByRole('link', { name: /DATA-03/ })
    .click()
  await expect(page.locator('h1')).toHaveText('Reject overwrites based on stale edits')
  await expect(page.getByRole('button', { name: 'Copy example prompt', exact: true })).toBeVisible()
})

test('a handbook original offers its own reusable file on the hosted subpath', async ({ page }) => {
  const original = book.items.find((item) => item.id === 'focal-points-in-image-crops')
  await page.goto('./#/new')
  await page.getByRole('combobox', { name: 'Source' }).selectOption('handbook')
  await expect(page.locator('.entry')).toHaveCount(book.items.filter((i) => i.workshop).length)
  await page.getByRole('textbox', { name: 'Find a skill…' }).fill(original.title)
  await page
    .getByRole('link', { name: new RegExp(original.title) })
    .first()
    .click()
  await expect(page.locator('h1')).toHaveText(original.title)
  const link = page.getByRole('link', { name: 'Download SKILL.md' })
  await expect(link).toHaveAttribute('href', './skills/' + original.id + '/SKILL.md')
  const pending = page.waitForEvent('download')
  await link.click()
  const download = await pending
  expect(download.suggestedFilename()).toBe('SKILL.md')
  const text = readFileSync(await download.path(), 'utf8')
  expect(text).toContain('name: ' + original.id + '\n')
  expect(text).toContain(original.verify)
  expect(text).toContain(original.example)
})
