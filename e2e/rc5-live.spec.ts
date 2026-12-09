import { authorizeDevice } from './support/club'
import { expect, test, type Page } from '@playwright/test'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off', hasTouch: true, viewport: { width: 1180, height: 820 } })

const key = 'vp.test.appearance.v1'
const photo = (page: Page) => page.locator('.vp-app > .vp-backdrop')
const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' })

async function startMatch(page: Page, opponent: string) {
  await authorizeDevice(page, '10000000-0000-4000-8000-000000000001', 'A'.repeat(43))
  await expect(page.getByRole('heading', { name: 'Testverein A' })).toBeVisible()
  await button(page, 'Einstellungen').click()
  const data = button(page, /^Testdaten/)
  await expect(data).toBeVisible()
  if (await data.isEnabled()) {
    await data.click()
    await expect(page.getByText('Testmannschaft, fünf Beispielspiele')).toBeVisible({ timeout: 60_000 })
  }
  await button(page, 'Fertig').click()
  await page.goto('/#app/matches/setup')
  await page.getByRole('combobox', { name: /^Mannschaft/ }).selectOption({ label: 'Testmannschaft Mixed' })
  await page.getByLabel('Gegner').fill(opponent)
  await button(page, 'Weiter').click()
  await button(page, 'Weiter').click()
  await page.getByRole('group', { name: 'Erster Aufschlag' }).getByRole('button', { name: opponent }).click()
  await button(page, 'Spiel starten').click()
  await expect(page.getByRole('group', { name: 'Bewertung' })).toBeVisible()
}

/** Zeit von der Berührung bis zum nächsten gezeichneten Bild nach der Punktänderung (Median aus fünf Punkten). */
async function reaction(page: Page) {
  const us = page.getByTestId('score-us')
  const times: number[] = []
  for (let index = 0; index < 5; index++) {
    const before = await us.textContent()
    await page.evaluate(() => {
      ;(window as unknown as { __reaction: Promise<number> }).__reaction = new Promise<number>(resolve => {
        document.addEventListener('pointerdown', () => {
          const start = performance.now()
          const score = () => document.querySelector('[data-testid=score-us]')?.textContent
          const before = score()
          new MutationObserver((_, observer) => {
            if (score() === before) return
            observer.disconnect(); requestAnimationFrame(() => resolve(performance.now() - start))
          }).observe(document.body, { childList: true, characterData: true, subtree: true })
        }, { capture: true, once: true })
      })
    })
    await button(page, 'Punkt für uns').tap()
    const ms = await page.evaluate(() => (window as unknown as { __reaction: Promise<number> }).__reaction)
    await expect(us).not.toHaveText(before ?? '')
    times.push(ms)
    await page.waitForTimeout(250)
  }
  return times.toSorted((a, b) => a - b)[2]
}

test('live match: neutral by default, readable and fast with a chosen background', async ({ page }) => {
  test.setTimeout(150_000)
  page.on('dialog', dialog => void dialog.accept())
  await startMatch(page, 'Hintergrund Gegner')
  // Standard: neutral, obwohl der globale Standard ein Bild zeigt.
  await expect(photo(page)).toHaveCount(0)
  const colors = () => page.evaluate(() => ['serve-error', 'serve-bad', 'serve-good', 'serve-very'].map(id => {
    const element = document.querySelector<HTMLElement>(`[data-testid=rate-${id}]`)
    return element ? getComputedStyle(element).backgroundColor + '|' + getComputedStyle(element).color : null
  }))
  const neutralColors = await colors()
  const neutral = await reaction(page)

  // Bild für das Live-Spiel ausdrücklich wählen (Einstellungen liegen außerhalb der Erfassungsansicht).
  await page.evaluate(k => {
    const value = JSON.parse(localStorage.getItem(k) ?? '{}')
    value.areas = { ...value.areas, live: { mode: 'image', scene: 'arena', blur: 2, dim: 20, x: 76, y: 50, zoom: 100 } }
    localStorage.setItem(k, JSON.stringify(value))
  }, key)
  await page.reload()
  await expect(page.getByRole('group', { name: 'Bewertung' })).toBeVisible()
  await expect(photo(page)).toHaveAttribute('data-scene', 'arena')

  // iPad quer: kein Scrollen, alle 20 Tasten vollständig sichtbar, Spielstand und Feld erkennbar.
  expect(await page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight])).toEqual([0, 0])
  await expect(page.locator('.vp-rate')).toHaveCount(20)
  for (const item of await page.locator('.vp-rate').all()) await expect(item).toBeInViewport({ ratio: 1 })
  await expect(page.getByTestId('score-us')).toBeVisible()
  await expect(page.locator('.vp-live-court .vp-slot')).toHaveCount(6)
  // Spielstand ohne Filter oder Verformung; Bewertungsfarben unverändert.
  const board = await page.locator('.vp-scoreboard').evaluate(element => [element, ...element.querySelectorAll('*')].every(node => {
    const style = getComputedStyle(node)
    return style.filter === 'none' && style.transform === 'none' && (style.backdropFilter || 'none') === 'none'
  }))
  expect(board).toBe(true)
  expect(await colors()).toEqual(neutralColors)
  // Flächen bleiben deckend genug: kein Flächenfilter, keine Animation hinter der Erfassung.
  expect(await page.evaluate(() => [...document.querySelectorAll('.vp-pane')].every(pane => (getComputedStyle(pane).backdropFilter || 'none') === 'none'))).toBe(true)
  expect(await page.evaluate(() => document.getAnimations().filter(animation => animation.effect && (animation.effect as KeyframeEffect).target?.closest('.vp-backdrop')).length)).toBe(0)

  const withImage = await reaction(page)
  console.log(`live reaction median: neutral ${Math.round(neutral)} ms, mit Bild ${Math.round(withImage)} ms`)
  expect(withImage).toBeLessThan(250)
  expect(withImage).toBeLessThan(neutral + 100)

  // Berührung funktioniert, Daten bleiben unverändert erfassbar.
  const us = page.getByTestId('score-us')
  const score = Number(await us.textContent())
  await button(page, 'Punkt für uns').tap()
  await expect(us).toHaveText(String(score + 1))
  await page.getByTestId('rate-serve-good').tap()
})
