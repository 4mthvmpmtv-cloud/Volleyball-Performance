import { expect, test, type Page } from '@playwright/test'

test.use({ hasTouch: true, reducedMotion: 'reduce' })

const scenes = ['Volleyball am Hallenboden', 'Beleuchtete Halle', 'Angriff am Netz', 'Nationalmannschaft', 'Volleyballhalle', 'Volleyballtraining']

async function openSettings(page: Page) {
  await page.getByRole('navigation').getByRole('button', { name: 'Einstellungen' }).tap()
  return page.getByRole('dialog', { name: 'Einstellungen' })
}

/** Breite von Fenster, Inhalt und Seite; alle Überstände müssen null sein. */
const overflow = (page: Page) => page.evaluate(() => {
  const dialog = document.querySelector('dialog')!
  const body = dialog.querySelector('.vp-dialog-body')!
  const box = dialog.getBoundingClientRect()
  body.scrollLeft = 200
  dialog.scrollLeft = 200
  return {
    content: body.scrollWidth - body.clientWidth, moved: body.scrollLeft + dialog.scrollLeft,
    outside: Math.max(0, -box.left, box.right - window.innerWidth, -box.top, box.bottom - window.innerHeight),
    offCenter: Math.round(Math.abs(box.left - (window.innerWidth - box.right))),
  }
})

for (const [width, height] of [[390, 844], [320, 568], [1180, 820]] as const) {
  test(`keeps the settings window fixed at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/#app/dashboard')
    await expect(page.getByText('Geschützter Vereinszugang')).toBeVisible()
    // Feste Zusatzhöhe, damit nachladende Inhalte die Scrollposition nicht verschieben.
    await page.evaluate(() => {
      const spacer = document.body.appendChild(document.createElement('div'))
      spacer.style.height = '1500px'
      window.scrollTo(0, 600)
    })
    const before = await page.evaluate(() => window.scrollY)
    expect(before).toBe(600)
    const dialog = await openSettings(page)
    await expect(dialog).toBeVisible()
    expect(await overflow(page)).toEqual({ content: 0, moved: 0, outside: 0, offCenter: 0 })
    // Nur der Inhalt scrollt, Überschrift und Schließen bleiben sichtbar.
    // Der Vereinszugang lädt seinen Status nach dem Öffnen; bis dahin kann sich die Höhe noch ändern.
    await expect(async () => {
      await dialog.locator('.vp-dialog-body').evaluate(body => { body.scrollTop = body.scrollHeight })
      await expect(dialog.getByRole('heading', { name: 'Einstellungen' })).toBeInViewport({ timeout: 500 })
      await expect(dialog.getByRole('button', { name: 'Fertig' })).toBeInViewport({ timeout: 500 })
      await expect(dialog.getByRole('heading', { name: 'Installation auf iPad und iPhone' })).toBeInViewport({ timeout: 500 })
    }).toPass({ timeout: 10_000 })
    await expect(page.locator('html')).toHaveCSS('overflow', 'hidden')
    await dialog.getByRole('button', { name: 'Fertig' }).tap()
    expect(await page.evaluate(() => window.scrollY)).toBe(before)
  })
}

test('selects, adjusts and restores backgrounds, also offline', async ({ page, context, browserName }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#app/dashboard')
  let dialog = await openSettings(page)
  const photo = page.locator('.vp-app > .vp-backdrop')
  for (const name of scenes) {
    const choice = dialog.getByRole('group', { name: 'Motiv' }).getByRole('button', { name })
    await choice.tap()
    await expect(choice).toHaveAttribute('aria-pressed', 'true')
    const preview = dialog.getByRole('img', { name: 'Vorschau ' + name })
    expect(await preview.evaluate(image => (image as HTMLImageElement).decode().then(() => true))).toBe(true)
    expect(await overflow(page)).toMatchObject({ content: 0, outside: 0 })
  }
  await dialog.getByRole('group', { name: 'Motiv' }).getByRole('button', { name: 'Ohne Bild' }).tap()
  await expect(photo).toHaveCount(0)
  await dialog.getByRole('group', { name: 'Motiv' }).getByRole('button', { name: 'Volleyballtraining' }).tap()
  await dialog.getByRole('slider', { name: 'Hintergrundunschärfe' }).fill('6')
  await dialog.getByRole('slider', { name: 'Abdunklung' }).fill('30')
  await dialog.getByRole('slider', { name: 'Bildausschnitt waagerecht' }).fill('20')
  await dialog.getByRole('slider', { name: 'Vergrößerung' }).fill('130')
  await dialog.getByRole('button', { name: 'Fertig' }).tap()

  const restored = async () => {
    await expect(photo).toHaveAttribute('data-scene', 'training')
    await expect(photo.locator('img')).toHaveCSS('filter', 'blur(6px)')
    await expect(photo.locator('img')).toHaveCSS('object-position', '20% 50%')
  }
  await restored()
  await page.reload()
  await restored()
  // Der Service-Worker-Test braucht Chromium; WebKit prüft Speicherung und Darstellung.
  if (browserName !== 'chromium') return
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)
  await context.setOffline(true)
  await page.reload()
  await restored()
  dialog = await openSettings(page)
  for (const name of scenes) {
    await dialog.getByRole('group', { name: 'Motiv' }).getByRole('button', { name }).tap()
    expect(await dialog.getByRole('img', { name: 'Vorschau ' + name }).evaluate(image => (image as HTMLImageElement).decode().then(() => true))).toBe(true)
  }
})

for (const width of [320, 390, 1180]) {
  test(`shows four destinations and no duplicate actions at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 820 })
    await page.goto('/#app/dashboard')
    const links = page.getByRole('navigation').getByRole('link')
    await expect(links).toHaveCount(4)
    for (const name of ['Dashboard', 'Spielbetrieb', 'Analyse', 'Teams & Spieler']) await expect(page.getByRole('link', { name, exact: true })).toBeVisible()
    // Beschriftungen bleiben einzeilig und innerhalb ihrer Schaltfläche.
    expect(await links.evaluateAll(items => items.filter(item => item.scrollWidth > item.clientWidth + 1
      || item.querySelector('span')!.getBoundingClientRect().height > 20).map(item => item.textContent))).toEqual([])
    await expect(page.getByText(/Schnellstart|Designvorschau|Geräteeinstellungen/)).toHaveCount(0)
    await page.goto('/#app/more')
    await expect(page.getByRole('heading', { level: 1, name: 'Volleyball-Performance' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  })
}
