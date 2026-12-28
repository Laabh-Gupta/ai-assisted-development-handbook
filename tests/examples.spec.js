import { test, expect } from '@playwright/test'

async function open(page, id) {
  await page.goto('./#/' + id)
  await page.getByRole('button', { name: /Expand preview for/ }).click()
  const demo = page.getByRole('dialog')
  await expect(demo.locator('.lab')).toBeVisible()
  return demo
}

test('the selector handles a long name, a missing result and a switch of controls', async ({
  page,
}) => {
  const demo = await open(page, 'skill/21st-design-skill')
  await demo.getByLabel('Filter countries').fill('Northern Ireland')
  await demo.getByRole('button', { name: /United Kingdom/ }).click()
  await demo.getByLabel('Filter countries').fill('nowhere')
  await demo.getByText('No matches. Clear search').click()
  await demo.getByText('Native select').click()
  await expect(demo.getByLabel('Delivery country')).toHaveValue(/Northern Ireland/)
})
test('tabs have one active tab and support keyboard navigation', async ({ page }) => {
  const demo = await open(page, 'skill/animated-tabs')
  const first = demo.getByRole('tab', { name: 'Overview' })
  await first.focus()
  await first.press('ArrowRight')
  await expect(demo.getByRole('tab', { name: 'Files' })).toBeFocused()
  await expect(demo.getByRole('tabpanel')).toContainText('tokens.css')
  await page.keyboard.press('End')
  await expect(demo.getByRole('tabpanel')).toContainText('Today')
  await page.keyboard.press('ArrowRight')
  await expect(first).toHaveAttribute('aria-selected', 'true')
})
test('Escape closes the inner navigation before dismissing the example', async ({ page }) => {
  const demo = await open(page, 'skill/pillbase')
  const trigger = demo.locator('.pill-nav button[aria-controls]')
  await trigger.click()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await demo.getByRole('button', { name: 'Troubleshooting' }).click()
  await expect(demo.getByRole('heading', { name: 'Troubleshooting' })).toBeFocused()
})
test('sending fails safely and remembers the draft until a successful retry', async ({ page }) => {
  const demo = await open(page, 'skill/ai-input')
  await demo.getByLabel('Simulate send failure').check()
  const draft = demo.getByRole('textbox')
  await draft.fill('Line one\nLine two')
  await demo.getByRole('button', { name: 'Send' }).click()
  await expect(draft).toHaveValue('Line one\nLine two')
  await expect(demo.getByRole('status')).toContainText('Send failed')
  await demo.getByRole('checkbox').uncheck()
  await demo.getByRole('button', { name: 'Send' }).click()
  await expect(draft).toHaveValue('')
})
test('rotation survives mode changes and remains keyboard accessible', async ({ page }) => {
  const demo = await open(page, 'skill/display-modes')
  const model = demo.getByRole('slider')
  await model.press('ArrowRight')
  await expect(model).toHaveAttribute('aria-valuenow', '30')
  await demo.getByRole('button', { name: 'Points' }).click()
  await expect(model.locator('circle')).toHaveCount(336)
  await expect(model).toHaveAttribute('aria-valuenow', '30')
  await demo.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(model).toHaveAttribute('aria-valuenow', '0')
})
test('cache reads, invalidation and outage use the model shown on the page', async ({ page }) => {
  const demo = await open(page, 'rule/perf-01')
  const read = demo.getByRole('button', { name: 'Read product' })
  await read.click()
  await expect(demo.getByRole('status')).toHaveText('Cache miss · served v1')
  await read.click()
  await expect(demo.getByRole('status')).toHaveText('Cache hit · served v1')
  await demo.getByText('Edit product').click()
  await read.click()
  await expect(demo.getByRole('status')).toHaveText('Cache miss · served v2')
  await demo.getByLabel('Cache outage').check()
  await read.click()
  await expect(demo.getByRole('status')).toHaveText('Database fallback · served v2')
})
test('rate limit budgets are separate and reset on the next minute', async ({ page }) => {
  const demo = await open(page, 'rule/sec-05')
  const request = demo.getByRole('button', { name: 'Request export' })
  for (let n = 0; n < 4; n++) await request.click()
  await expect(demo.getByRole('status')).toContainText('429')
  await demo.getByText('Team B').click()
  await expect(demo.getByText('3 exports left')).toBeVisible()
  await demo.getByText('Team A').click()
  await expect(demo.getByText('0 exports left')).toBeVisible()
  await demo.getByText('+1 min').click()
  await expect(demo.getByText('3 exports left')).toBeVisible()
})
test('chapter search and selected section survive opening a skill and going back', async ({
  page,
}) => {
  await page.goto('./#/chapter/frontend')
  await page.getByRole('button', { name: /Motion guidance and effects/ }).click()
  await page.getByRole('textbox', { name: /Find a skill/ }).fill('Magnetic')
  await page.getByRole('heading', { name: 'MagneticCursor' }).click()
  await expect(page.locator('h1')).toHaveText('MagneticCursor')
  await page.goBack()
  await expect(page.getByRole('textbox', { name: /Find a skill/ })).toHaveValue('Magnetic')
  await expect(page.getByRole('button', { name: /Motion guidance and effects/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.locator('.entry')).toHaveCount(1)
})
test('the glow effect is decorative and changing templates works by keyboard', async ({ page }) => {
  const demo = await open(page, 'skill/glowcard')
  await demo.getByRole('button', { name: 'Code' }).press('Enter')
  await expect(demo.getByRole('status')).toContainText('Code')
})
test('people can find a rule via its performance filter and continue into a worked example', async ({
  page,
}) => {
  await page.goto('./#/chapter/production')
  await page.getByRole('button', { name: /Performance and Efficiency/ }).click()
  await page.getByLabel('Filter entries').selectOption('Option')
  await expect(page.locator('.entry')).toHaveCount(5)
  await page.getByRole('heading', { name: /Cache repeated reads/ }).click()
  await page.getByRole('link', { name: /Walkthrough.*Redis/ }).click()
  await expect(page.locator('h1')).toHaveText('Cache Repeated Reads with Redis')
  await expect(page.locator('.recipe-figure')).toHaveJSProperty('complete', true)
})
