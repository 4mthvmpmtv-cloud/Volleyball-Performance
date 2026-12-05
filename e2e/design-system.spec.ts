import { expect, test, type Page } from '@playwright/test'
import { fileURLToPath } from 'node:url'

const snapshotStyle = fileURLToPath(new URL('./design-snapshot.css', import.meta.url))

async function openAppearance(page: Page) {
  await page.getByRole('link', { name: 'Mehr', exact: true }).click()
  await page.getByRole('main').getByRole('button', { name: 'Darstellung' }).click()
  return page.getByRole('dialog', { name: 'Darstellung' })
}

test('appearance persists offline, follows the system, validates colors and restores focus', async ({page, context}) => {
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'})
  await page.goto('/')
  const dialog = await openAppearance(page)
  await dialog.getByLabel('Automatisch').check()
  await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'})
  await expect(page.locator('html')).toHaveAttribute('data-theme','light')
  await dialog.getByLabel('Intensiv').check()
  await dialog.getByLabel('Individuelle HEX-Farbe').fill('ungueltig')
  await dialog.getByRole('button',{name:'Anwenden'}).click()
  await expect(dialog.getByRole('alert')).toBeVisible()
  await dialog.getByLabel('Individuelle HEX-Farbe').fill('#EF5980')
  await dialog.getByRole('button',{name:'Anwenden'}).click()
  await dialog.getByLabel('Bewegung reduzieren').check()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(page.getByRole('main').getByRole('button',{name:'Darstellung'})).toBeFocused()
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true)
  await context.setOffline(true)
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-glass','strong')
  await expect(page.locator('html')).toHaveAttribute('data-reduce-motion','true')
  expect(await page.locator('html').evaluate(el => el.style.getPropertyValue('--club'))).toBe('#EF5980')
})

test('navigates all five preview areas, enters and leaves the live shell, and supports touch',async({browser})=>{
 const context = await browser.newContext({viewport:{width:390,height:844},hasTouch:true,baseURL:'http://127.0.0.1:4173'})
 try {
  const page=await context.newPage()
  await page.goto('/#design/dashboard')
  const nav=page.getByRole('navigation')
  await expect(nav.getByRole('link')).toHaveCount(5)
  await nav.getByRole('link',{name:'Spielbetrieb'}).tap()
  await page.getByRole('link',{name:'Fokusansicht öffnen'}).tap()
  await expect(nav).toHaveCount(0)
  await page.getByRole('link',{name:'Spielbetrieb'}).tap()
  for(const name of ['Analyse','Mannschaft','Mehr','Dashboard']){
    await nav.getByRole('link',{name}).tap()
    await expect(page.getByRole('heading',{level:1,name,exact:true})).toBeVisible()
  }
  await page.setViewportSize({width:1024,height:768})
  await expect.poll(async()=> (await nav.boundingBox())!.width).toBeLessThan(100)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(1024)
 } finally { await context.close() }
})

for (const [theme,glass,width,height] of [
  ['dark','standard',1194,834],['light','strong',390,844],['dark','subtle',1024,768],
] as const) {
 test('visual components '+theme+' '+glass,async({page},testInfo)=>{
   await page.setViewportSize({width,height})
   await page.emulateMedia({reducedMotion:'reduce'})
   await page.addInitScript(({theme,glass})=>{
     localStorage.setItem('vp.test.appearance.v1',JSON.stringify({theme,glass,scene:'neutral'}))
   },{theme,glass})
   await page.goto('/#design/dashboard')
   const card=page.getByRole('heading',{name:'Teamperformance'}).locator('..')
   await expect(card).toBeVisible()
   // Text rendering varies across Linux runners. Check the ring geometry, glass, active colors and spacing.
   await expect.soft(card).toHaveScreenshot('performance-'+theme+'-'+glass+'.png',{
     animations:'disabled',mask:[card.locator('h2'),card.locator('.vp-ring strong')],
     maxDiffPixelRatio:0.015,
   })
   const navigation = page.getByRole('navigation')
   await expect.soft(navigation).toHaveScreenshot('navigation-'+theme+'-'+glass+'.png',{
     animations:'disabled',stylePath:snapshotStyle,maxDiffPixelRatio:0.015,
   })
   const image = testInfo.outputPath('dashboard.png')
   await page.screenshot({path:image,fullPage:true})
   await testInfo.attach('Dashboard '+theme+' '+glass,{path:image,contentType:'image/png'})
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
 })
}

test('visual material comparison in light and dark', async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#design/material')
  await expect(page.locator('.vp-material-stage img')).toHaveCount(6)
  await page.locator('.vp-material-stage img').evaluateAll(images =>
    Promise.all(images.map(image => (image as HTMLImageElement).decode())))
  for (const theme of ['light', 'dark']) {
    const swatches = page.locator(`#vp-material-${theme} + .vp-material-grid`)
    await expect(swatches.locator('.vp-material-stage')).toHaveCount(3)
    await expect.soft(swatches).toHaveScreenshot(`material-${theme}.png`, {
      animations: 'disabled',
      stylePath: snapshotStyle,
      threshold: 0.07,
      maxDiffPixelRatio: 0.015,
    })
  }
})
