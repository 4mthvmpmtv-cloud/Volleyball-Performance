// Fachmodell Spielbetrieb. Ohne Importe, damit Browser, Server und Tests dieselbe Datei nutzen.

export const disciplines = ['serve', 'block', 'reception', 'set', 'attack'] as const
export type Discipline = (typeof disciplines)[number]
export type Grade = 'error' | 'blocked' | 'bad' | 'good' | 'very' | 'max'
export const attackTypes = ['power', 'lob', 'tip', 'blockout'] as const
export type AttackType = (typeof attackTypes)[number]
export const roles = ['AA', 'MB', 'DIA', 'Z', 'L', 'UNI'] as const
export type Role = (typeof roles)[number]
export type Side = 'us' | 'them'

export const disciplineLabels: Record<Discipline, string> = {
  serve: 'Aufschlag', block: 'Block', reception: 'Annahme / Abwehr', set: 'Zuspiel', attack: 'Angriff',
}
export const attackLabels: Record<AttackType, string> = { power: 'Starker Angriff', lob: 'Lob', tip: 'PowerTip', blockout: 'BlockOut' }

export type ScaleEntry = { grade: Grade; label: string; points: number }

// Seit 1.0.0-rc.3: vier einheitliche Stufen je Disziplin. Sonderbewertungen (Doppeltipp) bleiben eigene Werte.
const failed: ScaleEntry = { grade: 'error', label: 'Fehler', points: 0 }
const regular: ScaleEntry[] = [{ grade: 'bad', label: 'Schlecht', points: 25 }, { grade: 'good', label: 'Gut', points: 75 }, { grade: 'very', label: 'Sehr gut', points: 100 }]
const special = (label: string): ScaleEntry => ({ grade: 'max', label, points: 100 })

export const scale: Record<Discipline, ScaleEntry[]> = {
  serve: [failed, ...regular, special('Ass')],
  block: [failed, ...regular, special('Killblock')],
  reception: [failed, ...regular],
  set: [failed, ...regular],
  attack: [failed, { grade: 'blocked', label: 'Geblockt', points: 0 }, ...regular, special('Direkter Angriffspunkt')],
}

/**
 * Bewertungen aus Spielen bis 1.0.0-rc.2 (Ereignisse ohne `v`). Sie werden unverändert mit
 * ihren damaligen Punktwerten gerechnet. Zuordnung: docs/development/BEWERTUNGSSKALA.md
 */
export const legacyScale: Record<Discipline, ScaleEntry[]> = {
  serve: [failed, { grade: 'good', label: 'Gut', points: 50 }, { grade: 'very', label: 'Sehr gut', points: 75 }, special('Ass')],
  block: [failed, { grade: 'good', label: 'Gut', points: 50 }, { grade: 'very', label: 'Sehr gut', points: 75 }, special('Killblock')],
  reception: [failed, regular[0], regular[1], special('Perfekt')],
  set: [failed, regular[0], regular[1], special('Perfekt')],
  attack: [failed, { grade: 'blocked', label: 'Geblockt', points: 0 }, regular[0], regular[1], special('Perfekt')],
}

/** Die 20 sichtbaren Tasten; `double` ist die Wertung beim zweiten Tipp. */
export const buttons: Record<Discipline, { grade: Grade; double?: Grade }[]> = {
  serve: [{ grade: 'error' }, { grade: 'bad' }, { grade: 'good' }, { grade: 'very', double: 'max' }],
  block: [{ grade: 'error' }, { grade: 'bad' }, { grade: 'good' }, { grade: 'very', double: 'max' }],
  reception: [{ grade: 'error' }, { grade: 'bad' }, { grade: 'good' }, { grade: 'very' }],
  set: [{ grade: 'error' }, { grade: 'bad' }, { grade: 'good' }, { grade: 'very' }],
  attack: [{ grade: 'error', double: 'blocked' }, { grade: 'bad' }, { grade: 'good' }, { grade: 'very', double: 'max' }],
}
export const doubleTapMs = 300
export const gradeInfo = (discipline: Discipline, grade: Grade, v?: 2) => (v === 2 ? scale : legacyScale)[discipline].find(entry => entry.grade === grade)

/** Positionsgewichte der Spielerperformance (VP-08; Universal freigegeben mit 1.0.0-rc.4). */
export const roleWeights: Record<Role, Record<Discipline, number>> = {
  AA: { serve: 15, block: 10, reception: 35, set: 5, attack: 35 },
  MB: { serve: 15, block: 40, reception: 10, set: 5, attack: 30 },
  DIA: { serve: 15, block: 25, reception: 10, set: 5, attack: 45 },
  Z: { serve: 15, block: 10, reception: 10, set: 60, attack: 5 },
  L: { serve: 0, block: 0, reception: 80, set: 20, attack: 0 },
  UNI: { serve: 20, block: 20, reception: 20, set: 20, attack: 20 },
}
export const teamWeights: Record<Discipline, number> = { serve: 20, block: 20, reception: 20, set: 20, attack: 20 }

export type Rules = {
  bestOf: number // 1, 3 oder 5
  allSets: boolean // alle Sätze spielen (z. B. zwei Gewinnsätze in Turniervorrunden)
  points: number
  deciderPoints: number
  winBy: number
  cap: number | null
  timeouts: number
  substitutions: number
  strictSubs: boolean // Rückwechsel nur Starter gegen eigenen Ersatz
  minWomen: number
  mixedMode: 'block' | 'warn' | 'off'
}

export const rulePresets: Record<string, { label: string; rules: Rules }> = {
  league: { label: 'Liga · 3 Gewinnsätze', rules: { bestOf: 5, allSets: false, points: 25, deciderPoints: 15, winBy: 2, cap: null, timeouts: 2, substitutions: 6, strictSubs: true, minWomen: 0, mixedMode: 'off' } },
  short: { label: '2 Gewinnsätze', rules: { bestOf: 3, allSets: false, points: 25, deciderPoints: 15, winBy: 2, cap: null, timeouts: 2, substitutions: 6, strictSubs: true, minWomen: 0, mixedMode: 'off' } },
  mixed: { label: 'Mixed-Turnier · 2 Sätze bis 25', rules: { bestOf: 3, allSets: false, points: 25, deciderPoints: 15, winBy: 2, cap: null, timeouts: 2, substitutions: 12, strictSubs: false, minWomen: 2, mixedMode: 'block' } },
  twoSets: { label: 'Vorrunde · 2 feste Sätze', rules: { bestOf: 2, allSets: true, points: 25, deciderPoints: 25, winBy: 2, cap: null, timeouts: 2, substitutions: 12, strictSubs: false, minWomen: 0, mixedMode: 'off' } },
}

export type MatchPlayer = { id: string; name: string; jersey: string; role: Role; gender: '' | 'F' | 'M' | 'X' }

type Base = { id: string; at: string; voided?: boolean }
export type MatchEvent = Base & (
  | { type: 'setStart'; lineup: string[]; serving: Side; side: 'left' | 'right'; libero: string | null }
  | { type: 'point'; team: Side }
  | { type: 'rating'; playerId: string; discipline: Discipline; grade: Grade; attackType: AttackType | null; v?: 2 }
  | { type: 'substitution'; out: string; in: string }
  | { type: 'libero'; out: string }
  | { type: 'liberoOut' }
  | { type: 'timeout'; team: Side }
  | { type: 'rotate'; step: 1 | -1 }
  | { type: 'lineup'; lineup: string[] }
  | { type: 'serving'; team: Side }
  | { type: 'sides' }
  | { type: 'setEnd' }
  | { type: 'matchEnd'; incomplete: boolean }
)
export type EventInput = MatchEvent extends infer E ? E extends MatchEvent ? Omit<E, 'id' | 'at' | 'voided'> : never : never

export type MatchDoc = {
  id: string
  date: string
  createdAt: string
  updatedAt: string
  teamId: string
  teamName: string
  /** nur noch in älteren Spielen gefüllt */
  seasonId: string
  opponentName: string
  competition: 'league' | 'cup' | 'friendly' | 'tournament'
  tournamentId: string | null
  system: string
  rules: Rules
  players: MatchPlayer[]
  events: MatchEvent[]
  deleted: boolean
}

export type TournamentDoc = {
  id: string
  name: string
  teamId: string
  /** Name einer frei zusammengestellten Turniermannschaft */
  teamName?: string
  seasonId: string
  starts: string
  ends: string
  preset: string
  closed: boolean
  deleted: boolean
}

export type RecordKind = 'match' | 'tournament'

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
export const isUuid = (value: unknown): value is string => typeof value === 'string' && uuid.test(value)
const isText = (value: unknown, max = 120) => typeof value === 'string' && value.length <= max
const isInt = (value: unknown, min: number, max: number) => Number.isInteger(value) && (value as number) >= min && (value as number) <= max
const isSide = (value: unknown) => value === 'us' || value === 'them'
type Loose = Record<string, unknown>
const isObject = (value: unknown): value is Loose => typeof value === 'object' && value !== null && !Array.isArray(value)
const hasOnly = (value: Loose, keys: string[]) => Object.keys(value).every(key => keys.includes(key))
const isLineup = (value: unknown, players: Set<string>) =>
  Array.isArray(value) && value.length === 6 && new Set(value).size === 6 && value.every(id => players.has(id as string))

function validEvent(event: unknown, players: Set<string>) {
  if (!isObject(event) || !isUuid(event.id) || !isText(event.at, 40) || (event.voided !== undefined && typeof event.voided !== 'boolean')) return false
  const only = (...keys: string[]) => hasOnly(event, ['id', 'at', 'voided', 'type', ...keys])
  const known = (id: unknown) => players.has(id as string)
  switch (event.type) {
    case 'setStart': return only('lineup', 'serving', 'side', 'libero') && isLineup(event.lineup, players) && isSide(event.serving) &&
      (event.side === 'left' || event.side === 'right') && (event.libero === null || (known(event.libero) && !(event.lineup as string[]).includes(event.libero as string)))
    case 'point': case 'timeout': case 'serving': return only('team') && isSide(event.team)
    case 'rating': return only('playerId', 'discipline', 'grade', 'attackType', 'v') && known(event.playerId) && (event.v === undefined || event.v === 2) &&
      disciplines.includes(event.discipline as Discipline) && Boolean(gradeInfo(event.discipline as Discipline, event.grade as Grade, event.v as 2 | undefined)) &&
      (event.attackType === null || (event.discipline === 'attack' && attackTypes.includes(event.attackType as AttackType)))
    case 'substitution': return only('out', 'in') && known(event.out) && known(event.in) && event.out !== event.in
    case 'libero': return only('out') && known(event.out)
    case 'lineup': return only('lineup') && isLineup(event.lineup, players)
    case 'rotate': return only('step') && (event.step === 1 || event.step === -1)
    case 'matchEnd': return only('incomplete') && typeof event.incomplete === 'boolean'
    case 'liberoOut': case 'sides': case 'setEnd': return only()
    default: return false
  }
}

export function validRules(rules: unknown): rules is Rules {
  return isObject(rules) && hasOnly(rules, Object.keys(rulePresets.league.rules)) && isInt(rules.bestOf, 1, 7) &&
    typeof rules.allSets === 'boolean' && typeof rules.strictSubs === 'boolean' && isInt(rules.points, 5, 50) &&
    isInt(rules.deciderPoints, 5, 50) && isInt(rules.winBy, 1, 5) && (rules.cap === null || isInt(rules.cap, 5, 99)) &&
    isInt(rules.timeouts, 0, 20) && isInt(rules.substitutions, 0, 99) && isInt(rules.minWomen, 0, 6) &&
    ['block', 'warn', 'off'].includes(rules.mixedMode as string)
}

const isSeason = (value: unknown) => value === '' || isUuid(value)

export function validMatch(doc: unknown): doc is MatchDoc {
  if (!isObject(doc) || !hasOnly(doc, ['id', 'date', 'createdAt', 'updatedAt', 'teamId', 'teamName', 'seasonId', 'opponentName', 'competition', 'tournamentId', 'system', 'rules', 'players', 'events', 'deleted'])) return false
  if (!isUuid(doc.id) || !isUuid(doc.teamId) || !isSeason(doc.seasonId) || !/^\d{4}-\d{2}-\d{2}$/.test(String(doc.date)) ||
      !isText(doc.createdAt, 40) || !isText(doc.updatedAt, 40) || !isText(doc.teamName) || !isText(doc.opponentName) || !isText(doc.system, 40) ||
      !['league', 'cup', 'friendly', 'tournament'].includes(doc.competition as string) ||
      !(doc.tournamentId === null || isUuid(doc.tournamentId)) || typeof doc.deleted !== 'boolean' || !validRules(doc.rules)) return false
  if (!Array.isArray(doc.players) || doc.players.length < 6 || doc.players.length > 30 || !doc.players.every(player =>
    isObject(player) && hasOnly(player, ['id', 'name', 'jersey', 'role', 'gender']) && isUuid(player.id) && isText(player.name, 210) &&
    isText(player.jersey, 3) && roles.includes(player.role as Role) && ['', 'F', 'M', 'X'].includes(player.gender as string))) return false
  const players = new Set((doc.players as MatchPlayer[]).map(player => player.id))
  return players.size === doc.players.length && Array.isArray(doc.events) && doc.events.length <= 6000 &&
    doc.events.every(event => validEvent(event, players)) && new Set((doc.events as MatchEvent[]).map(event => event.id)).size === doc.events.length
}

export function validTournament(doc: unknown): doc is TournamentDoc {
  return isObject(doc) && hasOnly(doc, ['id', 'name', 'teamId', 'teamName', 'seasonId', 'starts', 'ends', 'preset', 'closed', 'deleted']) &&
    isUuid(doc.id) && isUuid(doc.teamId) && isSeason(doc.seasonId) && (doc.teamName === undefined || isText(doc.teamName)) && isText(doc.name) && String(doc.name).trim().length > 0 &&
    isText(doc.starts, 10) && isText(doc.ends, 10) && isText(doc.preset, 20) && typeof doc.closed === 'boolean' && typeof doc.deleted === 'boolean'
}
