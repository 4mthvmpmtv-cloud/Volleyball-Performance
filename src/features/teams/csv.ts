import { nameKey, playerSchema, type Player } from './model.ts'

const headings = ['Vorname', 'Nachname', 'Anzeigename', 'Geschlechtskategorie', 'Hauptposition', 'Nebenposition', 'Trikotnummer']
const values = (player: Player, jersey: string) => [
  player.firstName, player.lastName, player.displayName, player.gender, player.primary, player.secondary, jersey,
]
const escapedFormula = /^'*[\s]*[=+\-@]/

export function exportRosterCsv(rows: { player: Player; jersey: string }[]) {
  const quote = (value: string) => '"' + (escapedFormula.test(value) ? "'" + value : value).replaceAll('"', '""') + '"'
  return '\uFEFF' + [headings, ...rows.map(({ player, jersey }) => values(player, jersey))]
    .map(row => row.map(quote).join(';')).join('\r\n') + '\r\n'
}

function parseRows(raw: string, separator: string) {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let state: 'start' | 'plain' | 'quoted' | 'closed' = 'start'
  for (const [index, char] of raw.split('').entries()) {
    if (state === 'quoted') {
      if (char === '"') state = 'closed'
      else cell += char
      continue
    }
    if (state === 'closed' && char === '"') {
      cell += '"'
      state = 'quoted'
    } else if (char === separator) {
      row.push(cell)
      cell = ''
      state = 'start'
    } else if (char === '\n' || char === '\r') {
      if (char === '\n' && raw[index - 1] === '\r') continue
      rows.push([...row, cell])
      row = []
      cell = ''
      state = 'start'
    } else if (char === '"' && state === 'start') {
      state = 'quoted'
    } else if (char === '"' || state === 'closed') {
      throw new Error('Ungültige Anführungszeichen in der CSV-Datei.')
    } else {
      cell += char
      state = 'plain'
    }
  }
  if (state === 'quoted') throw new Error('Ein CSV-Feld wurde nicht geschlossen.')
  if (row.length || cell) rows.push([...row, cell])
  return rows
}

export function previewRosterCsv(raw: string, existing: Player[]) {
  if (raw.length > 200_000) throw new Error('Die CSV-Datei ist zu groß.')
  const source = raw.replace(/^\uFEFF/, '')
  const header = source.split(/\r?\n/, 1)[0]
  const [first, ...rows] = parseRows(source, header.includes(';') ? ';' : ',')
  if (first?.join(';') !== headings.join(';')) throw new Error('Spalten stimmen nicht mit der Exportvorlage überein.')
  if (rows.length > 500) throw new Error('Höchstens 500 Spieler pro Import.')
  const known = new Set(existing.map(nameKey))
  const valid: { player: Player; jersey: string }[] = []
  const errors: string[] = []
  rows.forEach((row, index) => {
    if (row.every(value => !value.trim())) return
    const [firstName, lastName, displayName, gender, primary, secondary, jersey] = row.map(value =>
      value.startsWith("'") && escapedFormula.test(value) ? value.slice(1) : value)
    const result = playerSchema.safeParse({
      id: crypto.randomUUID(), firstName, lastName, displayName, gender, primary, secondary,
      status: 'active', photo: '', mergedInto: null,
    })
    if (!result.success || row.length !== headings.length || !/^(|[0-9]{1,3})$/.test(jersey ?? '')) {
      errors.push(`Datensatz ${index + 2}: Name, Position, Kategorie oder Trikotnummer ungültig.`)
      return
    }
    const key = nameKey(result.data)
    if (known.has(key)) {
      errors.push(`Datensatz ${index + 2}: Mögliches Duplikat (${result.data.firstName} ${result.data.lastName}).`)
      return
    }
    known.add(key)
    valid.push({ player: result.data, jersey })
  })
  return { valid, errors }
}
