import { expect, test, type Page } from '@playwright/test'

const key = 'vp.test.appearance.v1'
const areaNames = ['Dashboard', 'Spielbetrieb', 'Spieleinrichtung', 'Live-Spiel', 'Turniere', 'Archiv', 'Analyse', 'Teams & Spieler', 'Einstellungen']
const photo = (page: Page) => page.locator('.vp-app > .vp-backdrop')

async function openSettings(page: Page) {
  await page.getByRole('navigation').getByRole('button', { name: 'Einstellungen' }).click()
  return page.getByRole('dialog', { name: 'Einstellungen' })
}
const row = (page: Page, area: string) => page.locator(`li[data-area="${area}"]`)

async function edit(page: Page, area: string, name: string) {
  const entry = row(page, area)
  await entry.getByRole('button', { name: name + ' bearbeiten' }).click()
  return entry
}

test('lists every app area with name, thumbnail and mode', async ({ page }) => {
  await page.goto('/#app/dashboard')
  const dialog = await openSettings(page)
  await expect(dialog.getByRole('group', { name: 'Hintergrund je Bereich' })).toBeVisible()
  await expect(dialog.locator('li[data-area]')).toHaveCount(areaNames.length)
  for (const name of areaNames) {
    const entry = dialog.locator('li[data-area]').filter({ hasText: name }).first()
    await expect(entry).toBeVisible()
    await expect(entry.getByRole('button', { name: name + ' bearbeiten' })).toBeVisible()
  }
  // Globaler Standard wird übernommen, das Live-Spiel bleibt neutral.
  await expect(row(page, 'dashboard')).toContainText('Standard übernommen')
  await expect(row(page, 'dashboard').locator('img')).toHaveCount(1)
  await expect(row(page, 'live')).toContainText('Kein Hintergrund')
  await expect(row(page, 'live').locator('img')).toHaveCount(0)
})

test('sets backgrounds per area independently and restores each area', async ({ page }) => {
  await page.goto('/#app/dashboard')
  await expect(photo(page)).toHaveAttribute('data-scene', 'floor')
  let dialog = await openSettings(page)
  let entry = await edit(page, 'dashboard', 'Dashboard')
  await entry.getByRole('radio', { name: 'Eigenes Bild' }).check()
  await entry.getByRole('group', { name: 'Motiv Dashboard' }).getByRole('button', { name: 'Angriff am Netz' }).click()
  await entry.getByRole('slider', { name: 'Hintergrundunschärfe Dashboard' }).fill('5')
  await entry.getByRole('slider', { name: 'Abdunklung Dashboard' }).fill('30')
  await entry.getByRole('slider', { name: 'Bildausschnitt waagerecht Dashboard' }).fill('20')
  await entry.getByRole('slider', { name: 'Vergrößerung Dashboard' }).fill('130')
  await expect(entry.getByRole('img', { name: 'Vorschau Angriff am Netz Dashboard' })).toBeVisible()
  await dialog.getByRole('button', { name: 'Fertig' }).click()

  await expect(photo(page)).toHaveAttribute('data-scene', 'attack')
  await expect(photo(page).locator('img')).toHaveCSS('filter', 'blur(5px)')
  await expect(photo(page).locator('img')).toHaveCSS('object-position', '20% 50%')
  // Andere Bereiche bleiben beim globalen Standard.
  for (const route of ['team', 'analysis', 'matches', 'matches/setup', 'matches/archive']) {
    await page.goto('/#app/' + route)
    await expect(photo(page)).toHaveAttribute('data-scene', 'floor')
  }

  // Teams & Spieler ohne Hintergrund, Spieleinrichtung mit eigenem Bild.
  await page.goto('/#app/team')
  dialog = await openSettings(page)
  entry = await edit(page, 'team', 'Teams & Spieler')
  await entry.getByRole('radio', { name: 'Kein Hintergrund' }).check()
  await edit(page, 'setup', 'Spieleinrichtung').then(async setup => {
    await setup.getByRole('radio', { name: 'Eigenes Bild' }).check()
    await setup.getByRole('group', { name: 'Motiv Spieleinrichtung' }).getByRole('button', { name: 'Volleyballtraining' }).click()
  })
  await dialog.getByRole('button', { name: 'Fertig' }).click()
  await expect(photo(page)).toHaveCount(0)
  await page.goto('/#app/matches/setup')
  await expect(photo(page)).toHaveAttribute('data-scene', 'training')
  await page.goto('/#app/dashboard')
  await expect(photo(page)).toHaveAttribute('data-scene', 'attack')
  await page.goto('/#app/analysis')
  await expect(photo(page)).toHaveAttribute('data-scene', 'floor')

  // Bleibt nach einem Neustart erhalten.
  await page.reload()
  await expect(photo(page)).toHaveAttribute('data-scene', 'floor')
  await page.goto('/#app/dashboard')
  await expect(photo(page)).toHaveAttribute('data-scene', 'attack')
  await expect(photo(page).locator('img')).toHaveCSS('object-position', '20% 50%')
  await page.goto('/#app/team')
  await expect(photo(page)).toHaveCount(0)

  // Der globale Standard wirkt nur auf Bereiche, die ihn übernehmen.
  dialog = await openSettings(page)
  await dialog.getByRole('group', { name: 'Motiv', exact: true }).getByRole('button', { name: 'Beleuchtete Halle' }).click()
  await dialog.getByRole('button', { name: 'Fertig' }).click()
  await page.goto('/#app/analysis')
  await expect(photo(page)).toHaveAttribute('data-scene', 'hall')
  await page.goto('/#app/dashboard')
  await expect(photo(page)).toHaveAttribute('data-scene', 'attack')

  // Zurücksetzen betrifft nur den gewählten Bereich.
  dialog = await openSettings(page)
  await edit(page, 'dashboard', 'Dashboard').then(e => e.getByRole('button', { name: 'Dashboard zurücksetzen' }).click())
  await expect(row(page, 'dashboard')).toContainText('Standard übernommen')
  await dialog.getByRole('button', { name: 'Fertig' }).click()
  await expect(photo(page)).toHaveAttribute('data-scene', 'hall')
  await page.goto('/#app/matches/setup')
  await expect(photo(page)).toHaveAttribute('data-scene', 'training')
})

test('uses the settings area background while settings are open', async ({ page }) => {
  await page.goto('/#app/dashboard')
  const dialog = await openSettings(page)
  const entry = await edit(page, 'settings', 'Einstellungen')
  await entry.getByRole('radio', { name: 'Eigenes Bild' }).check()
  await entry.getByRole('group', { name: 'Motiv Einstellungen' }).getByRole('button', { name: 'Volleyballhalle' }).click()
  await expect(photo(page)).toHaveAttribute('data-scene', 'arena')
  await dialog.getByRole('button', { name: 'Fertig' }).click()
  await expect(photo(page)).toHaveAttribute('data-scene', 'floor')
})

test('keeps the previous global background as default for existing settings', async ({ page }) => {
  await page.addInitScript(([k, v]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, v) }, [key, JSON.stringify({ theme: 'light', glass: 'strong', scene: 'national', backgroundBlur: 4, backgroundDim: 12, accent: '#4486AF' })])
  await page.goto('/#app/dashboard')
  await expect(photo(page)).toHaveAttribute('data-scene', 'national')
  await expect(photo(page).locator('img')).toHaveCSS('filter', 'blur(4px)')
  for (const route of ['team', 'analysis', 'matches']) {
    await page.goto('/#app/' + route)
    await expect(photo(page)).toHaveAttribute('data-scene', 'national')
  }
  expect(await page.evaluate(k => JSON.parse(localStorage.getItem(k) ?? '{}').scene, key)).toBe('national')
})

test('glass is clearly more transparent in every level and theme, without surface filters', async ({ page }) => {
  // Deckkraft der Kartentönung vor rc.5 (Prozent): dezent / ausgewogen / intensiv.
  const before = { dark: [92, 66, 35], light: [92, 72, 48] }
  for (const theme of ['dark', 'light'] as const) {
    const opacity: number[] = []
    for (const [index, glass] of (['subtle', 'standard', 'strong'] as const).entries()) {
      await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [key, JSON.stringify({ theme, glass, scene: 'attack' })])
      await page.goto('/#app/dashboard')
      await page.reload()
      await expect(page.locator('html')).toHaveAttribute('data-glass', glass)
      const alpha = await page.evaluate(() => {
        const card = document.querySelector('.vp-has-scene .vp-card')!
        const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1
        const context = canvas.getContext('2d')!
        const probe = document.createElement('i')
        probe.style.cssText = 'position:absolute;visibility:hidden;background-color:var(--glass-tint)'
        card.appendChild(probe)
        context.fillStyle = getComputedStyle(probe).backgroundColor
        probe.remove()
        context.clearRect(0, 0, 1, 1); context.fillRect(0, 0, 1, 1)
        return context.getImageData(0, 0, 1, 1).data[3] / 255 * 100
      })
      opacity.push(alpha)
      expect(alpha, `${theme}/${glass}`).toBeLessThanOrEqual(before[theme][index] - 10)
      // Kein Flächenfilter auf Karten, auch nicht in „Intensiv“.
      const filters = await page.evaluate(() => [...document.querySelectorAll('.vp-card')].map(card => [getComputedStyle(card).backdropFilter, getComputedStyle(card, '::before').backdropFilter]).flat())
      expect(new Set(filters.map(value => value || 'none'))).toEqual(new Set(['none']))
    }
    expect(opacity[0]).toBeGreaterThan(opacity[1])
    expect(opacity[1]).toBeGreaterThan(opacity[2])
    // Auch „Intensiv“ bleibt transparent: höchstens 40 % Deckkraft.
    expect(opacity[2]).toBeLessThanOrEqual(40)
  }
})

test('offers the club access in settings and not in the navigation', async ({ page }) => {
  for (const width of [390, 1180]) {
    await page.setViewportSize({ width, height: 820 })
    await page.goto('/#app/dashboard')
    const links = page.getByRole('navigation').getByRole('link')
    await expect(links).toHaveCount(4)
    await expect(page.getByRole('navigation').getByText('Vereinszugang')).toHaveCount(0)
    const dialog = await openSettings(page)
    await expect(dialog.getByRole('heading', { name: 'Vereinszugang', level: 3 })).toBeVisible()
    await expect(dialog.getByRole('heading', { name: 'Vereinszugang' })).toHaveCount(1)
    await dialog.getByRole('button', { name: 'Fertig' }).click()
  }
  // Der Bereich „Teams & Spieler“ zeigt keine zweite Freigabemaske.
  await page.goto('/#app/team')
  await expect(page.getByLabel('Vereins-ID')).toHaveCount(0)
})
