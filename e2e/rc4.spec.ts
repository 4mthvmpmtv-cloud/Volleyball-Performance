import { expect, test, type Page } from '@playwright/test'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off', hasTouch: true, viewport: { width: 1180, height: 820 } })

const people = ['Aa', 'Bb', 'Cc', 'Dd', 'Ee', 'Ff'].map(code => 'Vier Q' + code)
const player = people[0]

test('self-created players get a performance; backgrounds everywhere except live', async ({ page, context, browserName }) => {
  test.setTimeout(180_000)
  page.on('dialog', dialog => void dialog.accept())
  const button = (name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' })
  await page.goto('/#app/team')
  await page.getByLabel('Vereins-ID').fill('10000000-0000-4000-8000-000000000001')
  await page.getByLabel('Verwaltungsschlüssel').fill('A'.repeat(43))
  await button('Gerät freigeben').click()
  await expect(page.getByRole('heading', { name: 'Testverein A' })).toBeVisible()

  // Selbst angelegte Spieler mit der vorgeschlagenen Position (Universal).
  await button('Spieler').click()
  for (const name of people) {
    const [first, last] = name.split(' ')
    await button('Spieler hinzufügen').click()
    await page.getByLabel('Vorname', { exact: true }).fill(first)
    await page.getByLabel('Nachname', { exact: true }).fill(last)
    await expect(page.getByLabel('Hauptposition')).toHaveValue('UNI')
    await page.getByRole('dialog').getByRole('button', { name: 'Speichern', exact: true }).click()
    await expect(page.getByRole('dialog')).toHaveCount(0)
  }
  await expect(page.getByText('Synchronisiert', { exact: true })).toBeVisible()

  await page.goto('/#app/matches/setup')
  await button('Freie Spielerauswahl').click()
  await page.getByLabel('Mannschaftsname').fill('Team Vier')
  await page.getByLabel('Gegner').fill('Gegner Vier')
  await button('Weiter').click()
  for (const name of people) await button(`${name} hinzufügen`).tap()
  await button('Weiter').click()
  await page.getByRole('group', { name: 'Erster Aufschlag' }).getByRole('button', { name: 'Wir' }).click()
  await button('Spiel starten').click()
  await expect(page.getByRole('group', { name: 'Bewertung' })).toBeVisible()
  const liveUrl = page.url()

  const card = page.locator('.vp-player-cards button').filter({ hasText: player })
  const value = card.locator('strong')
  const rate = async (discipline: string, grade: string) => {
    await page.getByTestId(`rate-${discipline}-${grade}`).tap()
    await page.waitForTimeout(360)
  }
  await card.tap()
  await expect(value).toHaveText('–')
  await rate('attack', 'very')
  await expect(value).toHaveText('100 %')
  await expect(card).toContainText('1 Akt.')
  await rate('serve', 'error')
  await expect(value).toHaveText('50 %')
  await button('Rückgängig').click()
  await expect(value).toHaveText('100 %')
  await button('Rückgängig').click()
  await expect(value).toHaveText('–')
  await card.tap()
  if (await card.getAttribute('aria-pressed') !== 'true') await card.tap()
  await rate('block', 'error')
  await expect(value).toHaveText('0 %')
  await rate('reception', 'good')
  await expect(value).toHaveText('38 %')

  // Derselbe Wert in Statistik-Ansicht, Analyse und Spielerprofil.
  await button('Statistik').click()
  const liveRow = page.locator('.vp-live-stats tbody tr').filter({ hasText: player })
  await expect(liveRow.locator('td').first()).toHaveText('38 %')
  await button('Vollständige Analyse').click()
  const analysisRow = page.locator('tbody tr').filter({ hasText: player })
  await expect(analysisRow.locator('td').nth(0)).toHaveText('UNI')
  await expect(analysisRow.locator('td').nth(1)).toHaveText('38 %')
  await page.goto('/#app/team')
  await button('Spieler').click()
  await page.getByLabel('Spieler suchen').fill(player)
  await button(new RegExp(player)).click()
  await expect(page.locator('.vp-team-metrics > div').filter({ hasText: 'Gesamtperformance' }).locator('dd')).toHaveText('38 %')

  // Hintergrundbild: überall außer beim Erfassen, in jeder Darstellung und Glasstufe.
  const photo = page.locator('.vp-app > .vp-backdrop')
  const root = page.locator('html')
  const stored = () => page.evaluate(() => localStorage.getItem('vp.test.appearance.v1'))
  for (const theme of ['light', 'dark']) {
    for (const glass of ['subtle', 'standard', 'strong']) {
      const wanted = JSON.stringify({ theme, glass, scene: 'attack', backgroundBlur: 7 })
      await page.evaluate(value => localStorage.setItem('vp.test.appearance.v1', value), wanted)
      await page.goto('/#app/dashboard')
      await page.reload()
      await expect(root).toHaveAttribute('data-glass', glass)
      await expect(root).toHaveAttribute('data-theme', theme)
      for (const route of ['dashboard', 'team', 'matches', 'matches/setup', 'analysis']) {
        await page.goto('/#app/' + route)
        await expect(photo).toHaveAttribute('data-scene', 'attack')
        await expect(photo.locator('img')).toHaveCSS('filter', 'blur(7px)')
      }
      const before = await stored()
      await page.goto(liveUrl)
      await expect(page.getByRole('group', { name: 'Bewertung' })).toBeVisible()
      await expect(photo).toHaveCount(0)
      // Spielstand ohne Filter oder Verformung: Schrift bleibt scharf.
      const board = await page.locator('.vp-scoreboard').evaluate(element => [element, ...element.querySelectorAll('*')].every(node => {
        const style = getComputedStyle(node)
        return style.filter === 'none' && style.transform === 'none' && (style.backdropFilter || 'none') === 'none'
      }))
      expect(board).toBe(true)
      expect(await stored()).toBe(before)
      await button('Spiel unterbrechen').click()
      await expect(photo).toHaveAttribute('data-scene', 'attack')
    }
  }

  for (const [width, height] of [[390, 844], [320, 640]]) {
    await page.setViewportSize({ width, height })
    for (const route of ['dashboard', 'team', 'matches', 'analysis']) {
      await page.goto('/#app/' + route)
      await expect(photo).toHaveCount(1)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
    }
  }
  // Der Service-Worker-Test braucht Chromium.
  if (browserName !== 'chromium') return
  await page.setViewportSize({ width: 1180, height: 820 })
  await page.goto('/#app/dashboard')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await page.reload()
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)
  await context.setOffline(true)
  await page.reload()
  await expect(photo.locator('img')).toHaveCSS('filter', 'blur(7px)')
  expect(await photo.locator('img').evaluate(image => (image as HTMLImageElement).decode().then(() => true))).toBe(true)
  await page.goto(liveUrl)
  await expect(value).toHaveText('38 %')
  await expect(photo).toHaveCount(0)
})
