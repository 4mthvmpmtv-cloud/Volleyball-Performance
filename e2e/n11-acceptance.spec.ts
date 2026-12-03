import { expect, test, type Page } from '@playwright/test'

const testClub = '10000000-0000-4000-8000-000000000001'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off' })

async function authorize(page: Page) {
  await page.getByLabel('Testvereins-ID').fill(testClub)
  await page.getByLabel('Verwaltungsschlüssel').fill('A'.repeat(43))
  await page.getByRole('button', { name: 'Gerät autorisieren' }).click()
  await expect(page.getByText('Gerät wurde autorisiert.')).toBeVisible()
  await expect(page.getByLabel('Verwaltungsschlüssel')).toHaveValue('')
  const snapshot = page.getByRole('region', { name: 'Dieses Gerät' })
  await expect(snapshot.getByText('Autorisiert', { exact: true })).toBeVisible()
  return snapshot.locator('code').first().innerText()
}

test('the panel completes manual N11 acceptance across phone and tablet viewports', async ({ browser, page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('link', { name: 'N11-Prüfbereich öffnen' }).click()
  await expect(page.getByRole('heading', { name: 'N11-Prüfbereich' })).toBeVisible()
  await expect(page.getByText('Keine gültige Freigabe')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)

  await page.getByLabel('Testvereins-ID').fill(testClub)
  await page.getByLabel('Verwaltungsschlüssel').fill('X'.repeat(43))
  await page.getByRole('button', { name: 'Gerät autorisieren' }).click()
  await expect(page.getByRole('alert')).toHaveText('Testvereins-ID oder Verwaltungsschlüssel wurde abgewiesen.')
  const phoneId = await authorize(page)
  expect(phoneId).toMatch(/^[a-f0-9-]{36}$/)
  await page.getByRole('button', { name: 'Sitzung erneuern' }).click()
  await expect(page.getByText('Sitzung wurde erneuert.')).toBeVisible()
  await expect(page.getByRole('region', { name: 'Dieses Gerät' }).getByText(phoneId)).toBeVisible()

  const tabletContext = await browser.newContext({
    baseURL: 'http://127.0.0.1:4173', viewport: { width: 1180, height: 820 },
    isMobile: true, hasTouch: true,
  })
  try {
    const tablet = await tabletContext.newPage()
    await tablet.goto('/?n11=1')
    const tabletId = await authorize(tablet)
    expect(tabletId).not.toBe(phoneId)
    expect(await tablet.evaluate(() => document.documentElement.scrollWidth)).toBe(1180)

    await tabletContext.setOffline(true)
    await expect(tablet.getByText('Derzeit nicht prüfbar', { exact: true }).first()).toBeVisible()
    await expect(tablet.getByRole('heading', { name: 'Autorisierte Geräte des Testvereins' })).toHaveCount(0)

    await page.getByRole('button', { name: 'Status prüfen' }).click()
    await page.getByRole('button', { name: `Gerät ${tabletId} widerrufen` }).click()
    await page.getByRole('button', { name: 'Widerruf bestätigen' }).click()
    await expect(page.getByText('Gerätefreigabe wurde widerrufen.')).toBeVisible()
    await expect(page.getByRole('button', { name: `Gerät ${tabletId} widerrufen` })).toHaveCount(0)

    await tabletContext.setOffline(false)
    await expect(tablet.getByText('Keine gültige Freigabe')).toBeVisible()
    await expect(page.getByRole('region', { name: 'Dieses Gerät' }).getByText(phoneId)).toBeVisible()

    await page.getByRole('button', { name: 'Eigenes Gerät abmelden' }).click()
    await expect(page.getByText('Eigenes Gerät wurde abgemeldet.')).toBeVisible()
    await expect(page.getByText('Keine gültige Freigabe')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Autorisierte Geräte des Testvereins' })).toHaveCount(0)
  } finally {
    await tabletContext.close()
  }
})
