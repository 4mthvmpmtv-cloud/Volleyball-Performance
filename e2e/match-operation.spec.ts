import { readFile } from 'node:fs/promises'
import { expect, test, type Page } from '@playwright/test'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off', hasTouch: true, viewport: { width: 1180, height: 820 } })

const clubs = {
  A: '10000000-0000-4000-8000-000000000001',
  B: '20000000-0000-4000-8000-000000000002',
}

async function openClub(page: Page, club: keyof typeof clubs) {
  await page.goto('/#app/team')
  await page.getByLabel('Vereins-ID').fill(clubs[club])
  await page.getByLabel('Verwaltungsschlüssel').fill(club.repeat(43))
  await page.getByRole('button', { name: 'Gerät freigeben' }).click()
  await expect(page.getByRole('heading', { name: 'Testverein ' + club })).toBeVisible()
}

// Jeder Eintrag: Taste und die Bewertung, in die ein zweiter Tipp sie umwandelt.
const matrix = {
  serve: [['error'], ['bad'], ['good'], ['very', 'max']],
  block: [['error'], ['bad'], ['good'], ['very', 'max']],
  reception: [['error'], ['bad'], ['good'], ['very']],
  set: [['error'], ['bad'], ['good'], ['very']],
  attack: [['error', 'blocked'], ['bad'], ['good'], ['very', 'max']],
}

test('plays, resumes, finishes, analyses and shares a match across devices and clubs', async ({ page, browser, baseURL }) => {
  test.setTimeout(180_000)
  page.on('dialog', dialog => void dialog.accept())
  const button = (name: string, exact = true) => page.getByRole('button', { name, exact })

  expect((await page.request.get('/api/records')).status()).toBe(401)
  await openClub(page, 'A')
  await button('Einstellungen').click()
  await button('Testdaten anlegen').click()
  await expect(page.getByText('Testmannschaft, fünf Beispielspiele')).toBeVisible({ timeout: 60_000 })
  await button('Fertig').click()

  await page.goto('/#app/matches')
  await button('Spiel einrichten').click()
  await page.getByRole('combobox', { name: /^Mannschaft/ }).selectOption({ label: 'Testmannschaft Mixed' })
  await page.getByLabel('Gegner').fill('Beispielgegner Prüflauf')
  await button('Weiter').click()
  await button('Weiter').click()
  await page.getByRole('group', { name: 'Erster Aufschlag' }).getByRole('button', { name: 'Wir' }).click()
  await button('Spiel starten').click()
  await expect(page.getByRole('group', { name: 'Bewertung' })).toBeVisible()

  let events = 0
  for (const [discipline, list] of Object.entries(matrix)) {
    for (const [grade, double] of list) {
      const rating = page.getByTestId(`rate-${discipline}-${grade}`)
      await rating.tap()
      events += 1
      await page.waitForTimeout(380)
      if (double) {
        await rating.tap()
        await rating.tap()
        events += 1
        await page.waitForTimeout(380)
      }
    }
  }
  const history = async () => { await button('Mehr').click(); await button('Spielverlauf und Korrektur', false).click() }
  await history()
  await expect(page.locator('.vp-log li')).toHaveCount(events)
  expect(events).toBe(24)
  await page.keyboard.press('Escape')
  await button('Rückgängig', false).click()
  await history()
  await expect(page.locator('.vp-log li')).toHaveCount(events - 1)
  await page.keyboard.press('Escape')

  const us = button('Punkt für uns')
  const them = button('Punkt für Gegner')
  await them.tap()
  await us.tap()
  await expect(page.getByTestId('rotation')).toHaveText('2')
  await button('Auszeit 0/', false).click()
  await button('Spiel fortsetzen').click()
  await button('Wechsel 0/', false).click()
  await page.getByRole('dialog').locator('[data-position="3"] button').click()
  await page.getByRole('dialog').locator('.vp-stack .vp-action:enabled').first().click()
  await expect(button('Wechsel 1/', false)).toBeVisible()

  await expect(page.getByRole('button', { name: /In der Cloud gespeichert/ })).toBeVisible({ timeout: 30_000 })
  await page.reload()
  await expect(page.getByTestId('score-us')).toHaveText('1')
  await expect(page.getByTestId('score-them')).toHaveText('1')

  for (const set of [1, 2, 3]) {
    if (set > 1) await button(`Satz ${set} starten`).click()
    for (let point = set === 1 ? 1 : 0; point < 25; point += 1) await us.tap()
    await page.getByRole('dialog').getByRole('button', { name: 'Satz abschließen' }).click()
  }
  await button('Spiel abschließen').click()
  await expect(page.getByRole('heading', { name: 'Spiel beendet' })).toBeVisible()

  await button('Analyse und PDF').click()

  // Einzelspieler: blättern und direkt wählen, der Satzfilter bleibt erhalten.
  await button('Spieler').click()
  await button('Satz 2').click()
  const choice = page.getByRole('combobox', { name: 'Spieler' })
  const first = await choice.inputValue()
  await button('Nächster Spieler').tap()
  await expect(choice).not.toHaveValue(first)
  await expect(button('Satz 2')).toHaveAttribute('aria-pressed', 'true')
  await button('Vorheriger Spieler').tap()
  await expect(choice).toHaveValue(first)
  await choice.selectOption({ index: 3 })
  await expect(button('Satz 2')).toHaveAttribute('aria-pressed', 'true')
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
  await button('Mannschaft').click()
  const download = page.waitForEvent('download')
  await button('Mannschaftsbericht herunterladen').click()
  expect((await readFile(await (await download).path())).subarray(0, 5).toString()).toBe('%PDF-')

  // Turnierauswertung aus den gemeinsamen Rohdaten aller Turnierspiele
  await page.goto('/#app/matches')
  await button('Beispielturnier', false).click()
  await button('Analyse und Berichte').click()
  await expect(page.getByText('Beispielturnier', { exact: false }).first()).toBeVisible()
  const tournamentDownload = page.waitForEvent('download')
  await button('Mannschaftsbericht herunterladen').click()
  expect((await readFile(await (await tournamentDownload).path())).subarray(0, 5).toString()).toBe('%PDF-')

  // Neues Turnier anlegen und daraus ein Spiel starten
  await page.goto('/#app/matches')
  await button('Turnier anlegen').click()
  const form = page.getByRole('dialog')
  await form.getByLabel('Name').fill('Prüfturnier')
  await form.getByRole('combobox', { name: /^Mannschaft/ }).selectOption({ label: 'Testmannschaft Mixed' })
  await button('Turnier speichern').click()
  await button('Neues Turnierspiel').click()
  await page.getByLabel('Gegner').fill('Beispielgegner Turnier')
  await button('Weiter').click()
  await button('Weiter').click()
  await page.getByRole('group', { name: 'Erster Aufschlag' }).getByRole('button', { name: 'Wir' }).click()
  await button('Spiel starten').click()
  await button('Punkt für uns').tap()
  await button('Mehr').click()
  await button('Satz oder Spiel beenden', false).click()
  await button('Spiel vorzeitig beenden (unvollständig)').click()
  await expect(page.getByRole('heading', { name: 'Spiel beendet · unvollständig' })).toBeVisible()
  await button('Zum Turnier').click()
  await expect(page.getByText('Beispielgegner Turnier')).toBeVisible()

  await page.goto('/#app/matches/archive')
  await expect(page.getByText('Beispielgegner Prüflauf').first()).toBeVisible()
  await page.locator('.vp-match-row', { hasText: 'Beispielgegner Prüflauf' }).getByRole('button', { name: 'Papierkorb' }).click()
  await expect(page.getByText('Beispielgegner Prüflauf')).toHaveCount(0)
  await page.getByRole('combobox', { name: /^Ordner/ }).selectOption({ label: 'Papierkorb' })
  await button('Wiederherstellen').click()
  await page.getByRole('combobox', { name: /^Ordner/ }).selectOption({ label: 'Alle Spiele' })
  await expect(page.getByText('Beispielgegner Prüflauf')).toHaveCount(1)
  await expect(page.getByRole('button', { name: /In der Cloud gespeichert/ })).toBeVisible({ timeout: 30_000 })

  for (const [club, visible] of [['A', true], ['B', false]] as const) {
    const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, ignoreHTTPSErrors: true })
    const phone = await context.newPage()
    await openClub(phone, club)
    await phone.goto('/#app/matches')
    await expect(phone.getByRole('button', { name: /In der Cloud gespeichert/ })).toBeVisible({ timeout: 30_000 })
    await expect(phone.getByText('Beispielgegner Prüflauf')).toHaveCount(visible ? 1 : 0)
    expect(await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
    await context.close()
  }
})
