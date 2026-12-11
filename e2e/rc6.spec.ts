import { expect, test, type Page } from '@playwright/test'

/** RC.6: Visuelle Feinabstimmung. Prüft Werte der Materialebene, keine Pixelvergleiche. */
const alpha = (color: string) => {
  const m = color.match(/\(([^)]+)\)/)
  if (!m) return color === 'transparent' ? 0 : 1
  const parts = m[1].split(/[ ,/]+/).filter(Boolean)
  const count = color.startsWith('color(') ? 4 : 3
  return parts.length > count ? Number(parts[count]) : 1
}

test('performance rings have a transparent inner fill and no outer shadow', async ({ page }) => {
  await page.goto('/#app/dashboard')
  await expect(page.locator('.vp-card').first()).toBeVisible()
  const result = await page.evaluate(() => {
    const probe = document.createElement('span')
    probe.className = 'vp-gauge'
    document.body.append(probe)
    const style = getComputedStyle(probe)
    const out = { background: style.backgroundColor, image: style.backgroundImage, shadow: style.boxShadow }
    probe.remove()
    return out
  })
  expect(result.image).toBe('none')
  expect(alpha(result.background)).toBeLessThanOrEqual(0.12)
  expect(result.shadow).not.toMatch(/^rgba?\([^)]*\) 0px [1-9]/)
})

test('nested cards stay lightly tinted and carry no own shadow', async ({ page }) => {
  await page.goto('/#app/dashboard')
  await expect(page.locator('.vp-card').first()).toBeVisible()
  const nested = await page.evaluate(() => {
    const outer = document.createElement('div'); outer.className = 'vp-card'
    const inner = document.createElement('div'); inner.className = 'vp-card'
    outer.append(inner); document.body.append(outer)
    const style = getComputedStyle(inner)
    const out = { image: style.backgroundImage, shadow: style.boxShadow }
    outer.remove()
    return out
  })
  expect(nested.image).toBe('none')
  expect(nested.shadow.replace(/color\([^)]*\)|rgba?\([^)]*\)/g, '').split(/\s*,\s*/).filter((layer) => layer.trim() && !layer.includes('inset'))).toEqual([])
})

for (const theme of ['light', 'dark']) {
  test(`live surfaces are translucent in ${theme} mode`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('vp.test.appearance.v1', JSON.stringify({ version: 1, theme: t })), theme)
    await page.goto('/#app/dashboard')
    await expect(page.locator('.vp-card').first()).toBeVisible()
    const values = await page.evaluate(() => {
      const host = document.createElement('div'); host.className = 'vp-live'
      host.innerHTML = '<div class="vp-pane"></div><div class="vp-court"><div class="vp-floor"><div class="vp-player"></div></div></div>'
      document.body.append(host)
      const out = {
        player: getComputedStyle(host.querySelector('.vp-player')!).backgroundImage,
        court: getComputedStyle(host.querySelector('.vp-court')!).backgroundImage,
        pane: getComputedStyle(host.querySelector('.vp-pane')!).backgroundImage,
      }
      host.remove()
      return out
    })
    for (const image of Object.values(values)) {
      for (const m of image.matchAll(/rgba\(([^)]+)\)/g)) {
        const a = Number(m[1].split(/[ ,/]+/)[3] ?? 1)
        expect(a).toBeLessThanOrEqual(0.7)
      }
    }
  })
}

test('three glass intensities stay distinguishable and more transparent than rc.5', async ({ page }) => {
  const before = { dark: [92, 66, 35], light: [92, 72, 48] } // rc.5: Deckkraft in Prozent (dezent, ausgewogen, intensiv)
  for (const theme of ['dark', 'light'] as const) {
    const tints: number[] = []
    for (const glass of ['subtle', 'standard', 'strong'] as const) {
      await page.addInitScript(([k, v]) => localStorage.setItem(k, v), ['vp.test.appearance.v1', JSON.stringify({ theme, glass, scene: 'attack' })])
      await page.goto('/#app/dashboard')
      await page.reload()
      await expect(page.locator('html')).toHaveAttribute('data-glass', glass)
      tints.push(await page.evaluate(() => {
        const probe = document.createElement('div')
        probe.style.cssText = 'position:absolute;visibility:hidden;background-color:var(--glass-tint)'
        document.querySelector('.vp-card')!.append(probe)
        const bg = getComputedStyle(probe).backgroundColor
        probe.remove()
        const m = bg.match(/\(([^)]+)\)/)
        const parts = m ? m[1].split(/[ ,/]+/).filter(Boolean) : []
        const index = bg.startsWith('color(') ? 4 : 3
        return Math.round(Number(parts.length > index ? parts[index] : 1) * 100)
      }))
    }
    expect(tints[0], theme).toBeGreaterThan(tints[1] + 8)
    expect(tints[1], theme).toBeGreaterThan(tints[2] + 8)
    tints.forEach((t, i) => expect(t, theme).toBeLessThanOrEqual(before[theme][i] - 10))
  }
})
