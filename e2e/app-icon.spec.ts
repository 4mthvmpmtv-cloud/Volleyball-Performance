import { expect, test } from '@playwright/test'

/** Liest Breite und Höhe aus dem PNG-Kopf. */
const dimensions = (body: Buffer) => ({ width: body.readUInt32BE(16), height: body.readUInt32BE(20), signature: body.subarray(1, 4).toString() })

const files = [
  { path: '/icons/v2/icon-192.png', size: 192 },
  { path: '/icons/v2/icon-512.png', size: 512 },
  { path: '/icons/v2/apple-touch-icon.png', size: 180 },
  { path: '/icons/v2/favicon-32.png', size: 32 },
]

test('serves the app icons with the right type and size and references them consistently', async ({ page, request }) => {
  await page.goto('/')
  for (const { path, size } of files) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    expect(response.headers()['content-type'], path).toBe('image/png')
    expect(dimensions(await response.body()), path).toEqual({ width: size, height: size, signature: 'PNG' })
  }

  // HTML: genau ein Favicon und ein Apple-Symbol, kein veralteter Verweis.
  const links = await page.locator('head link[rel~="icon"], head link[rel="apple-touch-icon"]').evaluateAll(list =>
    list.map(link => [link.getAttribute('rel'), link.getAttribute('type'), link.getAttribute('sizes'), link.getAttribute('href')]))
  // Das Apple-Symbol ist eingebettet (kein Nachladen hinter Zugangsschutz) und gleicht der Datei.
  const apple = links[1][3]!
  expect(apple.startsWith('data:image/png;base64,')).toBe(true)
  const file = Buffer.from(await (await request.get('/icons/v2/apple-touch-icon.png')).body())
  expect(Buffer.from(apple.slice('data:image/png;base64,'.length), 'base64').equals(file)).toBe(true)
  expect(links).toEqual([
    ['icon', 'image/png', '32x32', '/icons/v2/favicon-32.png'],
    ['apple-touch-icon', null, '180x180', apple],
  ])
  expect(await page.locator('head link[rel="manifest"]').getAttribute('href')).toBe('/manifest.webmanifest')

  // Manifest: nur PNG, Zweck „any“, Kennung, Startadresse und Umfang unverändert.
  const manifest = await (await request.get('/manifest.webmanifest')).json()
  expect(manifest).toMatchObject({ id: '/volleyball-performance-test/', name: 'Volleyball Performance Test', start_url: '/', scope: '/', display: 'standalone' })
  expect(manifest.icons).toEqual([
    { src: '/icons/v2/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icons/v2/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  ])
  for (const old of ['/favicon.svg', '/icons/app-192.svg', '/icons/app-512.svg']) {
    const response = await request.get(old)
    expect(response.headers()['content-type'] ?? '', old).not.toMatch(/image\//)
  }
})

test('precaches the new icons for offline use and drops the old ones', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'Service-Worker-Cache wird in Chromium geprüft')
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)
  const cached = await page.evaluate(async () => {
    const urls: string[] = []
    for (const key of await caches.keys()) for (const entry of await (await caches.open(key)).keys()) urls.push(new URL(entry.url).pathname)
    return urls
  })
  for (const { path } of files) expect(cached, path).toContain(path)
  expect(cached.filter(path => /app-(192|512)\.svg|favicon\.svg/.test(path))).toEqual([])
  await context.setOffline(true)
  const offline = await page.evaluate(async () => (await fetch('/icons/v2/apple-touch-icon.png')).status)
  expect(offline).toBe(200)
})
