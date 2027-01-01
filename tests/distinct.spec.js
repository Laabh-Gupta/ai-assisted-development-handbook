import { expect, test } from '@playwright/test'
import { readBook } from '../scripts/handbook.mjs'

const lessons = readBook().items
async function open(page, id) {
  const item = lessons.find((p) => p.id === id)
  await page.goto('./#/' + (item.code ? 'rule/' : 'skill/') + id)
  await expect(page.locator('h1')).toHaveText(item.title)
  const scope = page.locator('.preview-bed .lab[data-example="' + id + '"]')
  await expect(scope).toBeVisible()
  return scope
}
const act = (el, name) => el.getByRole('button', { name, exact: true }).click()

test('API routes and cursor pagination demonstrate separate, consistent behaviours', async ({
  page,
}) => {
  const api = await open(page, 'rest-apis')
  await api.getByRole('button', { name: /Repair an export/ }).click()
  await expect(api).toContainText('GET /tickets/T101')
  await act(api, 'Back to tickets')
  await act(api, 'Next')
  await expect(api).toContainText('Request a refund')
  await act(api, 'Send invalid cursor')
  await expect(api).toContainText('400 Bad Request')
  await act(api, 'First page')
  await expect(api).toContainText('200 OK')
  const feed = await open(page, 'perf-05')
  await act(feed, 'Insert new edit')
  for (let i = 0; i < 3; i++) await act(feed, 'Load next two')
  await expect(feed.getByRole('listitem')).toHaveCount(8)
  await expect(feed.getByRole('listitem').first()).toContainText('#87')
  await act(feed, 'Refresh feed')
  await expect(feed.getByRole('listitem').first()).toContainText('#88')
  await act(feed, 'Note')
  await expect(feed.getByRole('listitem').first()).toContainText('#86')
})

test('seat conflicts differ from losing a reply and retrying one operation', async ({ page }) => {
  const seat = await open(page, 'postgresql')
  await act(seat, 'Race for B12')
  await expect(seat.getByRole('status')).toContainText('Buyer A · reserved')
  await expect(seat.getByRole('status')).toContainText('Buyer B · conflict')
  await act(seat, 'Race for B12')
  await expect(seat.getByRole('status')).toContainText('Buyer A · conflict')
  await act(seat, 'Evening')
  await act(seat, 'Race for B12')
  await expect(seat.getByRole('status')).toContainText('Buyer A · reserved')
  const retry = await open(page, 'scale-06')
  await act(retry, 'Send booking')
  await expect(retry.getByRole('status')).toContainText('Reply lost')
  await act(retry, 'Send booking')
  await expect(retry.getByRole('status')).toContainText('Replayed booking')
  await act(retry, 'B13')
  await act(retry, 'Send booking')
  await expect(retry.getByRole('status')).toContainText('Conflict')
  await expect(retry.locator('.lab-metrics b')).toHaveText(['3', '1'])
})

test('reader can reproduce a stale search result and compare a debounce window', async ({
  page,
}) => {
  const race = await open(page, 'javascript')
  for (const safe of [true, false]) {
    if (!safe) await race.getByLabel('Ignore stale replies').uncheck()
    await act(race, 'Return #2 · mountain')
    await act(race, 'Return #1 · sea')
    await expect(race.locator('.sample-results')).toContainText(
      safe ? 'Mountain flowers' : 'Sea and sand',
    )
  }
  const delay = await open(page, 'perf-02')
  await act(delay, 'Try six quick edits')
  await expect(delay.locator('.lab-metrics b')).toHaveText(['6', '1'])
  await delay.getByRole('slider').press('Home')
  await act(delay, 'Try six quick edits')
  await expect(delay.locator('.lab-metrics b')).toHaveText(['6', '6'])
  await delay.getByRole('textbox').clear()
  await expect(delay.getByRole('status')).toContainText('Enter a term')
})

test('native form data omits disabled and unchecked controls while accepting empty notes', async ({
  page,
}) => {
  const el = await open(page, 'html')
  await act(el, 'Inspect form data')
  await expect(el.getByLabel('Postcode')).toBeFocused()
  await el.getByLabel('Postcode').fill('10115')
  await el.getByLabel('Postcode').press('Enter')
  const data = el.locator('.mini-ledger')
  await expect(data).toContainText('standard')
  await expect(data).toContainText('""')
  await expect(data).not.toContainText('gift')
  await expect(data).not.toContainText('fragile')
  await el.getByLabel('Include gift wrap').check()
  await act(el, 'Inspect form data')
  await expect(data).toContainText('gift')
})

test('late translation chunks are discarded and only a completion event finalises a request', async ({
  page,
}) => {
  const el = await open(page, 'streaming-ai')
  await act(el, 'Next chunk')
  await act(el, 'Next chunk')
  await expect(el.locator('.translation-pair')).toContainText('The mor')
  await act(el, 'Interrupt')
  await act(el, 'New request')
  await act(el, 'Send old reply')
  await expect(el.getByRole('status')).toContainText('1 late replies ignored')
  await expect(el).not.toContainText('Late text')
  for (let i = 0; i < 5; i++) await act(el, 'Next chunk')
  await expect(el.getByRole('status')).toContainText('Waiting for completion')
  await act(el, 'Send completion')
  await expect(el.getByRole('status')).toContainText('Complete')
})

test('docked guide, avatar settings and focused notes keep their own interaction', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const dock = await open(page, 'scroll-to-dock')
  await act(dock, 'Toggle guide tip')
  await act(dock, 'Jump to lesson')
  await expect(dock).toContainText('Docked')
  await expect(dock.getByRole('button', { name: 'Toggle guide tip' })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  await act(dock, 'Return to intro')
  await expect(dock).toContainText('Introduction')
  const guide = await open(page, 'floating-avatar')
  await act(guide, 'Start motion')
  await guide.getByRole('textbox').focus()
  await expect(guide.getByRole('status')).toContainText('Paused while editing')
  const settings = await open(page, 'magnetic-avatar-toggle')
  await act(settings, 'Reader preferences')
  await settings.getByRole('checkbox').press('Escape')
  await expect(settings.getByRole('button', { name: 'Reader preferences' })).toBeFocused()
  await expect(settings.getByRole('checkbox')).toHaveCount(0)
})

test('chair rotation, reduced-motion pump, a decorative scan and a coverage overlay', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const chair = await open(page, 'pointer-touch-and-keyboard-rotation')
  const slider = chair.getByRole('slider')
  await slider.press('Home')
  await slider.press('ArrowLeft')
  await expect(slider).toHaveAttribute('aria-valuenow', '345')
  await expect(slider.locator('polygon').first()).toBeVisible()
  const pump = await open(page, 'static-fallback-and-motion-preferences')
  await expect(pump.getByRole('button', { name: 'Still view' })).toBeDisabled()
  await act(pump, 'Outlet')
  await expect(pump.getByRole('status')).toContainText('pipe')
  await pump.getByRole('checkbox').check()
  await expect(pump).toContainText('Fallback illustration')
  const scan = await open(page, 'lime-scanning-animation')
  await scan.getByRole('slider').press('Home')
  await expect(scan.locator('.scan-band')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await act(scan, 'Run scan')
  await expect(scan.getByRole('status')).toContainText('Complete')
  await expect(scan.locator('.scan-band')).toHaveCount(0)
  const cover = await open(page, 'multi-photo-face-reconstruction')
  await act(cover, 'Around')
  await expect(cover).toContainText('7 input views')
  await cover.getByRole('checkbox').check()
  await expect(cover.getByRole('slider')).toBeDisabled()
  await expect(cover).toContainText('68°')
})
