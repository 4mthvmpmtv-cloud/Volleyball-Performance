import { describe, expect, it } from 'vitest'
import { append, undo } from './engine'
import { roles, roleWeights, type Discipline, type Grade, type MatchDoc, type Role } from './model'
import { ringArc } from './PerformanceRing'
import { playerSummary, progression, ratings, teamSummary, toneOf, type Rating } from './stats'
import { sampleMatch } from './testing'

/** Spiel, in dem die erste Person auf der gewünschten Position geführt wird. */
function matchAs(role: Role, base: MatchDoc = sampleMatch()): MatchDoc {
  const players = base.players.map((player, index) => index ? player : { ...player, role })
  const match = { ...base, id: crypto.randomUUID(), players, events: [] }
  return append(match, { type: 'setStart', lineup: players.slice(0, 6).map(player => player.id), serving: 'us', side: 'left', libero: players[6].id })
}
const rate = (match: MatchDoc, discipline: Discipline, grade: Grade) =>
  append(match, { type: 'rating', playerId: match.players[0].id, discipline, grade, attackType: null, v: 2 })
const own = (match: MatchDoc) => ratings(match).filter(row => row.playerId === match.players[0].id)
const fiveActions = (match: MatchDoc) =>
  rate(rate(rate(rate(rate(match, 'serve', 'good'), 'block', 'bad'), 'reception', 'very'), 'set', 'error'), 'attack', 'good')

describe('Spielerperformance', () => {
  it('uses the approved position weights', () => {
    expect(roleWeights).toEqual({
      AA: { serve: 15, block: 10, reception: 35, set: 5, attack: 35 },
      MB: { serve: 15, block: 40, reception: 10, set: 5, attack: 30 },
      DIA: { serve: 15, block: 25, reception: 10, set: 5, attack: 45 },
      Z: { serve: 15, block: 10, reception: 10, set: 60, attack: 5 },
      L: { serve: 0, block: 0, reception: 80, set: 20, attack: 0 },
      UNI: { serve: 20, block: 20, reception: 20, set: 20, attack: 20 },
    })
  })

  it.each([['AA', 75], ['MB', 53.75], ['DIA', 61.25], ['Z', 27.5], ['L', 80], ['UNI', 55]] as const)('weights position %s', (role, expected) => {
    const summary = playerSummary(own(fiveActions(matchAs(role))))
    expect(summary.performance).toBeCloseTo(expected)
    expect(summary).toMatchObject({ role, note: '', n: 5, missing: [] })
  })

  it.each(roles)('shows a value after the first relevant rating and a dash without ratings (%s)', role => {
    const empty = matchAs(role)
    expect(playerSummary(own(empty)).performance).toBeNull()
    expect(playerSummary(own(rate(empty, 'reception', 'good'))).performance).toBe(75)
  })

  it('normalises over rated disciplines only and counts errors as 0', () => {
    const one = rate(matchAs('UNI'), 'serve', 'very')
    expect(playerSummary(own(one)).performance).toBe(100)
    expect(playerSummary(own(one)).missing).toHaveLength(4)
    const two = rate(one, 'attack', 'bad')
    expect(playerSummary(own(two)).performance).toBeCloseTo(62.5)
    const errors = rate(rate(matchAs('AA'), 'serve', 'error'), 'attack', 'error')
    expect(playerSummary(own(errors)).performance).toBe(0)
  })

  it('shows a dash when only disciplines without weight for the position were rated', () => {
    const summary = playerSummary(own(rate(matchAs('L'), 'attack', 'very')))
    expect(summary.performance).toBeNull()
    expect(summary.note).toBe('Noch keine für die Position gewerteten Aktionen')
  })

  it('combines several positions by the number of counted actions', () => {
    const base = sampleMatch()
    const asSetter = rate(matchAs('Z', base), 'set', 'very')
    const asOutside = rate(rate(rate(matchAs('AA', base), 'reception', 'bad'), 'reception', 'bad'), 'reception', 'bad')
    const summary = playerSummary([...own(asSetter), ...own(asOutside)])
    expect(summary.performance).toBeCloseTo((100 + 3 * 25) / 4)
    expect(summary).toMatchObject({ role: null, roleLabel: 'AA/Z', n: 4 })
    expect(summary.note).toContain('Mehrere Positionen')
    expect(progression([asSetter, asOutside], base.players[0].id).at(-1)!.cumulative.performance).toBeCloseTo(summary.performance!)
  })

  it('treats a missing or unknown position like Universal', () => {
    const rows = own(fiveActions(matchAs('UNI'))).map(row => ({ ...row, role: '' as Role }))
    expect(playerSummary(rows).performance).toBeCloseTo(55)
    const unknown: Rating[] = rows.map(row => ({ ...row, role: 'XY' as Role }))
    expect(playerSummary(unknown)).toMatchObject({ role: 'UNI', performance: playerSummary(rows).performance })
  })

  it('recalculates immediately after undo', () => {
    const first = rate(matchAs('UNI'), 'attack', 'very')
    const second = rate(first, 'attack', 'error')
    expect(playerSummary(own(second)).performance).toBe(50)
    expect(playerSummary(own(undo(second))).performance).toBe(100)
    expect(playerSummary(own(undo(undo(second)))).performance).toBeNull()
  })

  it('leaves the team performance at 20 percent per discipline regardless of positions', () => {
    for (const role of roles) expect(teamSummary(ratings(fiveActions(matchAs(role)))).performance).toBeCloseTo(55)
  })
})

describe('Leistungsring', () => {
  const circle = 2 * Math.PI * 44
  /** Sichtbarer Anteil: Bogen plus die beiden runden Enden. */
  const visible = (value: number | null) => {
    const { length } = ringArc(value)
    return value === null || value <= 0 || value >= 100 ? length / circle : (length + 9) / circle
  }

  it.each([null, 0, 5, 29.4, 50, 75, 99, 100] as const)('fills exactly the value %s', value => {
    expect(visible(value)).toBeCloseTo((value ?? 0) / 100, 6)
  })

  it('starts the rounded arc at 12 o\'clock and never grows past a small value', () => {
    expect(ringArc(50).offset).toBe(-4.5)
    expect(ringArc(1).length).toBeCloseTo(0.01)
  })

  it('colours the ring by value only', () => {
    expect([0, 29, 30, 49, 50, 79, 80, 100].map(toneOf)).toEqual(['error', 'error', 'bad', 'bad', 'good', 'good', 'very', 'very'])
  })
})
