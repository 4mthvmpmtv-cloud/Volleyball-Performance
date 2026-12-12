import { authorizeDevice } from './support/club'
import { expect, test, type Page } from '@playwright/test'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off', hasTouch: true, viewport: { width: 1180, height: 820 } })

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' })

/** Abschnittsmarken auch im Aufbau: Eine Zeitüberschreitung nennt sonst keine Stelle (bekannter vereinzelter WebKit-Fall). */
const stage = (() => { const began = Date.now(); return (name: string) => console.log(`live-area setup ${Math.round((Date.now() - began) / 1000)} s: ${name}`) })()

async function startMatch(page: Page, opponent: string) {
  stage('Freigabe')
  await authorizeDevice(page, '10000000-0000-4000-8000-000000000001', 'A'.repeat(43))
  await expect(page.getByRole('heading', { name: 'Testverein A' })).toBeVisible()
  stage('Testdaten')
  await button(page, 'Einstellungen').click()
  const data = button(page, /^Testdaten/)
  await expect(data).toBeVisible()
  if (await data.isEnabled()) {
    await data.click()
    await expect(page.getByText('Testmannschaft, fünf Beispielspiele')).toBeVisible({ timeout: 60_000 })
  }
  await button(page, 'Fertig').click()
  stage('Einrichtung')
  await page.goto('/#app/matches/setup')
  const team = page.getByRole('combobox', { name: /^Mannschaft/ })
  // Ohne diese Prüfung wartet selectOption bei fehlender Mannschaft bis zur Testzeitgrenze und nennt nichts.
  try { await expect(team.locator('option', { hasText: 'Testmannschaft Mixed' })).toHaveCount(1, { timeout: 45_000 }) }
  catch (error) {
    const options = await team.innerText({ timeout: 2000 }).catch(() => '(Auswahl fehlt)')
    throw new Error('Mannschaften im Spielaufbau: ' + options.replace(/\s+/g, ' '), { cause: error })
  }
  stage('Mannschaft wählen')
  await team.selectOption({ label: 'Testmannschaft Mixed' })
  await page.getByLabel('Gegner').fill(opponent)
  stage('Gegner eingetragen')
  await button(page, 'Weiter').click()
  stage('Weiter 1')
  await button(page, 'Weiter').click()
  stage('Weiter 2')
  await page.getByRole('group', { name: 'Erster Aufschlag' }).getByRole('button', { name: opponent }).click()
  stage('Spiel starten')
  await button(page, 'Spiel starten').click()
  await expect(page.getByRole('group', { name: 'Bewertung' })).toBeVisible()
  stage('Erfassung sichtbar')
}

/** Positionsnummern zeilenweise von oben links, dazu der Name je Position. */
const court = (page: Page) => page.locator('.vp-live-court').evaluate(element => {
  const slots = [...element.querySelectorAll<HTMLElement>('.vp-slot')].map(slot => {
    const box = slot.getBoundingClientRect()
    return { position: Number(slot.dataset.position), name: slot.querySelector('button > span')!.textContent!, x: Math.round(box.x), y: Math.round(box.y) }
  })
  return {
    grid: slots.toSorted((a, b) => a.y - b.y || a.x - b.x).map(slot => slot.position),
    names: Object.fromEntries(slots.map(slot => [slot.position, slot.name])) as Record<number, string>,
  }
})

async function hold(page: Page, name: string) {
  await button(page, name).hover()
  await page.mouse.down()
  // Deutlich länger als die Auslöseschwelle: es darf trotzdem nur ein Punkt abgezogen werden.
  await page.waitForTimeout(1600)
  await page.mouse.up()
}

async function rate(page: Page, discipline: string, grade: string) {
  await page.getByTestId(`rate-${discipline}-${grade}`).tap()
  await page.waitForTimeout(360)
}

test('live area: score, long press, rotation, ratings, performance and offline entry', async ({ page, context }) => {
  test.setTimeout(150_000)
  // Abschnittsmarken: eine Zeitüberschreitung nennt sonst keine Stelle.
  const began = Date.now()
  const mark = (name: string) => console.log(`live-area ${Math.round((Date.now() - began) / 1000)} s: ${name}`)
  page.on('dialog', dialog => void dialog.accept())
  await startMatch(page, 'Live Gegner')
  const us = page.getByTestId('score-us')
  const them = page.getByTestId('score-them')
  const rotation = page.getByTestId('rotation')

  mark('iPad quer')
  // iPad quer: alles ohne Scrollen, 20 Tasten sichtbar, korrekte Positionen mit Netz rechts.
  expect(await page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight])).toEqual([0, 0])
  await expect(page.locator('.vp-rate')).toHaveCount(20)
  for (const key of await page.locator('.vp-rate').all()) await expect(key).toBeInViewport({ ratio: 1 })
  const start = await court(page)
  expect(start.grid).toEqual([5, 4, 6, 3, 1, 2])
  for (const discipline of ['serve', 'block', 'reception', 'set', 'attack']) await expect(page.getByTestId('ring-' + discipline)).toContainText('–')

  mark('Long Press bei 0 Punkten bleibt ohne Wir')
  // Long Press bei 0 Punkten bleibt ohne Wirkung.
  await hold(page, 'Punkt für uns')
  await expect(us).toHaveText('0')

  mark('Eigener Punkt bei gegnerischem Aufschlag')
  // Eigener Punkt bei gegnerischem Aufschlag rotiert P2 -> P1.
  await button(page, 'Punkt für uns').tap()
  await expect(us).toHaveText('1')
  await expect(rotation).toHaveText('2')
  await page.waitForTimeout(600)
  const turned = await court(page)
  for (const [from, to] of [[2, 1], [1, 6], [6, 5], [5, 4], [4, 3], [3, 2]]) expect(turned.names[to]).toBe(start.names[from])

  await button(page, 'Punkt für uns').tap()
  await button(page, 'Punkt für Gegner').tap()
  await expect(us).toHaveText('2')
  await expect(them).toHaveText('1')
  await hold(page, 'Punkt für uns')
  await expect(us).toHaveText('1')
  await expect(them).toHaveText('1')
  await hold(page, 'Punkt für Gegner')
  await expect(them).toHaveText('0')
  await expect(rotation).toHaveText('2')

  mark('Alle sechs Karten gleiten gleichzeitig')
  // Alle sechs Karten gleiten gleichzeitig; Rückgängig stellt die Aufstellung wieder her.
  await page.waitForTimeout(600)
  const before = await court(page)
  const travel = await page.evaluate(async () => {
    const read = () => [...document.querySelectorAll('.vp-live-court .vp-slot')].map(slot => {
      const box = slot.getBoundingClientRect()
      return { slot, x: box.x, y: box.y }
    })
    const from = read()
    ;[...document.querySelectorAll<HTMLButtonElement>('.vp-live-bar button')].find(entry => entry.textContent!.startsWith('Rotation'))!.click()
    await new Promise(resolve => setTimeout(resolve, 180))
    const middle = read()
    await new Promise(resolve => setTimeout(resolve, 500))
    const to = read()
    const distance = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y)
    return from.map(start => {
      const half = middle.find(entry => entry.slot === start.slot)!
      const end = to.find(entry => entry.slot === start.slot)!
      return { total: distance(start, end), done: distance(start, half) }
    })
  })
  expect(travel).toHaveLength(6)
  for (const card of travel) {
    expect(card.total).toBeGreaterThan(20)
    expect(card.done).toBeGreaterThan(0)
    expect(card.done).toBeLessThan(card.total)
  }
  await button(page, 'Rückgängig').click()
  await page.waitForTimeout(600)
  expect(await court(page)).toEqual(before)

  mark('Seitenwechsel')
  // Seitenwechsel: Netz links, dieselben Spieler auf denselben Positionen.
  await button(page, 'Seitenwechsel').click()
  const mirrored = await court(page)
  expect(mirrored.grid).toEqual([2, 1, 3, 6, 4, 5])
  expect(mirrored.names).toEqual(before.names)
  await button(page, 'Seitenwechsel').click()

  mark('Bewertungen')
  // Bewertungen: Spielerkarte unten wählt aus, Ringe und Prozente reagieren sofort.
  const cards = page.locator('.vp-player-cards button')
  await expect(cards).toHaveCount(6)
  const card = cards.first()
  await expect(card).toContainText('–')
  await card.tap()
  await expect(card).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.vp-live-court .vp-player.is-selected')).toHaveCount(1)
  const ring = (discipline: string) => page.getByTestId('ring-' + discipline)
  const expectRing = async (discipline: string, percent: number, tone: string) => {
    await expect(ring(discipline)).toContainText(percent + ' %')
    await expect(ring(discipline)).toHaveClass(new RegExp(`vp-tone-${tone}\\b`))
  }
  await rate(page, 'reception', 'bad')
  await expectRing('reception', 25, 'error')
  await rate(page, 'reception', 'good')
  await expectRing('reception', 50, 'good')
  await rate(page, 'set', 'bad')
  await rate(page, 'set', 'bad')
  await rate(page, 'set', 'good')
  await expectRing('set', 42, 'bad')
  await rate(page, 'serve', 'good')
  await expectRing('serve', 75, 'good')
  await rate(page, 'block', 'very')
  await expectRing('block', 100, 'very')
  await expect(card).toContainText('%')

  mark('Doppeltipp')
  // Doppeltipp: eine einzige Aktion, Rückgängig entfernt sie vollständig.
  const attack = page.getByTestId('rate-attack-very')
  mark('Beide Tipps im Browser auslösen')
  // Beide Tipps im Browser auslösen: auf langsamen Prüfrechnern liegen zwei Fernsteuer-Tipps sonst über 300 ms auseinander.
  await attack.evaluate(element => new Promise<void>(done => {
    (element as HTMLButtonElement).click()
    setTimeout(() => { (element as HTMLButtonElement).click(); done() }, 80)
  }))
  await expect(page.locator('.vp-live-status [role=status]')).toContainText('Direkter Angriffspunkt')
  await expectRing('attack', 100, 'very')
  await button(page, 'Rückgängig').click()
  await expect(ring('attack')).toContainText('–')

  mark('Statistik-Ansicht im selben Feld')
  // Statistik-Ansicht im selben Feld
  await button(page, 'Statistik').click()
  await expect(page.locator('.vp-live-stats tbody tr')).toHaveCount(1)
  await button(page, 'Aktion bewerten').click()

  mark('Auszeiten')
  // Auszeiten, auch für den Gegner
  await button(page, 'Auszeit 0/2').click()
  await button(page, 'Spiel fortsetzen').click()
  await expect(button(page, 'Auszeit 1/2')).toBeVisible()
  await button(page, 'Mehr').click()
  await button(page, 'Gegner-Auszeit erfassen (0)').click()
  await button(page, 'Mehr').click()
  await expect(button(page, 'Gegner-Auszeit erfassen (1)')).toBeVisible()
  await page.keyboard.press('Escape')

  mark('Offline weiter erfassen')
  // Offline weiter erfassen, danach überträgt die App selbst.
  await expect(button(page, /In der Cloud gespeichert/)).toBeVisible({ timeout: 30_000 })
  await context.setOffline(true)
  const score = Number(await us.textContent())
  await button(page, 'Punkt für uns').tap()
  await rate(page, 'serve', 'very')
  await expect(us).toHaveText(String(score + 1))
  await expect(button(page, /Offline · lokal gespeichert/)).toBeVisible()
  await context.setOffline(false)
  await expect(button(page, /In der Cloud gespeichert/)).toBeVisible({ timeout: 30_000 })
  await page.reload()
  await expect(us).toHaveText(String(score + 1))
  await expect(page.getByTestId('ring-serve')).toContainText('88 %')

  mark('iPhone')
  // iPhone: gleiche Funktionen, kein seitliches Scrollen, Rückgängig immer erreichbar.
  for (const [width, height] of [[390, 844], [320, 640]]) {
    await page.setViewportSize({ width, height })
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
    await expect(button(page, 'Rückgängig')).toBeInViewport()
    for (const key of await page.locator('.vp-rate').all()) {
      const box = (await key.boundingBox())!
      expect(box.height).toBeGreaterThanOrEqual(44)
      expect(box.width).toBeGreaterThanOrEqual(44)
    }
  }
  // rc.6: Rückgängig überdeckt am Seitenende weder Bewertungsflächen noch Spielerkarten.
  await page.setViewportSize({ width: 390, height: 844 })
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  const undo = (await button(page, 'Rückgängig').boundingBox())!
  for (const box of await page.locator('.vp-rate, .vp-player-cards button').all()) {
    const rect = await box.boundingBox()
    if (!rect) continue
    const overlap = rect.x < undo.x + undo.width && rect.x + rect.width > undo.x && rect.y < undo.y + undo.height && rect.y + rect.height > undo.y
    expect(overlap, 'Rückgängig überdeckt eine Fläche').toBe(false)
  }
  await expect(page.locator('.vp-live-team .vp-gauge')).toHaveCount(5)
  await expect(page.locator('.vp-live-players .vp-gauge')).toHaveCount(6)
})
