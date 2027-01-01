import { test, expect } from '@playwright/test'
import { directory } from '../src/demos/workshops/directory.js'
import { inputs } from '../src/demos/workshops/inputs.js'
import { readBook } from '../scripts/handbook.mjs'

const { items, chapters } = readBook()
const lessons = items.filter((item) => directory[item.id])

function readSurface(el) {
  const surface = el.querySelector('.work-surface')
  const fields = Array.from(surface.querySelectorAll('input,select,textarea'), (field) => [
    field.value,
    field.checked,
    field.indeterminate,
  ])
  const wide = Array.from(el.querySelectorAll('.work-surface,.w-scene,.w-paper,.work-controls'))
    .filter((node) => node.scrollWidth > node.clientWidth + 3)
    .map((node) => node.className + ' ' + node.scrollWidth + '/' + node.clientWidth)
  // DOM attribute order and the order of React style updates need not be stable.
  const shape = Array.from(surface.querySelectorAll('*'), (node) => [
    node.localName,
    Array.from(node.attributes, ({ name, value }) => (name === 'style' ? null : [name, value]))
      .filter(Boolean)
      .sort(),
    Array.from(node.style || [], (key) => [key, node.style.getPropertyValue(key)]).sort(),
  ])
  return {
    view: JSON.stringify([surface.textContent, shape, fields]),
    wide,
    pageWidth: document.documentElement.scrollWidth - window.innerWidth,
  }
}

for (const chapter of chapters) {
  const group = lessons.filter((item) => item.chapter === chapter.id)
  if (!group.length) continue
  test(
    chapter.id + ' workshops have visible, reversible variations on a phone',
    async ({ page }) => {
      test.setTimeout(Math.max(120000, group.length * 3000))
      await page.setViewportSize({ width: 360, height: 800 })
      const errors = []
      let id
      page.on('pageerror', (error) => errors.push(id + ': ' + error.message))
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(id + ': ' + msg.text().slice(0, 200))
      })
      for (const item of group) {
        id = item.id
        await page.goto('./#/' + (item.code ? 'rule/' : 'skill/') + id)
        await expect(page.locator('h1')).toHaveText(item.title)
        const exercise = page.locator('.workshop').filter({ hasText: inputs[id].caption })
        await expect(exercise).toBeVisible({ timeout: 7000 })
        const control = exercise.locator('.work-footer button')
        const before = await exercise.evaluate(readSurface)
        await control.evaluate((node) => node.click())
        await expect(control).toHaveAttribute('aria-pressed', 'true')
        await expect(exercise.locator('.work-change')).toBeVisible()
        if (item.expected)
          await expect(exercise.locator('.ex-title')).toHaveText(inputs[id].variationResult)
        const after = await exercise.evaluate(readSurface)
        if (before.view === after.view) errors.push(id + ' · no visible change')
        if (before.wide.length || after.wide.length || before.pageWidth > 2 || after.pageWidth > 2)
          errors.push(
            id +
              ' · overflow ' +
              JSON.stringify([before.wide, after.wide, before.pageWidth, after.pageWidth]),
          )
        await control.evaluate((node) => node.click())
        await expect(control).toHaveAttribute('aria-pressed', 'false')
        await expect(exercise.locator('.work-change')).toHaveCount(0)
        if (item.expected) await expect(exercise.locator('.ex-title')).toHaveText(item.expected)
        const restored = await exercise.evaluate(readSurface)
        if (restored.view !== before.view) errors.push(id + ' · variation did not reset')
      }
      expect(errors).toEqual([])
    },
  )
}

test('keyboard examples move focus, restore it and protect typed text', async ({ page }) => {
  const open = async (id) => {
    await page.goto('./#/skill/' + id)
    const scene = page.locator('.w-scene')
    await expect(page.locator('h1')).toHaveText(lessons.find((item) => item.id === id).title)
    await expect(scene).toBeVisible()
    return scene
  }
  let scene = await open('skip-repeated-navigation')
  await scene.getByRole('button', { name: /Skip categories/ }).click()
  await page.keyboard.press('Tab')
  await expect(scene.getByRole('button', { name: /Field notes/ })).toBeFocused()
  scene = await open('roving-focus-in-a-toolbar')
  await scene.getByRole('button', { name: 'Normal' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(scene.getByRole('button', { name: 'Italic' })).toBeFocused()
  await page.keyboard.press('Space')
  await expect(scene.locator('p')).toHaveCSS('font-style', 'italic')
  scene = await open('returning-focus-after-a-dialog')
  const trigger = scene.getByRole('button', { name: 'Preview South' })
  await trigger.click()
  await expect(scene.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  scene = await open('scoped-keyboard-shortcuts')
  const take = scene.getByRole('button')
  await take.press('f')
  await expect(take).toHaveAttribute('aria-pressed', 'true')
  await scene.getByRole('textbox').press('f')
  await expect(take).toHaveAttribute('aria-pressed', 'true')
  scene = await open('focus-after-removing-an-item')
  await scene.getByRole('button', { name: 'Remove Waves' }).press('Space')
  await expect(scene.getByRole('button', { name: 'Remove Orchard' })).toBeFocused()
})

test('a change of crop retains the subject and the real inbox count is announced', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 })
  const demo = page.locator('.workshop')
  await page.goto('./#/skill/focal-points-in-image-crops')
  const image = demo.locator('.w-scene img').last()
  await expect(image).toHaveCSS('object-fit', 'cover')
  await expect(image).toHaveCSS('object-position', '50% 50%')
  await expect.poll(() => image.evaluate((el) => el.naturalWidth)).toBe(480)
  await demo.getByRole('button', { name: 'Try a variation' }).click()
  await expect(image).toHaveCSS('object-position', '100% 50%')
  await expect(demo.getByRole('status')).toContainText('fit inside')
  await page.goto('./#/skill/notification-count-badges')
  await expect(page.locator('h1')).toHaveText('Notification count badges')
  const badge = demo.locator('.w-scene button')
  await expect(badge).toHaveAccessibleName('Inbox 105 unread messages')
  await expect(badge).toContainText('99+')
  await badge.click()
  await expect(demo.locator('.w-inset')).toContainText('105 unread')
  await demo.getByRole('slider').press('Home')
  await expect(badge).toHaveAccessibleName('Inbox 0 unread messages')
  await expect(badge).not.toContainText('99+')
})

test('jump controls reveal sticky labels, and Enter submits a valid weight in place', async ({
  page,
}) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    for (const [id, jump, axis, target] of [
      ['row-headers-that-stay-in-view', 'See 10 am', 'x', 'tbody th'],
      ['pinned-context-during-long-edits', 'Last note', 'y', '.w-inset'],
    ]) {
      await page.goto('./#/skill/' + id)
      const demo = page.locator('.lab[data-example="' + id + '"]')
      const scroller = demo.locator('.w-scroll')
      await demo.getByRole('button', { name: jump }).click()
      const label = scroller.locator(target).first()
      const distance = async () =>
        (await label.boundingBox())[axis] - (await scroller.boundingBox())[axis]
      await expect.poll(distance).toBeGreaterThanOrEqual(-1)
      if (axis === 'x') {
        const last = await scroller.locator('tbody td').last().boundingBox()
        const pinned = await label.boundingBox()
        expect(last.x).toBeGreaterThanOrEqual(pinned.x + pinned.width - 1)
      }
      await demo.getByRole('checkbox').uncheck()
      await expect.poll(distance).toBeLessThan(-18)
    }
  }
  await page.goto('./#/skill/preventing-native-form-navigation')
  const field = page.locator('.w-scene').getByRole('textbox')
  const before = page.url()
  await field.fill('0')
  await field.press('Enter')
  await expect(page.locator('.w-scene output')).toContainText('from 1 to 9')
  await field.fill('7')
  await field.press('Enter')
  await expect(page.locator('.w-scene output')).toContainText('7000 grams')
  expect(page.url()).toBe(before)
})
