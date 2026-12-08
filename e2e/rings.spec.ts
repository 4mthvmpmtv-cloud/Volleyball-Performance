import { expect, test, type Locator } from '@playwright/test'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off', hasTouch: true, viewport: { width: 1180, height: 820 } })

const people = ['Aa', 'Bb', 'Cc', 'Dd', 'Ee', 'Ff', 'Gg'].map(code => 'Ring Q' + code)
const player = people[0]
const colors = { error: 'rgb(238, 111, 107)', bad: 'rgb(250, 198, 63)', good: 'rgb(138, 217, 127)', very: 'rgb(19, 111, 44)' }

/** Anteil des Kreises, den der Bogen samt runder Enden bedeckt. */
const filled = (ring: Locator) => ring.locator('.vp-gauge-value').evaluate(circle => {
  if (circle.getAttribute('opacity') === '0') return 0
  const length = parseFloat(circle.getAttribute('stroke-dasharray')!)
  const full = 2 * Math.PI * 44
  return Math.round((length >= full - 0.1 ? full : length + 9) / full * 100)
})

test('team membership, confirmation and performance rings', async ({ page }) => {
  test.setTimeout(240_000)
  page.on('dialog', dialog => void dialog.accept())
  const button = (name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' })
  const dialog = page.getByRole('dialog')
  const offer = (name: string) => dialog.getByRole('button', { name: name + ' hinzufügen', exact: true })
  const member = (name: string) => button(name + ' aus der Mannschaft entfernen')
  const synced = () => expect(page.getByText('Synchronisiert', { exact: true })).toBeVisible()

  await page.goto('/#app/team')
  await page.getByLabel('Vereins-ID').fill('10000000-0000-4000-8000-000000000001')
  await page.getByLabel('Verwaltungsschlüssel').fill('A'.repeat(43))
  await button('Gerät freigeben').click()
  await expect(page.getByRole('heading', { name: 'Testverein A' })).toBeVisible()
  await button('Spieler').click()
  for (const name of people) {
    const [first, last] = name.split(' ')
    await button('Spieler hinzufügen').click()
    await page.getByLabel('Vorname', { exact: true }).fill(first)
    await page.getByLabel('Nachname', { exact: true }).fill(last)
    await dialog.getByRole('button', { name: 'Speichern', exact: true }).click()
    await expect(dialog).toHaveCount(0)
  }

  // Bereits zugeordnete Spieler werden nicht erneut angeboten; die Liste folgt sofort.
  await button('Mannschaften').click()
  for (const team of ['Ringteam Eins', 'Ringteam Zwei']) {
    await button('Mannschaft anlegen').click()
    await page.getByLabel('Mannschaftsname').fill(team)
    await dialog.getByRole('button', { name: 'Speichern', exact: true }).click()
    await button('Spieler hinzufügen').click()
    await dialog.getByRole('searchbox').fill('Ring Q')
    await expect(dialog.locator('.vp-picker li')).toHaveCount(7)
    const names = await dialog.locator('.vp-picker li strong').allTextContents()
    expect(names).toEqual(people)
    await offer(player).tap()
    await expect(offer(player)).toHaveCount(0)
    await expect(dialog.locator('.vp-picker li')).toHaveCount(6)
    await dialog.getByRole('searchbox').fill('Ring QBb')
    await expect(dialog.locator('.vp-picker li')).toHaveCount(1)
    await dialog.getByRole('button', { name: 'Fertig' }).click()
    await expect(member(player)).toBeVisible()
    await button('Alle Mannschaften').click()
  }

  // Ohne Bestätigung ändert sich nichts.
  await button('Ringteam Eins öffnen').click()
  await member(player).tap()
  await expect(dialog.getByRole('heading', { name: 'Spieler entfernen?' })).toBeVisible()
  await expect(dialog).toContainText(`Möchtest du ${player} aus der Mannschaft Ringteam Eins entfernen? Das Spielerprofil und alle bisherigen Statistiken bleiben erhalten.`)
  await expect(button('Entfernen')).toHaveCSS('background-color', 'rgb(179, 38, 30)')
  await button('Abbrechen').tap()
  await expect(dialog).toHaveCount(0)
  await expect(member(player)).toBeVisible()

  // Spiel mit selbst angelegten Spielern.
  await page.goto('/#app/matches/setup')
  await button('Freie Spielerauswahl').click()
  await page.getByLabel('Mannschaftsname').fill('Team Ring')
  await page.getByLabel('Gegner').fill('Gegner Ring')
  await button('Weiter').click()
  for (const name of people) await button(`${name} hinzufügen`).tap()
  await button('Weiter').click()
  await page.getByRole('group', { name: 'Erster Aufschlag' }).getByRole('button', { name: 'Wir' }).click()
  await button('Spiel starten').click()
  await expect(page.getByRole('group', { name: 'Bewertung' })).toBeVisible()
  const liveUrl = page.url()

  await expect(page.getByRole('heading', { name: /^Einzelspielerperformance/ })).toBeVisible()
  const cards = page.locator('.vp-player-cards button')
  await expect(cards).toHaveCount(6)
  await expect(page.locator('.vp-player-cards .vp-gauge')).toHaveCount(6)
  const card = cards.filter({ hasText: player })
  const ring = card.locator('.vp-gauge')
  const expectRing = async (percent: number, tone: keyof typeof colors) => {
    await expect(ring.locator('strong')).toHaveText(percent + ' %')
    await expect.poll(() => filled(ring)).toBe(percent)
    await expect(ring.locator('.vp-gauge-value')).toHaveCSS('stroke', colors[tone])
  }
  const rate = async (discipline: string, grade: string) => {
    await page.getByTestId(`rate-${discipline}-${grade}`).tap()
    await page.waitForTimeout(360)
  }
  await card.tap()
  await expect(card).toHaveAttribute('aria-pressed', 'true')
  await expect(ring.locator('strong')).toHaveText('–')
  await expect(ring).not.toHaveClass(/vp-tone/)
  expect(await filled(ring)).toBe(0)
  await rate('block', 'error')
  await expect(ring.locator('strong')).toHaveText('0 %')
  await expect(ring).toHaveClass(/vp-tone-error/)
  await button('Rückgängig').click()
  await expect(ring.locator('strong')).toHaveText('–')
  if (await card.getAttribute('aria-pressed') !== 'true') await card.tap()
  await rate('attack', 'very')
  await expectRing(100, 'very')
  await rate('serve', 'error')
  await expectRing(50, 'good')
  await button('Rückgängig').click()
  await expectRing(100, 'very')
  if (await card.getAttribute('aria-pressed') !== 'true') await card.tap()
  await rate('block', 'error')
  await rate('reception', 'bad')
  await expectRing(42, 'bad')
  await expect(card).toContainText('3 Akt.')
  await expect(card).toHaveAttribute('aria-pressed', 'true')

  // iPad quer: sechs Ringe in ihren Karten, alles ohne Scrollen erreichbar.
  for (const [width, height] of [[1180, 820], [1024, 768], [1366, 1024]]) {
    await page.setViewportSize({ width, height })
    expect(await page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight])).toEqual([0, 0])
    const boxes = await cards.evaluateAll(list => list.map(element => {
      const own = element.getBoundingClientRect()
      const gauge = element.querySelector('.vp-gauge')!.getBoundingClientRect()
      return { size: gauge.width, inside: gauge.left >= own.left && gauge.right <= own.right && gauge.top >= own.top && gauge.bottom <= own.bottom && own.bottom <= innerHeight }
    }))
    expect(boxes.every(box => box.inside && box.size >= 36), `${width}x${height} ${JSON.stringify(boxes)}`).toBe(true)
    await expect(button('Rückgängig')).toBeInViewport()
  }
  await page.setViewportSize({ width: 1180, height: 820 })

  // Wechsel: die Karten zeigen die Spieler auf dem Feld.
  const off = people[1]
  const fielded = (await cards.allTextContents()).join(' ')
  const sitting = people.find(name => !fielded.includes(name))!
  await button(/^Wechsel/).click()
  await dialog.getByRole('button', { name: new RegExp(off) }).click()
  await dialog.getByRole('button', { name: new RegExp(sitting) }).click()
  await expect(cards).toHaveCount(6)
  await expect(cards.filter({ hasText: sitting })).toHaveCount(1)
  await expect(cards.filter({ hasText: off })).toHaveCount(0)
  await expect(cards.filter({ hasText: sitting }).locator('strong')).toHaveText('–')

  // „Bewegung reduzieren“
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(ring.locator('.vp-gauge-value')).toHaveCSS('transition-property', 'none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })

  // Spielerprofil: derselbe Gesamtwert, fünf gleich große Ringe und ein größerer.
  const profile = async () => {
    await page.goto('/#app/team')
    await button('Spieler').click()
    await page.getByLabel('Spieler suchen').fill(player)
    await button(new RegExp(player)).click()
    await expect(page.getByRole('heading', { name: 'Einzelspielerperformance' })).toBeVisible()
  }
  const check = async () => {
    const total = page.getByTestId('profile-total')
    await expect(total.locator('strong')).toHaveText('42 %')
    await expect.poll(() => filled(total)).toBe(42)
    const expected = { serve: '–', block: '0 %', reception: '25 %', set: '–', attack: '100 %' }
    for (const [key, text] of Object.entries(expected)) await expect(page.getByTestId('profile-' + key).locator('strong')).toHaveText(text)
    const sizes = await page.locator('.vp-profile-rings .vp-gauge').evaluateAll(list => list.map(element => Math.round(element.getBoundingClientRect().width)))
    expect(sizes).toHaveLength(5)
    expect(new Set(sizes).size).toBe(1)
    expect((await total.boundingBox())!.width).toBeGreaterThan(sizes[0] * 1.5)
  }
  await profile()
  await check()
  for (const theme of ['light', 'dark']) for (const glass of ['subtle', 'standard', 'strong']) {
    await page.evaluate(value => localStorage.setItem('vp.test.appearance.v1', value), JSON.stringify({ theme, glass }))
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-glass', glass)
    await profile()
    await check()
    await page.goto(liveUrl)
    await expectRing(42, 'bad')
  }
  for (const [width, height] of [[390, 844], [320, 640]]) {
    await page.setViewportSize({ width, height })
    await profile()
    await check()
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
    await page.goto(liveUrl)
    await expect(page.locator('.vp-player-cards .vp-gauge')).toHaveCount(6)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
    await expectRing(42, 'bad')
  }
  await page.setViewportSize({ width: 1180, height: 820 })

  // Bestätigtes Entfernen betrifft nur diese Zuordnung; Statistik bleibt.
  await page.goto('/#app/team')
  await button('Ringteam Eins öffnen').click()
  await member(player).tap()
  await button('Entfernen').tap()
  await expect(member(player)).toHaveCount(0)
  await button('Spieler hinzufügen').click()
  await expect(offer(player)).toBeVisible()
  await dialog.getByRole('button', { name: 'Fertig' }).click()
  await synced()
  await button('Alle Mannschaften').click()
  await button('Ringteam Zwei öffnen').click()
  await expect(member(player)).toBeVisible()
  await profile()
  await check()

  // Sind alle zugeordnet, erscheint ein Hinweis.
  await button('Mannschaften').click()
  const all = button('Alle Mannschaften')
  if (await all.count()) await all.click()
  await button('Mannschaft anlegen').click()
  await page.getByLabel('Mannschaftsname').fill('Ringteam Voll')
  await dialog.getByRole('button', { name: 'Speichern', exact: true }).click()
  await button('Spieler hinzufügen').click()
  const open = dialog.locator('.vp-picker li button')
  for (let left = await open.count(); left > 0; left--) {
    await open.first().tap()
    await expect(open).toHaveCount(left - 1)
  }
  await expect(dialog.getByText('Keine weiteren Spieler verfügbar.')).toBeVisible()
})
