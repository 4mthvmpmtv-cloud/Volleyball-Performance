import { expect, test, type Page } from '@playwright/test'

const organizationId = '10000000-0000-4000-8000-000000000001'
const sessionCookie = '__Host-vp_session'
const proofCookie = '__Host-vp_device'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off' })

async function authorize(page: Page) {
  await page.goto('/')
  await expect(page.getByText('Gerät ohne gültige Freigabe')).toBeVisible()
  // Das Dashboard prüft die Freigabe auch nachgeladen; erst danach Cookies verändern.
  await page.waitForLoadState('networkidle')
  const grant = await page.evaluate(async (id) => {
    const response = await fetch('/api/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ organizationId: id, accessKey: 'A'.repeat(43) }),
    })
    return { status: response.status, grant: await response.json() as { deviceId: string } }
  }, organizationId)
  expect(grant.status).toBe(201)
  return grant.grant.deviceId
}

async function currentDevice(page: Page) {
  return page.evaluate(async () => {
    const response = await fetch('/api/session')
    if (!response.ok) return { status: response.status }
    const session = await response.json() as { deviceId: string; organizationId: string }
    return { status: response.status, deviceId: session.deviceId, organizationId: session.organizationId }
  })
}

test('renews an expired cookie once across tabs and keeps private cookies and device identity', async ({ context, page }) => {
  const deviceId = await authorize(page)
  const cookies = await context.cookies()
  for (const name of [sessionCookie, proofCookie]) {
    expect(cookies.find((cookie) => cookie.name === name)).toMatchObject({
      httpOnly: true, secure: true, sameSite: 'Strict', domain: '127.0.0.1', path: '/',
    })
  }
  expect(await page.evaluate(() => document.cookie.includes('__Host-vp_'))).toBe(false)
  const originalProofExpires = cookies.find(({ name }) => name === proofCookie)!.expires
  const originalSessionExpires = cookies.find(({ name }) => name === sessionCookie)!.expires
  expect(originalSessionExpires).toBeLessThan(originalProofExpires)
  expect(originalSessionExpires - Date.now() / 1000).toBeLessThanOrEqual(24 * 60 * 60)

  let renewals = 0
  context.on('request', (request) => {
    if (new URL(request.url()).searchParams.get('renew') === '1') renewals++
  })
  await context.clearCookies({ name: sessionCookie })
  const otherTab = await context.newPage()
  await Promise.all([page.reload(), otherTab.goto('/')])
  for (const tab of [page, otherTab]) {
    await expect(tab.getByText('Gerät online freigegeben')).toBeVisible()
    expect(await currentDevice(tab)).toEqual({ status: 200, organizationId, deviceId })
  }
  expect(renewals).toBe(1)
})

test('recovers after a renewal response is lost, then rejects revoked proof after reconnect', async ({ browser, context, page }) => {
  const deviceId = await authorize(page)
  await context.clearCookies({ name: sessionCookie })
  await page.route('**/api/session?renew=1', async (route) => {
    const response = await route.fetch()
    expect(response.status()).toBe(200)
    await route.abort()
  }, { times: 1 })
  const lostRenewal = page.waitForEvent('requestfailed', (request) => request.url().endsWith('?renew=1'))
  await page.reload()
  await lostRenewal
  await expect(page.getByText('Gerätefreigabe derzeit nicht prüfbar')).toBeVisible()
  expect((await context.cookies()).some(({ name }) => name === proofCookie)).toBe(true)

  await context.clearCookies({ name: sessionCookie })
  await page.reload()
  await expect(page.getByText('Gerät online freigegeben')).toBeVisible()
  expect(await currentDevice(page)).toEqual({ status: 200, organizationId, deviceId })

  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await context.setOffline(true)
  await page.close()
  const reopened = await context.newPage()
  await reopened.goto('/')
  await expect(reopened.getByText('Offline', { exact: true })).toBeVisible()
  await expect(reopened.getByText('Gerätefreigabe derzeit nicht prüfbar')).toBeVisible()

  const otherContext = await browser.newContext({ baseURL: 'http://127.0.0.1:4173' })
  try {
    const administrator = await otherContext.newPage()
    await authorize(administrator)
    expect(await administrator.evaluate(async (id) => (await fetch('/api/session?deviceId=' + id, {
      method: 'DELETE',
    })).status, deviceId)).toBe(204)
    await context.setOffline(false)
    await expect(reopened.getByText('Gerät ohne gültige Freigabe')).toBeVisible()
    expect(await currentDevice(reopened)).toEqual({ status: 401 })
    expect((await currentDevice(administrator)).status).toBe(200)
  } finally {
    await otherContext.close()
  }
})
