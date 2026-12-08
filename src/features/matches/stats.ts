import { active, replay } from './engine.js'
import { attackTypes, disciplines, gradeInfo, roles, roleWeights, teamWeights, type AttackType, type Discipline, type Grade, type MatchDoc, type Role } from './model.js'

export type Rating = {
  matchId: string
  set: number
  playerId: string
  role: Role
  discipline: Discipline
  grade: Grade
  attackType: AttackType | null
  /** Skalenversion; ohne Angabe gilt die Skala bis 1.0.0-rc.2 */
  v?: 2
}

export function ratings(match: MatchDoc, set?: number): Rating[] {
  const state = replay(match)
  const role = new Map(match.players.map(player => [player.id, player.role]))
  return active(match).flatMap(event => {
    if (event.type !== 'rating') return []
    const number = state.setOf.get(event.id)
    if (number === undefined || (set !== undefined && set !== number)) return []
    return [{ matchId: match.id, set: number, playerId: event.playerId, role: role.get(event.playerId) ?? 'UNI', discipline: event.discipline, grade: event.grade, attackType: event.attackType, v: event.v }]
  })
}

export type DisciplineStats = {
  n: number
  /** 0..100, null ohne Aktionen */
  performance: number | null
  positive: number | null
  errorRate: number | null
  pointRate: number | null
  efficiency: number | null
  counts: Partial<Record<Grade, number>>
}

const percent = (part: number, whole: number) => whole ? part / whole * 100 : null
// Nur hier sind direkte Punktaktionen fachlich eindeutig.
const scoring: Discipline[] = ['serve', 'block', 'attack']

export function disciplineStats(rows: Rating[], discipline: Discipline): DisciplineStats {
  const own = rows.filter(row => row.discipline === discipline)
  const counts: Partial<Record<Grade, number>> = {}
  let points = 0
  for (const row of own) {
    // Das frühere „Perfekt“ bei Annahme und Zuspiel ist heute „Sehr gut“ (beide 100 Punkte).
    const grade = row.grade === 'max' && !scoring.includes(discipline) ? 'very' : row.grade
    counts[grade] = (counts[grade] ?? 0) + 1
    points += gradeInfo(discipline, row.grade, row.v)!.points
  }
  const n = own.length
  const direct = counts.max ?? 0
  const losses = (counts.error ?? 0) + (counts.blocked ?? 0)
  const positive = (counts.good ?? 0) + (counts.very ?? 0) + direct
  const scores = scoring.includes(discipline)
  return {
    n, counts, performance: n ? points / n : null, positive: percent(positive, n), errorRate: percent(losses, n),
    pointRate: scores ? percent(direct, n) : null, efficiency: scores ? percent(direct - losses, n) : null,
  }
}

export type Summary = {
  n: number
  byDiscipline: Record<Discipline, DisciplineStats>
  performance: number | null
  positive: number | null
  /** gewichtete Disziplinen ohne Aktionen */
  missing: Discipline[]
}

export function summarize(rows: Rating[], weights: Record<Discipline, number> | null): Summary {
  const byDiscipline = Object.fromEntries(disciplines.map(key => [key, disciplineStats(rows, key)])) as Record<Discipline, DisciplineStats>
  let sum = 0
  let total = 0
  const missing: Discipline[] = []
  for (const key of disciplines) {
    const weight = weights?.[key] ?? 0
    const value = byDiscipline[key].performance
    if (weight <= 0) continue
    if (value === null) missing.push(key)
    else { sum += weight * value; total += weight }
  }
  const positives = rows.filter(row => gradeInfo(row.discipline, row.grade, row.v)!.points >= 50).length
  return { n: rows.length, byDiscipline, performance: total ? sum / total : null, positive: percent(positives, rows.length), missing }
}

export const teamSummary = (rows: Rating[]) => summarize(rows, teamWeights)

/** Fehlende oder unbekannte Positionsangaben werden wie Universal gewertet. */
const knownRole = (role: string): Role => (roles as readonly string[]).includes(role) ? role as Role : 'UNI'

/**
 * Einzige Berechnung der Spielerperformance für alle Bereiche der App.
 * Je Position zählen nur bewertete, gewichtete Disziplinen; ihre Gewichte werden auf 100 % normalisiert.
 * Bei Einsätzen auf mehreren Positionen zählt jede Position mit der Zahl ihrer gewerteten Aktionen.
 */
export function playerSummary(rows: Rating[]) {
  const used = roles.filter(role => rows.some(row => knownRole(row.role) === role))
  let sum = 0
  let total = 0
  for (const role of used) {
    const own = rows.filter(row => knownRole(row.role) === role)
    const value = summarize(own, roleWeights[role]).performance
    if (value === null) continue
    const counted = own.filter(row => roleWeights[role][row.discipline] > 0).length
    sum += value * counted
    total += counted
  }
  const base = summarize(rows, null)
  const missing = disciplines.filter(key => !base.byDiscipline[key].n && used.some(role => roleWeights[role][key] > 0))
  const note = !rows.length ? '' : !total ? 'Noch keine für die Position gewerteten Aktionen'
    : used.length > 1 ? 'Mehrere Positionen: nach Aktionen je Position gemittelt' : ''
  return { ...base, performance: total ? sum / total : null, missing, role: used.length === 1 ? used[0] : null, roleLabel: used.join('/'), note }
}

export function sampleLabel(n: number) {
  return n === 0 ? 'keine Daten' : n < 5 ? 'sehr geringe Stichprobe' : n < 10 ? 'geringe Stichprobe' : n < 20 ? 'mittlere Stichprobe' : 'erhöhte Stichprobe'
}

export function attackSummary(rows: Rating[]) {
  // Angriffsarten werden seit 1.0.0-rc.3 nicht mehr erfasst; ohne ältere Angaben entfällt die Auswertung.
  if (!rows.some(row => row.attackType)) return []
  return [...attackTypes, null].map(type => {
    const stats = disciplineStats(rows.filter(row => row.attackType === type), 'attack')
    return { type, ...stats }
  }).filter(entry => entry.type !== null || entry.n > 0)
}

export function rallySummary(matches: MatchDoc[], set?: number) {
  const rallies = matches.flatMap(match => replay(match).sets.filter(entry => set === undefined || entry.number === set).flatMap(entry => entry.rallies))
  const group = (filter: (rally: (typeof rallies)[number]) => boolean) => {
    const own = rallies.filter(filter)
    const won = own.filter(rally => rally.winner === 'us').length
    return { n: own.length, won, lost: own.length - won, rate: percent(won, own.length) }
  }
  return {
    all: group(() => true),
    serving: group(rally => rally.serving === 'us'),
    receiving: group(rally => rally.serving === 'them'),
    rotations: [1, 2, 3, 4, 5, 6].map(number => ({ rotation: number, ...group(rally => rally.rotation === number) })),
  }
}

export function record(matches: MatchDoc[]) {
  let wins = 0
  let decided = 0
  const sets = { us: 0, them: 0 }
  for (const match of matches) {
    const state = replay(match)
    sets.us += state.setsWon.us
    sets.them += state.setsWon.them
    if (state.status !== 'finished' || state.incomplete) continue
    decided++
    if (state.setsWon.us > state.setsWon.them) wins++
  }
  return { matches: matches.length, wins, decided, winRate: percent(wins, decided), sets }
}

export const chronological = (matches: MatchDoc[]) =>
  matches.toSorted((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt))

/** Verlauf je Spiel und kumuliert aus gepoolten Rohaktionen, nie als Mittel von Prozentwerten. */
export function progression(matches: MatchDoc[], playerId?: string) {
  let pooled: Rating[] = []
  return chronological(matches).map(match => {
    const rows = ratings(match).filter(row => !playerId || row.playerId === playerId)
    pooled = pooled.concat(rows)
    const sum = (list: Rating[]) => playerId ? playerSummary(list) : teamSummary(list)
    return { match, label: match.opponentName, single: sum(rows), cumulative: sum(pooled) }
  })
}

export type Tone = 'error' | 'bad' | 'good' | 'very'
/** Farbstufe der Teamperformance; maßgeblich ist der angezeigte, gerundete Wert. */
export function toneOf(value: number): Tone {
  const shown = Math.round(value)
  return shown < 30 ? 'error' : shown < 50 ? 'bad' : shown < 80 ? 'good' : 'very'
}

export const formatPercent = (value: number | null) => value === null ? '–' : Math.round(value) + ' %'
export const formatSigned = (value: number | null) => value === null ? '–' : (value > 0 ? '+' : '') + Math.round(value) + ' %'

export const runningMatches = (matches: MatchDoc[]) => matches.filter(match => !match.deleted && replay(match).status !== 'finished')
  .toSorted((a, b) => b.updatedAt.localeCompare(a.updatedAt))
