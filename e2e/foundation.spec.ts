import { expect, test } from '@playwright/test'

test('shows the isolated development foundation', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Volleyball-Performance/i })).toBeVisible()
  await expect(page.getByText('ENTWICKLUNGSUMGEBUNG')).toBeVisible()
  await expect(page.getByText('Lokale Datengrundlage')).toBeVisible()
})

test('installs the test app shell and reopens it offline without caching API responses', async ({ context, page }) => {
  await page.goto('/')
  const manifestResponse = await page.request.get('/manifest.webmanifest')
  expect(manifestResponse.ok()).toBe(true)
  expect(await manifestResponse.json()).toMatchObject({
    id: '/volleyball-performance-test/',
    name: 'Volleyball Performance Test',
    start_url: '/',
    scope: '/',
    display: 'standalone',
  })

  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)
  await context.setOffline(true)
  await expect(page.getByText('Offline', { exact: true })).toBeVisible()
  await page.close()

  const reopened = await context.newPage()
  await reopened.goto('/')
  await expect(reopened.getByRole('heading', { name: /Volleyball-Performance/i })).toBeVisible()
  await expect(reopened.getByText('Offline', { exact: true })).toBeVisible()
  await expect(reopened.getByText('Gerätefreigabe derzeit nicht prüfbar')).toBeVisible()
  await expect(reopened.evaluate(async () => {
    const keys = await caches.keys()
    const cacheEntries = await Promise.all(keys.map(async (key) => (await caches.open(key)).keys()))
    return cacheEntries.flat().some((entry) => new URL(entry.url).pathname.startsWith('/api/'))
  })).resolves.toBe(false)
  const apiPage = await context.newPage()
  await expect(apiPage.goto('/api/session')).rejects.toThrow()
})

for (const viewport of [
  { width: 1180, height: 820 },
  { width: 390, height: 844 },
  { width: 320, height: 568 },
  { width: 1440, height: 900 },
]) {
  test(`keeps the foundation within a ${viewport.width}×${viewport.height} viewport`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.getByRole('heading', { name: /Volleyball-Performance/i })).toBeVisible()
    await expect(page.getByText('Geschützter Vereinszugang')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width)
  })
}

test('rechecks the device grant on reconnect', async ({ context, page }) => {
  let revoked = false
  await page.route('**/api/session*', async (route) => {
    await route.fulfill(revoked ? { status: 401 } : {
      json: {
        organizationId: 'test-org',
        deviceId: 'test-device',
        expiresAt: new Date(Date.now() + 60_000).toISOString(),
      },
    })
  })

  await page.goto('/')
  await expect(page.getByText('Gerät online freigegeben')).toBeVisible()
  await context.setOffline(true)
  await expect(page.getByText('Gerätefreigabe derzeit nicht prüfbar')).toBeVisible()
  revoked = true
  await context.setOffline(false)
  await expect(page.getByText('Gerät ohne gültige Freigabe')).toBeVisible()
})
