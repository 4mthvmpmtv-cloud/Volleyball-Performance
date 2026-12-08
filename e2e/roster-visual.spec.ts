import { expect, test } from '@playwright/test'
import { emptyRoster, type Roster } from '../src/features/teams/model'

const teamId = '10000000-0000-4000-8000-000000000011'
const seasonId = '10000000-0000-4000-8000-000000000012'
const playerId = '10000000-0000-4000-8000-000000000013'
const document: Roster = {
  ...emptyRoster,
  teams: [{ id: teamId, name: 'Nord', system: '5–1', goal: '', archived: false }],
  seasons: [{ id: seasonId, name: '2026/27', starts: '', ends: '', archived: false }],
  players: [{ id: playerId, firstName: 'Probe', lastName: 'Netz', displayName: '', gender: '',
    primary: 'AA', secondary: 'L', status: 'active', mergedInto: null, photo: '' }],
  memberships: [{ id: '10000000-0000-4000-8000-000000000014', playerId, teamId, seasonId, jersey: '07', active: true }],
  measurements: [{ id: '10000000-0000-4000-8000-000000000015', playerId, date: '2026-12-05', kind: 'block',
    reached: 270, standingTwo: 220, standingOne: null, basis: 'two', height: null, weight: null, corrects: null }],
}

test.use({ hasTouch: true, reducedMotion: 'reduce', serviceWorkers: 'block' })
for (const [theme, width, height] of [['light', 1194, 834], ['dark', 390, 844]] as const) {
  test('S12/S13 touch layout at ' + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ colorScheme: theme })
    await page.addInitScript(theme => localStorage.setItem('vp.test.appearance.v1', JSON.stringify({ theme })), theme)
    const session = { organizationId: '10000000-0000-4000-8000-000000000001', deviceId: '10000000-0000-4000-8000-000000000002' }
    await page.route('**/api/session', route => route.fulfill({ json: { ...session, expiresAt: '2099-01-01T00:00:00Z' } }))
    await page.route('**/api/roster', route => route.fulfill({ json: { ...session, organizationName: 'Verein Nord', revision: 1, document } }))
    await page.goto('/#app/team')
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
    await page.getByRole('button', { name: 'Nord öffnen' }).tap()
    const person = page.getByRole('button', { name: /Probe Netz.*Nr/ })
    await expect(person).toBeVisible()
    expect(await person.evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44)
    await expect.soft(page.locator('.vp-team-roster')).toHaveScreenshot('s12-' + width + '.png', { maxDiffPixelRatio: 0.015 })
    await info.attach('S12-' + width, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' })
    await person.tap()
    await expect(page.getByRole('row', { name: /Blocksprung 270 cm 50 cm/ })).toBeVisible()
    const reach = page.getByRole('heading', { name: 'Reichhöhen', exact: true }).locator('..')
    await expect.soft(reach).toHaveScreenshot('s13-' + width + '.png', { maxDiffPixelRatio: 0.015 })
    await info.attach('S13-' + width, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' })
    expect(await page.evaluate(() => window.document.documentElement.scrollWidth)).toBe(width)
  })
}
