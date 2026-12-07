import { readFile } from 'node:fs/promises'
import { expect, test, type Page } from '@playwright/test'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off', hasTouch: true })

const clubs = {
  A: '10000000-0000-4000-8000-000000000001',
  B: '20000000-0000-4000-8000-000000000002',
}
const csvHeader = 'Vorname;Nachname;Anzeigename;Geschlechtskategorie;Hauptposition;Nebenposition;Trikotnummer\n'

async function openClub(page: Page, club: keyof typeof clubs) {
  await page.goto('/#app/team')
  await page.getByLabel('Vereins-ID').fill(clubs[club])
  await page.getByLabel('Verwaltungsschlüssel').fill(club.repeat(43))
  await page.getByRole('button', { name: 'Gerät freigeben' }).click()
  await expect(page.getByRole('heading', { name: 'Testverein ' + club })).toBeVisible()
}

async function save(page: Page, action = 'Speichern') {
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: action, exact: true }).click()
  await expect(dialog).toHaveCount(0)
}

test('creates a squad, rolls over a season, preserves measurements and imports only previewed rows on iPad', async ({ page }) => {
  test.slow() // WebKit braucht auf langsamen CI-Rechnern mehr als 30 Sekunden
  await page.setViewportSize({ width: 1194, height: 834 })
  await openClub(page, 'A')
  await page.getByRole('button', { name: 'Mannschaften', exact: true }).click()
  await page.getByRole('button', { name: 'Mannschaft anlegen' }).click()
  await page.getByLabel('Mannschaftsname').fill('P03 Testmannschaft')
  await save(page)
  await page.getByRole('button', { name: 'Saison', exact: true }).click()
  for (const season of ['2026/27', '2027/28']) {
    await page.getByRole('button', { name: 'Saison anlegen' }).click()
    await page.getByLabel('Saisonname').fill(season)
    await save(page)
  }
  await page.getByRole('button', { name: 'Kader', exact: true }).click()
  await page.getByRole('button', { name: 'Spieler anlegen' }).click()
  await page.getByLabel('Vorname', { exact: true }).fill('Pia')
  await page.getByLabel('Nachname', { exact: true }).fill('Beispiel')
  await save(page)
  await page.getByRole('button', { name: 'Spieler zuordnen' }).click()
  await page.getByLabel('Vereinsprofil').selectOption({ label: 'Pia Beispiel · UNI' })
  await page.getByLabel('Trikotnummer').fill('07')
  await save(page)

  await page.getByRole('button', { name: /Pia Beispiel/ }).click()
  await page.getByRole('button', { name: 'Messung erfassen' }).click()
  await page.getByLabel('Messart').selectOption('block')
  await page.getByLabel('Messdatum').fill('2026-12-05')
  await page.getByLabel('Standreichhöhe beidarmig (cm)').fill('220')
  await page.getByLabel('Erreichte Höhe (cm)').fill('270')
  await save(page)
  await expect(page.getByRole('row', { name: /Blocksprung 270 cm 50 cm/ })).toBeVisible()
  await page.getByRole('button', { name: 'Zum Kader' }).click()

  await page.getByRole('button', { name: 'CSV', exact: true }).click()
  const file = page.getByLabel('CSV-Datei')
  await file.setInputFiles({ name: 'probe.csv', mimeType: 'text/csv', buffer: Buffer.from(csvHeader + 'Pia;Beispiel;;;AA;;07') })
  await expect(page.getByText('Mögliches Duplikat', { exact: false })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Neue Profile übernehmen' })).toHaveCount(0)
  await file.setInputFiles({ name: 'mixed.csv', mimeType: 'text/csv', buffer: Buffer.from(
    csvHeader + 'Probe;Teilimport;;;Z;;12\nProbe;Ungültig;;;XYZ;;13',
  ) })
  await expect(page.getByText('1 neue Profile, 1 Hinweise')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Neue Profile übernehmen' })).toHaveCount(0)
  await file.setInputFiles({ name: 'probe.csv', mimeType: 'text/csv', buffer: Buffer.from(csvHeader + 'Éva;König;;;AA;;02') })
  await expect(page.getByRole('heading', { name: 'Importvorschau' })).toBeVisible()
  await save(page, 'Neue Profile übernehmen')
  await expect(page.getByRole('button', { name: /Éva König/ })).toBeVisible()
  await page.getByRole('button', { name: 'CSV', exact: true }).click()
  const downloaded = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Kader als CSV exportieren' }).click()
  expect(await readFile(await (await downloaded).path(), 'utf8')).toContain('"Éva";"König"')
  await page.getByRole('dialog').getByRole('button', { name: 'Fertig' }).click()

  await page.getByRole('button', { name: 'Saison', exact: true }).click()
  await page.getByRole('button', { name: 'Kader übernehmen' }).click()
  await page.getByLabel('Zielsaison').selectOption({ label: '2027/28' })
  await save(page, 'Aktive Zuordnungen übernehmen')
  await page.getByLabel('Saison wählen').selectOption({ label: '2027/28' })
  await page.getByRole('button', { name: 'Kader', exact: true }).click()
  await page.getByRole('button', { name: /Pia Beispiel/ }).click()
  await expect(page.getByRole('row', { name: /Blocksprung 270 cm 50 cm/ })).toBeVisible()
  await page.getByRole('button', { name: 'Korrigieren', exact: true }).tap()
  await page.getByLabel('Erreichte Höhe (cm)').fill('272')
  await save(page)
  await expect(page.getByRole('row', { name: /Blocksprung 270 cm 50 cm Korrigiert/ })).toBeVisible()
  await expect(page.getByRole('row', { name: /Blocksprung 272 cm 52 cm/ })).toBeVisible()
  await page.getByRole('button', { name: 'Zum Kader' }).click()
  await expect(page.getByRole('button', { name: /Probe Teilimport/ })).toHaveCount(0)

  await page.getByRole('button', { name: 'Dubletten zusammenführen' }).click()
  const source = page.getByLabel('Zu archivierende Dublette')
  await source.selectOption({ value: await source.getByRole('option', { name: /Pia Beispiel/ }).getAttribute('value') as string })
  const target = page.getByLabel('Beizubehaltendes Profil')
  await target.selectOption({ value: await target.getByRole('option', { name: /Éva König/ }).getAttribute('value') as string })
  await page.getByLabel('Zusammenführung bestätigen').check()
  await save(page, 'Profile zusammenführen')
  await expect(page.getByRole('button', { name: /Pia Beispiel/ })).toHaveCount(0)
  await page.getByRole('button', { name: /Éva König/ }).tap()
  await expect(page.getByRole('row', { name: /Blocksprung 272 cm 52 cm/ })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1194)
})

test('reopens an encrypted local opponent draft offline and sends it only to its club on iPhone', async ({ page, context, browser, baseURL }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openClub(page, 'B')
  await expect(page.getByText('P03 Testmannschaft', { exact: true })).toHaveCount(0)
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true)
  await context.setOffline(true)
  await page.getByRole('button', { name: 'Gegner', exact: true }).click()
  await page.getByRole('button', { name: 'Gegner anlegen' }).click()
  await page.getByLabel('Name', { exact: true }).fill('P03 Synthetischer Gegner')
  await save(page)
  await expect(page.getByText('Änderungen sind lokal gespeichert', { exact: false })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Testverein B' })).toBeVisible()
  await page.getByRole('button', { name: 'Gegner', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'P03 Synthetischer Gegner' })).toBeVisible()
  expect(await page.evaluate(() => new Promise(resolve => {
    const request = indexedDB.open('volleyball-performance-test')
    request.onerror = () => resolve(false)
    request.onsuccess = () => {
      const database = request.result
      const transaction = database.transaction('rosterVault', 'readonly')
      const read = transaction.objectStore('rosterVault').get('current')
      read.onsuccess = () => {
        const record = read.result
        resolve(Boolean(record && record.key.extractable === false && record.ciphertext instanceof ArrayBuffer &&
          !new TextDecoder().decode(record.ciphertext).includes('P03 Synthetischer Gegner')))
      }
      read.onerror = () => resolve(false)
      transaction.oncomplete = () => database.close()
    }
  }))).toBe(true)
  await context.setOffline(false)
  await expect(page.getByRole('button', { name: 'Übertragung erneut versuchen' })).toHaveCount(0)
  await expect.poll(() => page.evaluate(async () => {
    const response = await fetch('/api/roster')
    if (!response.ok) return false
    const result = await response.json() as { document: { opponents: { name: string }[] } }
    return result.document.opponents.some(opponent => opponent.name === 'P03 Synthetischer Gegner')
  })).toBe(true)
  const peer = await browser.newContext({ baseURL, hasTouch: true, ignoreHTTPSErrors: true })
  try {
    const tablet = await peer.newPage()
    await openClub(tablet, 'B')
    await context.setOffline(true)
    await addOpponent(page, 'Nur im Entwurf')
    await addOpponent(tablet, 'Vom zweiten Gerät')
    await context.setOffline(false)
    await expect(page.getByText('Ein anderes Gerät hat den Vereinsbestand geändert.', { exact: false })).toBeVisible()
    await page.getByRole('button', { name: 'Gegner', exact: true }).tap()
    await expect(page.getByRole('heading', { name: 'Nur im Entwurf' })).toBeVisible()
    await page.getByRole('button', { name: 'Entwurf verwerfen' }).tap()
    await page.getByLabel('Verwerfen bestätigen').check()
    await save(page, 'Entwurf verwerfen')
    await page.getByRole('button', { name: 'Gegner', exact: true }).tap()
    await expect(page.getByRole('heading', { name: 'Nur im Entwurf' })).toHaveCount(0)
    const synced = page.getByRole('heading', { name: 'Vom zweiten Gerät' })
    await expect(synced).toBeVisible()
    await synced.locator('..').getByRole('button', { name: 'Bearbeiten' }).tap()
    await page.getByLabel('Archiviert', { exact: true }).check()
    await save(page)
    await expect(synced).toHaveCount(0)
    await page.getByLabel('Archivierte anzeigen').check()
    await expect(synced).toBeVisible()
  } finally {
    await peer.close()
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
})

async function addOpponent(page: Page, name: string) {
  await page.getByRole('button', { name: 'Gegner', exact: true }).tap()
  await page.getByRole('button', { name: 'Gegner anlegen' }).tap()
  await page.getByLabel('Name', { exact: true }).fill(name)
  await save(page)
}
