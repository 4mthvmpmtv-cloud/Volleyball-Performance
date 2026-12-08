import { expect, test, type Page } from '@playwright/test'

test.skip(!process.env.TEST_POSTGREST_URL, 'Requires the disposable PostgreSQL/PostgREST fixture')
test.use({ trace: 'off', hasTouch: true, viewport: { width: 1180, height: 820 } })

const people = ['Fuchs', 'Aal', 'Gut', 'Cor', 'Ell', 'Bach', 'Dahl'].map(last => ({ first: 'Rc', last: 'Zz' + last }))
const sorted = people.map(person => person.last).toSorted()

async function save(page: Page) {
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: 'Speichern', exact: true }).click()
  await expect(dialog).toHaveCount(0)
}

test('players without teams, shared assignments, free squads and a hobby tournament', async ({ page }) => {
  test.setTimeout(150_000)
  page.on('dialog', dialog => void dialog.accept())
  const button = (name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' })
  await page.goto('/#app/team')
  await page.getByLabel('Vereins-ID').fill('10000000-0000-4000-8000-000000000001')
  await page.getByLabel('Verwaltungsschlüssel').fill('A'.repeat(43))
  await button('Gerät freigeben').click()
  await expect(page.getByRole('heading', { name: 'Testverein A' })).toBeVisible()

  for (const team of ['RC2 Eins', 'RC2 Zwei']) {
    await button('Mannschaften').click()
    if (await button('Alle Mannschaften').count()) await button('Alle Mannschaften').click()
    await button('Mannschaft anlegen').click()
    await page.getByLabel('Mannschaftsname').fill(team)
    await save(page)
  }
  await button('Spieler').click()
  for (const person of people) {
    await button('Spieler hinzufügen').click()
    await page.getByLabel('Vorname', { exact: true }).fill(person.first)
    await page.getByLabel('Nachname', { exact: true }).fill(person.last)
    await save(page)
  }
  await page.getByLabel('Spieler suchen').fill('Zz')
  await expect(page.locator('.vp-team-list strong')).toHaveText(sorted.map(last => 'Rc ' + last))

  const openTeam = async (name: string) => {
    await button('Mannschaften').click()
    if (await button('Alle Mannschaften').count()) await button('Alle Mannschaften').click()
    await button(name + ' öffnen').click()
  }
  await openTeam('RC2 Eins')
  await button('Spieler hinzufügen').click()
  for (const last of sorted.slice(0, 3)) await button(`Rc ${last} hinzufügen`).tap()
  await button('Fertig').click()
  await openTeam('RC2 Zwei')
  await button('Spieler hinzufügen').click()
  await button(`Rc ${sorted[0]} hinzufügen`).tap()
  await button('Fertig').click()

  // Profil aus der Mannschaft: nur deren Spieler.
  await openTeam('RC2 Eins')
  await button(new RegExp(`Rc ${sorted[2]}`)).first().click()
  await button('Nächster Spieler').tap()
  await expect(page.getByRole('heading', { name: 'Rc ' + sorted[0] })).toBeVisible()
  await expect(page.getByText('RC2 Eins · RC2 Zwei')).toBeVisible()
  await button('Zurück: RC2 Eins').click()

  // Profil aus der Spielerliste: alle aktiven Spieler alphabetisch.
  await button('Spieler').click()
  await page.getByLabel('Spieler suchen').fill('Rc ' + sorted[2])
  await button(new RegExp(`Rc ${sorted[2]}`)).click()
  await button('Nächster Spieler').tap()
  await expect(page.getByRole('heading', { name: 'Rc ' + sorted[3] })).toBeVisible()
  await expect(page.getByText('Synchronisiert', { exact: true })).toBeVisible()

  const pick = async () => {
    for (const last of sorted) {
      const add = button(`Rc ${last} hinzufügen`)
      if (await add.count()) await add.tap()
    }
  }
  const startAndAbort = async () => {
    await button('Weiter').click()
    await page.getByRole('group', { name: 'Erster Aufschlag' }).getByRole('button', { name: 'Wir' }).click()
    await button('Spiel starten').click()
    await page.getByTestId('rate-serve-good').tap()
    await button('Punkt für uns').tap()
    await button('Mehr').click()
    await button(/Satz oder Spiel beenden/).click()
    await button('Spiel vorzeitig beenden (unvollständig)').click()
    await expect(page.getByRole('heading', { name: 'Spiel beendet · unvollständig' })).toBeVisible()
  }

  // Freie Spielerauswahl ohne bestehende Mannschaft
  await page.goto('/#app/matches/setup')
  await button('Freie Spielerauswahl').click()
  await page.getByLabel('Mannschaftsname').fill('Spontanteam')
  await page.getByLabel('Gegner').fill('RC2 Gegner')
  await button('Weiter').click()
  await pick()
  await expect(page.getByText('7 ausgewählt').first()).toBeVisible()
  await startAndAbort()

  // Hobbyturnier: der Kader des ersten Spiels wird übernommen und lässt sich anpassen.
  await page.goto('/#app/matches')
  await button('Turnier anlegen').click()
  const form = page.getByRole('dialog')
  await form.getByLabel('Name', { exact: true }).fill('RC2 Hobbyturnier')
  await form.getByRole('combobox', { name: /^Mannschaft/ }).selectOption({ label: 'Freie Spielerauswahl' })
  await form.getByLabel('Regelvorlage').selectOption('short')
  await button('Turnier speichern').click()
  await button('Neues Turnierspiel').click()
  await page.getByLabel('Gegner').fill('RC2 Turniergegner 1')
  await button('Weiter').click()
  await pick()
  await startAndAbort()
  await button('Zum Turnier').click()
  await button('Neues Turnierspiel').click()
  await page.getByLabel('Gegner').fill('RC2 Turniergegner 2')
  await button('Weiter').click()
  await expect(page.getByText('7 ausgewählt').first()).toBeVisible()
  await button(new RegExp(`${sorted[6]}$`)).first().click()
  await expect(page.getByText('6 ausgewählt').first()).toBeVisible()
  await startAndAbort()
  await button('Zum Turnier').click()
  await button('Analyse und Berichte').click()
  await expect(page.getByRole('heading', { name: 'RC2 Hobbyturnier' })).toBeVisible()

  // Der Mannschaftskader bleibt von freien Aufstellungen unberührt.
  await page.goto('/#app/team')
  await openTeam('RC2 Eins')
  await expect(page.locator('.vp-team-list li')).toHaveCount(3)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1180)
})
