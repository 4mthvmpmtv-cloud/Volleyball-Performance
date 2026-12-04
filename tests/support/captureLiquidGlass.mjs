import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from '@playwright/test'

const [baseUrl = 'http://127.0.0.1:4272', output = 'test-results/liquid-glass-v3', matrix = 'all'] = process.argv.slice(2)
const devices = {
  iphone: { width: 390, height: 844 },
  ipad: { width: 1194, height: 834 },
}
const themes = { hell: 'light', dunkel: 'dark' }
const levels = { dezent: 'subtle', ausgewogen: 'standard', intensiv: 'strong' }

await mkdir(output, { recursive: true })
const browser = await chromium.launch()
try {
  for (const [device, viewport] of Object.entries(devices)) {
    for (const [mode, theme] of Object.entries(themes)) {
      for (const [level, glass] of Object.entries(levels)) {
        if (matrix === 'intensiv' && level !== 'intensiv') continue
        const phone = device === 'iphone'
        const page = await browser.newPage({ viewport, hasTouch: phone, isMobile: phone, reducedMotion: 'reduce' })
        try {
          await page.addInitScript(({ theme, glass }) => {
            localStorage.setItem('vp.test.appearance.v1', JSON.stringify({
              theme, glass, scene: 'floor', backgroundBlur: 2, backgroundDim: 8,
            }))
          }, { theme, glass })
          await page.goto(new URL('/#design/dashboard', baseUrl).href)
          await page.getByRole('heading', { name: 'Teamperformance', exact: true }).waitFor()
          await page.locator('.vp-app > .vp-backdrop img').evaluateAll(images =>
            Promise.all(images.map(image => image.decode())))
          if (device === 'ipad' && theme === 'dark' && glass === 'strong') {
            await page.getByRole('navigation').getByRole('button', { name: 'Darstellung' }).click()
            await page.getByRole('dialog', { name: 'Darstellung' }).waitFor()
          }
          await page.screenshot({
            path: path.join(output, `${device}-${mode}-${level}.jpg`),
            type: 'jpeg', quality: 92, animations: 'disabled', scale: 'css',
          })
        } finally {
          await page.close()
        }
      }
    }
  }
} finally {
  await browser.close()
}
