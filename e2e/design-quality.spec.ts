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
        .locator('button, .vp-choice label, .vp-form-row input, .vp-check')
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
        localStorage.setItem('vp.test.appearance.v1', JSON.stringify({ theme, accent, glass: 'strong' }))
      }, { theme, accent })
      await page.reload()
      const current = page.getByRole('link', { name: 'Dashboard', exact: true })
      await expect(current).toHaveAttribute('aria-current', 'page')
      await page.keyboard.press('Tab')
      await expect(current).toBeFocused()

      const ratios = await current.evaluate((element) => {
        const canvas = document.createElement('canvas').getContext('2d')!
        function luminance(css: string) {
          canvas.clearRect(0, 0, 1, 1)
          canvas.fillStyle = css
          canvas.fillRect(0, 0, 1, 1)
          const [red, green, blue] = Array.from(canvas.getImageData(0, 0, 1, 1).data, (channel) => {
            const srgb = channel / 255
            return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
          })
          return 0.2126 * red + 0.7152 * green + 0.0722 * blue
        }
        function contrast(color: string, backgrounds: string[]) {
          const foreground = luminance(color)
          return Math.min(...backgrounds.map((background) => {
            const back = luminance(background)
            return (Math.max(foreground, back) + 0.05) / (Math.min(foreground, back) + 0.05)
          }))
        }

        const style = getComputedStyle(element)
        const tokens = getComputedStyle(document.documentElement)
        const backdropBounds = ['--bg', '--atmosphere'].map((token) => tokens.getPropertyValue(token).trim())
        // The translucent rail is a blend of its surface and the backdrop.
        const railBounds = [...backdropBounds, tokens.getPropertyValue('--surface').trim()]
        const selectionBounds = style.backgroundImage.match(/color\(srgb [^)]+\)|rgba?\([^)]+\)/g) ?? []
        const indicator = getComputedStyle(element, '::before').backgroundColor
        const title = getComputedStyle(document.querySelector('.vp-eyebrow')!).color
        return {
          title: contrast(title, backdropBounds),
          selectionText: contrast(style.color, selectionBounds),
          selectionStroke: contrast(indicator, [...selectionBounds, ...railBounds]),
          focusStroke: contrast(style.outlineColor, railBounds),
          selectedStrokePainted: style.boxShadow.includes(indicator),
          focusVisible: element.matches(':focus-visible') && style.outlineStyle === 'solid',
          selectionStops: selectionBounds.length,
        }
      })
      const scenario = `${theme} ${accent}: ${JSON.stringify(ratios)}`
      console.log(scenario)
      expect(ratios.selectionStops, scenario).toBe(2)
      expect(ratios.selectedStrokePainted, scenario).toBe(true)
      expect(ratios.focusVisible, scenario).toBe(true)
      expect(ratios.title, scenario).toBeGreaterThanOrEqual(4.5)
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
