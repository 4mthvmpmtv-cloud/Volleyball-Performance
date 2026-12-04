import { expect, test } from '@playwright/test'

const viewports = [
  { width: 320, height: 844 },
  { width: 390, height: 844 },
  { width: 1024, height: 768 },
  { width: 1194, height: 834 },
]

for (const viewport of viewports) {
  test(`keeps the KPI grid and fills the trend row at ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/#design/dashboard')
    const performance = page.locator('.vp-performance')
    await expect(performance).toBeVisible()

    const grid = await page.locator('.vp-bento').evaluate((element) => {
      const [performance, wins, matches, contacts, trend, team] = Array.from(element.children)
      const heading = performance.querySelector('h2')!
      const labels = Array.from(heading.childNodes)
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((text) => {
          const range = document.createRange()
          range.selectNodeContents(text)
          return range.getClientRects().length
        })
      return {
        headingFits: heading.scrollWidth <= heading.clientWidth,
        labelFragments: labels,
        performance: performance.getBoundingClientRect().toJSON(),
        wins: wins.getBoundingClientRect().toJSON(),
        matches: matches.getBoundingClientRect().toJSON(),
        contacts: contacts.getBoundingClientRect().toJSON(),
        trend: trend.getBoundingClientRect().toJSON(),
        team: team.getBoundingClientRect().toJSON(),
        bounds: element.getBoundingClientRect().toJSON(),
      }
    })
    expect(grid.headingFits).toBe(true)
    expect(grid.labelFragments).toEqual([1, 1])
    expect(grid.performance.top).toBe(grid.wins.top)
    expect(grid.matches.top).toBe(grid.contacts.top)
    if (viewport.width < 1024) {
      expect(grid.matches.top).toBeGreaterThan(grid.performance.top)
      expect(grid.trend.right).toBeCloseTo(grid.bounds.right, 0)
      expect(grid.team.top).toBeGreaterThanOrEqual(grid.trend.bottom)
    } else {
      expect(grid.trend.top).toBe(grid.team.top)
      expect(grid.team.right).toBeCloseTo(grid.bounds.right, 0)
    }
    expect(grid.trend.left).toBeCloseTo(grid.bounds.left, 0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width)

    await page.getByRole('link', { name: 'Analyse', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Analyse', level: 1 })).toBeVisible()
    const trend = page.locator('.vp-trend-card')
    await expect(trend).toBeVisible()
    const analysis = await trend.boundingBox()
    const bounds = await page.locator('.vp-bento').boundingBox()
    expect(analysis!.x).toBeCloseTo(bounds!.x, 0)
    expect(analysis!.width).toBeCloseTo(bounds!.width, 0)
  })
}

for (const viewport of viewports.slice(0, 2)) {
  test.describe(`touch controls at ${viewport.width} CSS pixels`, () => {
    // Measure the settled target geometry independently of the dialog entrance transform.
    test.use({ viewport, hasTouch: true, reducedMotion: 'reduce' })

    test('keeps actionable controls at least 44 CSS pixels per axis', async ({ page }) => {
      await page.goto('/#design/dashboard')
      const links = await page.getByRole('navigation').getByRole('link').all()
      expect(links).toHaveLength(5)
      for (const link of links) {
        const box = await link.boundingBox()
        expect(box!.width).toBeGreaterThanOrEqual(44)
        expect(box!.height).toBeGreaterThanOrEqual(44)
      }

      await page.getByRole('link', { name: 'Mehr', exact: true }).tap()
      await page.getByRole('main').getByRole('button', { name: 'Darstellung' }).tap()
      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()
      const targets = await dialog
        .locator('button, .vp-choice label, .vp-form-row input, .vp-check, .vp-backdrop-options select, .vp-backdrop-options input')
        .evaluateAll((elements) => elements.map((element) => {
          const { width, height } = element.getBoundingClientRect()
          return { width, height }
        }))
      expect(targets.length).toBeGreaterThan(0)
      for (const target of targets) {
        expect(target.width).toBeGreaterThanOrEqual(44)
        expect(target.height).toBeGreaterThanOrEqual(44)
      }
    })
  })
}

test('preserves contrast of text, focus and selection with extreme custom accents', async ({ page }) => {
  await page.setViewportSize(viewports[3])
  for (const theme of ['dark', 'light']) {
    for (const accent of ['#000000', '#FFFFFF', '#41965F', '#FFFF00']) {
      await page.goto('/#design/dashboard')
      await page.evaluate(({ theme, accent }) => {
        localStorage.setItem('vp.test.appearance.v1', JSON.stringify({ theme, accent, glass: 'strong', scene: 'neutral' }))
      }, { theme, accent })
      await page.reload()
      await expect(page.locator('.vp-trend-card')).toBeVisible()
      const current = page.getByRole('link', { name: 'Dashboard', exact: true })
      await expect(current).toHaveAttribute('aria-current', 'page')
      await page.keyboard.press('Tab')
      await expect(current).toBeFocused()

      const ratios = await current.evaluate((element) => {
        const canvas = document.createElement('canvas').getContext('2d')!
        function readColor(css: string) {
          canvas.clearRect(0, 0, 1, 1)
          canvas.fillStyle = css
          canvas.fillRect(0, 0, 1, 1)
          return Array.from(canvas.getImageData(0, 0, 1, 1).data, (channel) => channel / 255)
        }
        function luminance([red, green, blue]: number[]) {
          const linear = (channel: number) => channel <= 0.04045
            ? channel / 12.92
            : ((channel + 0.055) / 1.055) ** 2.4
          return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue)
        }
        function contrast(color: string, backgrounds: number[][]) {
          const foreground = luminance(readColor(color))
          return Math.min(...backgrounds.map((background) => {
            const back = luminance(background)
            return (Math.max(foreground, back) + 0.05) / (Math.min(foreground, back) + 0.05)
          }))
        }
        function blend(foreground: number[], background: number[]) {
          const alpha = foreground[3]
          return foreground.slice(0, 3).map((value, i) => value * alpha + background[i] * (1 - alpha))
        }
        function gradientColors(style: CSSStyleDeclaration) {
          return (style.backgroundImage.match(/color\(srgb [^)]+\)|rgba?\([^)]+\)/g) ?? []).map(readColor)
        }
        function surface(style: CSSStyleDeclaration, behind: number[][]) {
          const tint = readColor(style.backgroundColor)
          const base = behind.map((color) => blend(tint, color))
          return [...base, ...gradientColors(style).flatMap((color) => base.map((back) => blend(color, back)))]
        }

        const style = getComputedStyle(element)
        const tokens = getComputedStyle(document.documentElement)
        const scene = ['--bg', '--atmosphere', '--scene-light', '--scene-depth']
          .map((token) => readColor(tokens.getPropertyValue(token).trim()))
        const rail = surface(getComputedStyle(element.closest('nav')!), ['#000', '#fff'].map(readColor))
        const stops = gradientColors(style)
        const lens = stops.flatMap((color) => rail.map((back) => blend(color, back)))
        const glint = gradientColors(getComputedStyle(element, '::after'))
        const focusedLens = [...lens, ...glint.flatMap((color) => lens.map((back) => blend(color, back)))]
        const mark = getComputedStyle(element, '::before')
        const eyebrow = getComputedStyle(document.querySelector('.vp-eyebrow')!).color
        const secondary = document.querySelector('.vp-trend-card p')!
        const card = surface(getComputedStyle(secondary.closest('.vp-card')!), scene)
        const inactive = element.parentElement!.querySelector('a:not([aria-current])')!
        return {
          title: contrast(eyebrow, scene),
          cardText: contrast(getComputedStyle(secondary).color, card),
          navText: contrast(getComputedStyle(inactive).color, rail),
          selectionText: contrast(style.color, focusedLens),
          selectionStroke: contrast(mark.backgroundColor, focusedLens),
          focusStroke: contrast(style.outlineColor, [...rail, ...scene]),
          selectedStrokePainted: mark.content !== 'none' && parseFloat(mark.width) >= 2 && parseFloat(mark.height) >= 2,
          focusVisible: element.matches(':focus-visible') && style.outlineStyle === 'solid',
          selectionStops: stops.length,
        }
      })
      const scenario = `${theme} ${accent}: ${JSON.stringify(ratios)}`
      console.log(scenario)
      expect(ratios.selectionStops, scenario).toBe(2)
      expect(ratios.selectedStrokePainted, scenario).toBe(true)
      expect(ratios.focusVisible, scenario).toBe(true)
      expect(ratios.title, scenario).toBeGreaterThanOrEqual(4.5)
      expect(ratios.cardText, scenario).toBeGreaterThanOrEqual(4.5)
      expect(ratios.navText, scenario).toBeGreaterThanOrEqual(4.5)
      expect(ratios.selectionText, scenario).toBeGreaterThanOrEqual(4.5)
      expect(ratios.focusStroke, scenario).toBeGreaterThanOrEqual(3)
      expect(ratios.selectionStroke, scenario).toBeGreaterThanOrEqual(3)
    }
  }
})

test('suppresses dialog animation with the system or device motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const open = page.getByRole('main').getByRole('button', { name: 'Darstellung', exact: true })
  const dialog = page.getByRole('dialog')
  await open.click()
  await expect(dialog).toHaveCSS('animation-name', 'vp-enter')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(dialog).toHaveCSS('animation-name', 'none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await dialog.getByLabel('Bewegung reduzieren').check()
  await expect(dialog).toHaveCSS('animation-name', 'none')
})

test('compares separate material strengths in both themes without changing saved appearance', async ({ page }) => {
  await page.setViewportSize(viewports[0])
  await page.goto('/#design/material')
  await expect(page.getByRole('heading', { name: 'Liquid Glass im Vergleich' })).toBeVisible()
  const samples = page.locator('.vp-material-sample')
  await expect(samples).toHaveCount(6)
  const appearance = await page.evaluate(() => localStorage.getItem('vp.test.appearance.v1'))
  const recipes = await samples.evaluateAll((elements) => elements.map((sample) => {
    const card = sample.querySelector('.vp-card')!
    const dock = sample.querySelector('.vp-material-dock')!
    return {
      theme: sample.getAttribute('data-theme'),
      intensity: sample.getAttribute('data-glass'),
      tint: getComputedStyle(card).backgroundColor,
      reflection: getComputedStyle(card, '::after').opacity,
      cardFilter: getComputedStyle(card).backdropFilter,
      dockFilter: getComputedStyle(dock).backdropFilter,
    }
  }))
  for (const theme of ['light', 'dark']) {
    const group = recipes.filter((recipe) => recipe.theme === theme)
    expect(group.map((recipe) => recipe.intensity)).toEqual(['subtle', 'standard', 'strong'])
    expect(new Set(group.map((recipe) => recipe.tint)).size).toBe(3)
    expect(group.map((recipe) => Number(recipe.reflection))).toEqual([0.28, 0.54, 0.88])
    expect(group.map((recipe) => recipe.cardFilter)).toEqual(['none', 'none', 'none'])
    expect(group.map((recipe) => recipe.dockFilter)).toEqual(['blur(5px)', 'blur(14px)', 'blur(24px)'])
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  expect(await page.evaluate(() => localStorage.getItem('vp.test.appearance.v1'))).toBe(appearance)

  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
  })
  await expect(samples.first().locator('.vp-material-dock')).toHaveCSS('backdrop-filter', 'none')
  await page.getByRole('link', { name: 'Dashboard', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible()
  await expect(samples).toHaveCount(0)
  await expect(page.getByRole('navigation')).toHaveCSS('border-radius', '999px')
  await expect(page.getByRole('link', { name: 'Dashboard', exact: true })).toHaveCSS('border-radius', '999px')
})

test('keeps backdrop controls local, applies photo filtering and leaves live surfaces neutral', async ({ page, context }) => {
  await page.setViewportSize(viewports[1])
  await page.goto('/#design/dashboard')
  const photo = page.locator('.vp-app > .vp-backdrop')
  await expect(photo).toHaveAttribute('data-scene', 'floor')
  await page.getByRole('link', { name: 'Mehr', exact: true }).click()
  await page.getByRole('main').getByRole('button', { name: 'Darstellung' }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('Motiv').selectOption('attack')
  await dialog.getByRole('slider', { name: 'Hintergrundunschärfe' }).fill('9')
  await dialog.getByRole('slider', { name: 'Abdunklung' }).fill('24')
  await expect(dialog.getByRole('slider', { name: 'Abdunklung' })).toHaveAttribute('aria-valuetext', '24 Prozent')
  await dialog.getByRole('button', { name: 'Fertig' }).click()

  await page.getByRole('link', { name: 'Analyse', exact: true }).click()
  await expect(photo).toHaveAttribute('data-scene', 'attack')
  await expect(photo.locator('img')).toHaveCSS('filter', 'blur(9px)')
  const veil = await photo.evaluate(element => getComputedStyle(element, '::after').backgroundImage)
  expect(veil).toContain('rgba(6, 15, 24, 0.24)')

  await page.getByRole('link', { name: 'Spielbetrieb', exact: true }).click()
  await page.getByRole('link', { name: 'Fokusansicht öffnen' }).click()
  await expect(page.getByRole('heading', { name: 'Live-Fokusansicht' })).toBeVisible()
  await expect(photo).toHaveCount(0)

  await page.goto('/#design/dashboard')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)
  await context.setOffline(true)
  await page.reload()
  await expect(photo).toHaveAttribute('data-scene', 'attack')
  await expect(photo.locator('img')).toHaveCSS('filter', 'blur(9px)')
  expect(await photo.locator('img').evaluate(image => (image as HTMLImageElement).decode().then(() => true))).toBe(true)
})
