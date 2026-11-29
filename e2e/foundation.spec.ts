import { expect, test } from '@playwright/test'

test('shows the isolated development foundation', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Volleyball-Performance/i })).toBeVisible()
  await expect(page.getByText('ENTWICKLUNGSUMGEBUNG')).toBeVisible()
  await expect(page.getByText('Lokale Datengrundlage')).toBeVisible()
})
