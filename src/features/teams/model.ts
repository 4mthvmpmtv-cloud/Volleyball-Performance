import { z } from 'zod'

export const positions = ['AA', 'MB', 'DIA', 'Z', 'L', 'UNI'] as const
export const playerStates = ['active', 'inactive', 'archived'] as const
export const measurementKinds = ['body', 'stand', 'block', 'twoStep', 'attack'] as const
const id = z.uuid()
const label = z.string().trim().min(1).max(100)
const optionalText = z.string().trim().max(120)
const notes = z.string().trim().max(1500)
const date = z.iso.date()
const emptyDate = date.or(z.literal(''))
const height = z.number().min(1).max(400).nullable()
const photo = z.string().max(160_000)
  .refine(value => !value || /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value), 'Ungültiges Foto.')

export const teamSchema = z.strictObject({
  id, name: label, system: optionalText, goal: notes, archived: z.boolean(),
})
export const seasonSchema = z.strictObject({
  id, name: label, starts: emptyDate, ends: emptyDate, archived: z.boolean(),
}).refine(value => !value.starts || !value.ends || value.starts <= value.ends, 'Saisonende liegt vor dem Beginn.')
export const playerSchema = z.strictObject({
  id, firstName: label, lastName: label, displayName: optionalText,
  gender: z.enum(['', 'F', 'M', 'X']), primary: z.enum(positions), secondary: z.enum(positions).or(z.literal('')),
  status: z.enum(playerStates), photo, mergedInto: id.nullable(),
  jersey: z.string().regex(/^(|[0-9]{1,3})$/).optional(),
}).refine(value => value.primary !== value.secondary, 'Haupt- und Nebenposition müssen sich unterscheiden.')
export const membershipSchema = z.strictObject({
  // seasonId bleibt nur für ältere Bestände erhalten; neue Zuordnungen lassen ihn leer.
  id, teamId: id, seasonId: id.or(z.literal('')), playerId: id, jersey: z.string().regex(/^(|[0-9]{1,3})$/), active: z.boolean(),
})
export const measurementSchema = z.strictObject({
  id, playerId: id, date, kind: z.enum(measurementKinds), height, weight: z.number().min(1).max(350).nullable(),
  standingOne: height, standingTwo: height, reached: height,
  basis: z.enum(['one', 'two']).nullable(),
  corrects: id.nullable(),
}).superRefine((entry, context) => {
  const standing = entry.basis === 'two' ? entry.standingTwo : entry.standingOne
  const invalid = entry.kind === 'body'
    ? entry.reached !== null || entry.basis !== null || [entry.height, entry.weight, entry.standingOne, entry.standingTwo].every(value => value === null)
    : entry.reached === null || entry.basis === null || (entry.kind === 'block' && entry.basis !== 'two') ||
      (standing !== null && entry.reached < standing)
  if (invalid) context.addIssue({ code: 'custom', message: 'Messwerte und passende Standreichhöhe prüfen.' })
})
const opponentPlayerSchema = z.strictObject({ name: label, jersey: z.string().regex(/^(|[0-9]{1,3})$/) })
export const opponentSchema = z.strictObject({
  id, name: label, club: optionalText, league: optionalText, logo: photo, notes, archived: z.boolean(),
  roster: z.array(opponentPlayerSchema).max(80),
})

const recordList = <T extends z.ZodType<{ id: string }>>(schema: T, max: number) =>
  z.array(schema).max(max).refine(rows => new Set(rows.map(row => row.id)).size === rows.length, 'Eine ID kommt mehrfach vor.')

export const rosterSchema = z.strictObject({
  teams: recordList(teamSchema, 100),
  seasons: recordList(seasonSchema, 100),
  players: recordList(playerSchema, 1500),
  memberships: recordList(membershipSchema, 10000),
  measurements: recordList(measurementSchema, 15000),
  opponents: recordList(opponentSchema, 1000),
}).superRefine((data, context) => {
  const playerIds = new Set(data.players.map(row => row.id))
  const teams = new Set(data.teams.map(row => row.id))
  const seasons = new Set(data.seasons.map(row => row.id))
  const measures = new Map(data.measurements.map(row => [row.id, row]))
  const assignments = new Set(data.memberships.map(row => [row.teamId, row.seasonId, row.playerId].join('/')))
  const corrected = data.measurements.flatMap(row => row.corrects ? [row.corrects] : [])
  if (assignments.size !== data.memberships.length ||
      data.memberships.some(row => !teams.has(row.teamId) || (row.seasonId !== '' && !seasons.has(row.seasonId)) || !playerIds.has(row.playerId)) ||
      data.players.some(row => row.mergedInto && (!playerIds.has(row.mergedInto) || row.mergedInto === row.id || row.status !== 'archived')) ||
      new Set(corrected).size !== corrected.length ||
      data.measurements.some(row => !playerIds.has(row.playerId) || (row.corrects &&
        (row.id === row.corrects || measures.get(row.corrects)?.playerId !== row.playerId || measures.get(row.corrects)?.kind !== row.kind)))) {
    context.addIssue({ code: 'custom', message: 'Die Vereinsdaten enthalten ungültige Zuordnungen.' })
  }
})

export type Team = z.infer<typeof teamSchema>
export type Season = z.infer<typeof seasonSchema>
export type Player = z.infer<typeof playerSchema>
export type Membership = z.infer<typeof membershipSchema>
export type Measurement = z.infer<typeof measurementSchema>
export type Opponent = z.infer<typeof opponentSchema>
export type Roster = z.infer<typeof rosterSchema>
export type Device = { organizationId: string; deviceId: string }
export type RosterEnvelope = Device & { organizationName: string; revision: number; document: Roster }
export const emptyRoster: Roster = { teams: [], seasons: [], players: [], memberships: [], measurements: [], opponents: [] }
export const states = { active: 'Aktiv', inactive: 'Inaktiv', archived: 'Archiviert' }
export const tests = { body: 'Körperdaten', stand: 'Standsprung', block: 'Blocksprung', twoStep: 'Zwei-Schritt-Sprung', attack: 'Angriffssprung' }
export const playerName = (player: Player) => player.displayName || player.firstName + ' ' + player.lastName

export function jumpHeight(entry: Measurement) {
  const standing = entry.basis === 'two' ? entry.standingTwo : entry.standingOne
  return entry.reached === null || standing === null || !entry.basis ? null : Math.round((entry.reached - standing) * 10) / 10
}

export function nameKey(player: Pick<Player, 'firstName' | 'lastName'>) {
  return [player.firstName, player.lastName].map(part => part.normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('de')).join(' ')
}

export const comparePlayers = (a: Player, b: Player) =>
  a.lastName.localeCompare(b.lastName, 'de') || a.firstName.localeCompare(b.firstName, 'de')

/** Trikotnummer in einer Mannschaft; ohne eigene Nummer gilt die des Profils. */
export function jerseyOf(data: Roster, player: Player, teamId?: string) {
  const own = data.memberships.filter(row => row.playerId === player.id && (!teamId || row.teamId === teamId) && row.active)
  return (teamId ? own.find(row => row.jersey)?.jersey || player.jersey : player.jersey || own.find(row => row.jersey)?.jersey) || ''
}

/** Aktiver Kader einer Mannschaft, alphabetisch, jeder Spieler genau einmal. */
export function teamSquad(data: Roster, teamId: string) {
  const ids = new Set(data.memberships.filter(row => row.teamId === teamId && row.active).map(row => row.playerId))
  return data.players.filter(row => ids.has(row.id) && row.status === 'active' && !row.mergedInto).toSorted(comparePlayers)
}

export const teamsOf = (data: Roster, playerId: string) => {
  const ids = new Set(data.memberships.filter(row => row.playerId === playerId && row.active).map(row => row.teamId))
  return data.teams.filter(team => ids.has(team.id) && !team.archived)
}

export function addToTeam(data: Roster, teamId: string, playerId: string) {
  const own = data.memberships.filter(row => row.teamId === teamId && row.playerId === playerId)
  if (own.some(row => row.active)) return
  const old = own.find(row => !row.seasonId) ?? own.at(-1)
  if (old) old.active = true
  else data.memberships.push({ id: crypto.randomUUID(), teamId, seasonId: '', playerId, jersey: '', active: true })
}

/** Entfernt nur die Zuordnung. Profil, Messungen und Spiele bleiben unverändert. */
export function removeFromTeam(data: Roster, teamId: string, playerId: string) {
  for (const row of data.memberships) if (row.teamId === teamId && row.playerId === playerId) row.active = false
}

export function mergePlayers(data: Roster, sourceId: string, targetId: string) {
  const source = data.players.find(player => player.id === sourceId)
  const target = data.players.find(player => player.id === targetId)
  if (!source || !target || source === target || source.mergedInto || target.mergedInto || target.status === 'archived') {
    throw new Error('Zwei unterschiedliche Profile und ein gültiges Zielprofil wählen.')
  }
  const existing = new Set(data.memberships.filter(row => row.playerId === target.id).map(row => row.teamId + '/' + row.seasonId))
  const openTeams = new Set(data.teams.filter(row => !row.archived).map(row => row.id))
  const additions = data.memberships.filter(row => row.playerId === source.id && openTeams.has(row.teamId) &&
    !existing.has(row.teamId + '/' + row.seasonId))
  // Je Mannschaft höchstens eine aktive Zuordnung; weitere werden inaktiv übernommen.
  const joined = new Set(data.memberships.filter(row => row.playerId === target.id && row.active).map(row => row.teamId))
  data.memberships.push(...additions.map(row => {
    const active = row.active && !joined.has(row.teamId)
    if (active) joined.add(row.teamId)
    return { ...row, id: crypto.randomUUID(), playerId: target.id, active }
  }))
  source.status = 'archived'
  source.mergedInto = target.id
}

export function playerHistory(data: Roster, targetId: string) {
  const ids = new Set([targetId])
  let previousSize = 0
  while (ids.size !== previousSize) {
    previousSize = ids.size
    for (const row of data.players) if (row.mergedInto && ids.has(row.mergedInto)) ids.add(row.id)
  }
  return ids
}

/** Paare aus Mannschaft und Spieler mit mehr als einer aktiven Zuordnung. */
export function doubleMemberships(data: Roster) {
  const seen = new Set<string>()
  const double = new Set<string>()
  for (const row of data.memberships) if (row.active) {
    const key = row.teamId + '/' + row.playerId
    if (seen.has(key)) double.add(key)
    seen.add(key)
  }
  return double
}

export function preservesHistory(before: Roster, after: Roster) {
  const canonical = (value: unknown) => JSON.stringify(value, (_key, entry: unknown) =>
    entry && typeof entry === 'object' && !Array.isArray(entry)
      ? Object.fromEntries(Object.entries(entry).sort(([a], [b]) => a.localeCompare(b)))
      : entry)
  const kept = <T extends { id: string }>(oldRows: T[], rows: T[], canChange: (a: T, b: T) => boolean = () => true) => {
    const indexed = new Map(rows.map(row => [row.id, row]))
    return oldRows.every(row => {
      const current = indexed.get(row.id)
      return current && canChange(row, current)
    })
  }
  const frozen = (a: unknown, b: unknown) => canonical(a) === canonical(b)
  const teams = new Set([...before.teams, ...after.teams].filter(row => row.archived).map(row => row.id))
  const oldAssignments = new Set(before.memberships.map(row => row.id))
  const oldMeasurements = new Set(before.measurements.map(row => row.id))
  const validEdges = after.players.every(row => !row.mergedInto || !playerHistory(after, row.id).has(row.mergedInto))
  // Neue Doppelzuordnungen werden abgewiesen; Altbestände bleiben speicherbar.
  const known = doubleMemberships(before)
  return validEdges && [...doubleMemberships(after)].every(key => known.has(key)) &&
    kept(before.teams, after.teams, (a, b) => !a.archived || frozen(a, b)) &&
    kept(before.seasons, after.seasons, (a, b) => !a.archived || frozen(a, b)) &&
    kept(before.players, after.players, (a, b) => !a.mergedInto || frozen(a, b)) &&
    kept(before.opponents, after.opponents) &&
    kept(before.measurements, after.measurements, frozen) &&
    after.measurements.every(row => oldMeasurements.has(row.id) || !row.corrects || oldMeasurements.has(row.corrects)) &&
    kept(before.memberships, after.memberships, (a, b) => a.teamId === b.teamId && a.seasonId === b.seasonId &&
      a.playerId === b.playerId && (!teams.has(a.teamId) || frozen(a, b))) &&
    after.memberships.every(row => oldAssignments.has(row.id) || !teams.has(row.teamId))
}
