import { expect, type Page } from '@playwright/test'

/** Erstfreigabe eines Geräts über Einstellungen → Vereinszugang (ab rc.5 nicht mehr im Bereich „Teams & Spieler“). */
export async function authorizeDevice(page: Page, organization: string, key: string) {
  await page.goto('/#app/team')
  await page.getByRole('button', { name: 'Vereinszugang in den Einstellungen öffnen' }).click()
  const dialog = page.getByRole('dialog', { name: 'Einstellungen' })
  await dialog.getByLabel('Vereins-ID').fill(organization)
  await dialog.getByLabel('Verwaltungsschlüssel').fill(key)
  await dialog.getByRole('button', { name: 'Gerät freigeben', exact: true }).click()
  try { await expect(dialog.getByText('Dieses Gerät ist freigegeben für')).toBeVisible() }
  catch (error) {
    const state = await dialog.locator('.vp-club-access').innerText().catch(() => '(nicht lesbar)')
    throw new Error('Vereinszugang nach der Freigabe: ' + state.replace(/\s+/g, ' ') + '\n' + String(error))
  }
  await dialog.getByRole('button', { name: 'Fertig' }).click()
  await expect(dialog).toHaveCount(0)
}
