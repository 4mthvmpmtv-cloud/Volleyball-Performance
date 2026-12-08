import { expect, test, type Page } from '@playwright/test'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off', hasTouch: true })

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

async function save(page: Page, action = 'Speichern') {
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: action, exact: true }).click()
  await expect(dialog).toHaveCount(0)
}

async function addPlayer(page: Page, first: string, last: string, jersey = '') {
  await page.getByRole('button', { name: 'Spieler hinzufügen' }).click()
  await page.getByLabel('Vorname', { exact: true }).fill(first)
  await page.getByLabel('Nachname', { exact: true }).fill(last)
  await page.getByLabel('Trikotnummer').fill(jersey)
  await save(page)
}

test('manages teams and players without seasons and preserves measurements on iPad', async ({ page }) => {
  test.slow() // WebKit braucht auf langsamen CI-Rechnern mehr als 30 Sekunden
  await page.setViewportSize({ width: 1194, height: 834 })
  await openClub(page, 'A')
  const button = (name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' })

  await button('Mannschaft anlegen').click()
  await page.getByLabel('Mannschaftsname').fill('P03 Testmannschaft')
  await save(page)
  await expect(page.getByRole('heading', { name: 'P03 Testmannschaft' })).toBeVisible()

  await button('Spieler').click()
  await addPlayer(page, 'Pia', 'Beispiel', '07')
  await expect(page.getByText('Pia Beispiel wurde gespeichert.')).toBeVisible()
  await expect(button(/Pia Beispiel.*Ohne Mannschaft/)).toBeVisible()
  // Versehentliche Doppelanlage wird abgefangen.
  await button('Spieler hinzufügen').click()
  await page.getByLabel('Vorname', { exact: true }).fill('Pia')
  await page.getByLabel('Nachname', { exact: true }).fill('Beispiel')
  await page.getByRole('dialog').getByRole('button', { name: 'Speichern', exact: true }).click()
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText('gibt es bereits')
  await button('Fertig').click()
  await addPlayer(page, 'Éva', 'König', '02')

  await button('Mannschaften').click()
  await button('Spieler hinzufügen').click()
  await button('Pia Beispiel hinzufügen').tap()
  await button('Éva König hinzufügen').tap()
  // Zugeordnete stehen nicht mehr zur Auswahl.
  await expect(button('Éva König hinzufügen')).toHaveCount(0)
  await expect(button('Pia Beispiel hinzufügen')).toHaveCount(0)
  await button('Fertig').click()
  await button('Éva König aus der Mannschaft entfernen').tap()
  await button('Entfernen').tap()
  await expect(button(/Éva König/)).toHaveCount(0)
  await button('Spieler hinzufügen').click()
  await button('Éva König hinzufügen').tap()
  await button('Fertig').click()

  await button(/^PB|Pia Beispiel.*Nr\. 07/).first().click()
  await button('Messung erfassen').click()
  await page.getByLabel('Messart').selectOption('block')
  await page.getByLabel('Messdatum').fill('2026-12-05')
  await page.getByLabel('Standreichhöhe beidarmig (cm)').fill('220')
  await page.getByLabel('Erreichte Höhe (cm)').fill('270')
  await save(page)
  await expect(page.getByRole('row', { name: /Blocksprung 270 cm 50 cm/ })).toBeVisible()
  await button('Korrigieren').tap()
  await page.getByLabel('Erreichte Höhe (cm)').fill('272')
  await save(page)
  await expect(page.getByRole('row', { name: /Blocksprung 270 cm 50 cm Korrigiert/ })).toBeVisible()
  await expect(page.getByRole('row', { name: /Blocksprung 272 cm 52 cm/ })).toBeVisible()
  // Aus der Mannschaft geöffnet: nur deren Spieler.
  await button('Nächster Spieler').tap()
  await expect(page.getByRole('heading', { name: 'Éva König' })).toBeVisible()
  await expect(page.getByRole('row', { name: /Blocksprung/ })).toHaveCount(0)
  await button('Nächster Spieler').tap()
  await expect(page.getByRole('heading', { name: 'Pia Beispiel' })).toBeVisible()
  await button('Zurück: P03 Testmannschaft').click()

  await button('Spieler').click()
  await button('Dubletten zusammenführen').click()
  const source = page.getByLabel('Zu archivierende Dublette')
  await source.selectOption({ value: await source.getByRole('option', { name: /Pia Beispiel/ }).getAttribute('value') as string })
  const target = page.getByLabel('Beizubehaltendes Profil')
  await target.selectOption({ value: await target.getByRole('option', { name: /Éva König/ }).getAttribute('value') as string })
  await page.getByLabel('Zusammenführung bestätigen').check()
  await save(page, 'Profile zusammenführen')
  await expect(button(/Pia Beispiel/)).toHaveCount(0)
  await button(/Éva König/).tap()
  await expect(page.getByRole('row', { name: /Blocksprung 272 cm 52 cm/ })).toBeVisible()
  await expect(page.getByText('Synchronisiert', { exact: true })).toBeVisible()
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
    await expect(tablet.getByText('Synchronisiert', { exact: true })).toBeVisible()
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
