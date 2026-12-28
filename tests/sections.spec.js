import { expect, test } from '@playwright/test'

test('the reader loads one set of starters on demand and reuses it within a section', async ({
  page,
}) => {
  const sections = []
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname
    if (/\/assets\/field-[\w.-]+\.js$/.test(path)) sections.push(path.split('/').at(-1))
  })
  const pen = page.getByRole('button', { name: 'Copy prompt' })
  await page.goto('./')
  await expect(page.locator('h1')).toBeVisible()
  expect(sections).toEqual([])
  await page.goto('./#/skill/neon-database-branches')
  await expect(pen).toBeVisible()
  await expect(page.locator('.prompt')).toContainText('node neon-database-branches.mjs')
  expect(sections).toHaveLength(1)
  expect(sections[0]).toMatch(/^field-databases[.-]/)
  await page.goto('./#/skill/choosing-a-redis-data-type')
  await expect(page.locator('.prompt')).toContainText('node choosing-a-redis-data-type.mjs')
  expect(sections).toHaveLength(1)
  await page.goto('./#/skill/stripe-sandbox-testing')
  await expect(page.locator('.prompt')).toContainText('node stripe-sandbox-testing.mjs')
  expect(sections).toHaveLength(2)
  expect(sections[1]).toMatch(/^field-backend[.-]/)
})

test('a missing starter file leaves the lesson and example usable', async ({ page }) => {
  await page.route(/\/assets\/field-ai[.-].*\.js$/, (route) => route.abort('failed'))
  await page.goto('./#/skill/hybrid-search')
  await expect(page.locator('h1')).toHaveText('Hybrid search')
  await expect(page.getByRole('link', { name: 'Open the example file' })).toHaveAttribute(
    'href',
    /\/starters\/field-ai\.md$/,
  )
  await page.getByRole('slider', { name: 'Keyword weight' }).press('Home')
  await expect(page.locator('.practice-output dd').last()).toContainText('Payment help')
  await page.goto('./#/skill/stripe-sandbox-testing')
  await expect(page.getByRole('button', { name: 'Copy prompt' })).toBeVisible()
})
