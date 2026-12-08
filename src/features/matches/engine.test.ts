import { describe, expect, it } from 'vitest'
import { append, needsSideSwitch, removePoint, reopenLastSet, replay, setWinner, substitutionOptions, tapRating, undo, matchDecided, type Tap } from './engine'
import { buttons, disciplines, rulePresets, scale, validMatch, type Grade, type MatchDoc, type Side } from './model'
import { disciplineStats, playerSummary, progression, rallySummary, ratings, record, teamSummary, toneOf, attackSummary } from './stats'
import { sampleMatch } from './testing'

const start = (match: MatchDoc, serving: Side = 'us') =>
  append(match, { type: 'setStart', lineup: match.players.slice(0, 6).map(p => p.id), serving, side: 'left', libero: match.players[6].id })
const points = (match: MatchDoc, team: Side, count: number) => {
  for (let i = 0; i < count; i++) match = append(match, { type: 'point', team })
  return match
}

describe('match engine', () => {
  it('rotates only on side-out and keeps P2 moving to P1', () => {
    let match = start(sampleMatch(), 'them')
    const before = replay(match).current!.lineup
    match = points(match, 'us', 1)
    expect(replay(match).current!.lineup[0]).toBe(before[1])
    expect(replay(match).current!.rotation).toBe(2)
    match = points(match, 'us', 1)
    expect(replay(match).current!.rotation).toBe(2)
    match = points(match, 'them', 1)
    expect(replay(match).current!.serving).toBe('them')
    expect(replay(match).current!.rotation).toBe(2)
  })

  it('undo and minus correction restore score, rotation and serve', () => {
    const base = start(sampleMatch(), 'them')
    const played = points(base, 'us', 1)
    expect(replay(undo(played)).current).toEqual(replay(base).current)
    expect(replay(removePoint(played, 'us')).current).toEqual(replay(base).current)
    expect(undo(played).events).toHaveLength(played.events.length)
  })

  it('requires a two point lead and respects the decider', () => {
    let match = start(sampleMatch())
    match = points(points(match, 'us', 24), 'them', 24)
    match = points(match, 'us', 1)
    expect(setWinner(match, replay(match).current!)).toBeNull()
    match = points(match, 'us', 1)
    expect(setWinner(match, replay(match).current!)).toBe('us')
  })

  it('plays five sets with a side switch in the decider and reopens the last set', () => {
    let match = sampleMatch()
    for (const winner of ['us', 'them', 'us', 'them'] as const) {
      match = append(points(start(match), winner, 25), { type: 'setEnd' })
    }
    expect(replay(match).setsWon).toEqual({ us: 2, them: 2 })
    expect(matchDecided(match, replay(match))).toBe(false)
    match = points(start(match), 'us', 8)
    expect(needsSideSwitch(match, replay(match).current!)).toBe(true)
    match = append(match, { type: 'sides' })
    match = append(append(points(match, 'us', 7), { type: 'setEnd' }), { type: 'matchEnd', incomplete: false })
    expect(replay(match)).toMatchObject({ status: 'finished', setsWon: { us: 3, them: 2 } })
    expect(record([match]).winRate).toBe(100)
    expect(validMatch(match)).toBe(true)
    const reopened = replay(reopenLastSet(match))
    expect(reopened.status).toBe('live')
    expect(reopened.current!.score.us).toBe(15)
  })

  it('enforces substitution pairs and the mixed rule', () => {
    let match: MatchDoc = { ...sampleMatch(), rules: { ...rulePresets.league.rules, minWomen: 2, mixedMode: 'block' } }
    match = start(match)
    const ids = match.players.map(p => p.id)
    const bench = ids[7]
    match = append(match, { type: 'substitution', out: ids[2], in: bench })
    let set = replay(match).current!
    expect(substitutionOptions(match, set, bench).find(o => o.player.id === ids[2])!.problem).toBeNull()
    expect(substitutionOptions(match, set, bench).find(o => o.player.id === ids[8])!.problem).toMatch(/Rückwechsel/)
    // Frauen sind in den Testdaten die Spieler 0 und 1.
    expect(substitutionOptions(match, set, ids[0]).find(o => o.player.id === ids[8])!.problem).toMatch(/Mixed/)
    match = append(match, { type: 'substitution', out: bench, in: ids[2] })
    set = replay(match).current!
    expect(substitutionOptions(match, set, ids[2]).find(o => o.player.id === bench)!.problem).toMatch(/Rückwechsel/)
  })

  it('returns the libero automatically before reaching the front row or serving', () => {
    let match = start(sampleMatch(), 'them')
    const ids = match.players.map(p => p.id)
    match = append(match, { type: 'libero', out: ids[4] }) // P5
    expect(replay(match).current!.lineup[4]).toBe(ids[6])
    match = points(match, 'us', 1) // Libero wandert auf P4
    expect(replay(match).current!.lineup).not.toContain(ids[6])
    expect(replay(match).current!.lineup[3]).toBe(ids[4])
  })
})

describe('ratings', () => {
  it('offers 20 uniform buttons and four special ratings by double tap', () => {
    expect(disciplines.map(key => buttons[key].map(button => button.grade))).toEqual(Array(5).fill(['error', 'bad', 'good', 'very']))
    expect(disciplines.flatMap(key => buttons[key].flatMap(button => button.double ? [`${key}:${button.grade}>${button.double}`] : [])))
      .toEqual(['serve:very>max', 'block:very>max', 'attack:error>blocked', 'attack:very>max'])
    for (const key of disciplines) expect(scale[key].filter(entry => ['error', 'bad', 'good', 'very'].includes(entry.grade)).map(entry => entry.points)).toEqual([0, 25, 75, 100])
    let match = start(sampleMatch())
    const player = match.players[0].id
    let time = 0
    for (const discipline of disciplines) for (const button of buttons[discipline]) {
      match = tapRating(match, null, player, discipline, button.grade, time += 1000).match
      if (button.double) {
        const first = tapRating(match, null, player, discipline, button.grade, time += 1000)
        match = tapRating(first.match, first.tap, player, discipline, button.grade, time += 200).match
      }
    }
    const rows = ratings(match)
    expect(rows).toHaveLength(20 + 4)
    expect(new Set(rows.map(row => row.discipline + row.grade)).size).toBe(24)
    expect(rows.every(row => row.v === 2 && row.attackType === null)).toBe(true)
    expect(validMatch(match)).toBe(true)
    expect(attackSummary(rows)).toEqual([])
  })

  it('keeps the points of ratings recorded before the uniform scale', () => {
    let match = start(sampleMatch())
    const player = match.players[0].id
    const old = (discipline: 'serve' | 'block' | 'reception' | 'attack', grade: Grade) => {
      match = append(match, { type: 'rating', playerId: player, discipline, grade, attackType: discipline === 'attack' ? 'tip' : null })
    }
    old('serve', 'good'); old('serve', 'very'); old('block', 'very'); old('reception', 'max'); old('attack', 'max')
    expect(validMatch(match)).toBe(true)
    const before = ratings(match)
    expect(disciplineStats(before, 'serve').performance).toBeCloseTo(62.5)
    expect(disciplineStats(before, 'block').performance).toBeCloseTo(75)
    expect(disciplineStats(before, 'reception')).toMatchObject({ performance: 100, counts: { very: 1 } })
    expect(disciplineStats(before, 'attack').pointRate).toBe(100)
    expect(attackSummary(before).filter(entry => entry.n).map(entry => entry.type)).toEqual(['tip'])
    // Dasselbe Spiel mit neuer Erfassung weiterführen: beide Skalen nebeneinander.
    match = tapRating(match, null, player, 'serve', 'good', 1000).match
    expect(validMatch(match)).toBe(true)
    expect(disciplineStats(ratings(match), 'serve').performance).toBeCloseTo((50 + 75 + 75) / 3)
    // Eine Stufe, die es früher nicht gab, bleibt ohne Skalenversion ungültig.
    expect(validMatch(append(start(sampleMatch()), { type: 'rating', playerId: player, discipline: 'serve', grade: 'bad', attackType: null }))).toBe(false)
  })

  it('switches the ring colour exactly at 30, 50 and 80 percent', () => {
    expect([0, 29, 30, 49, 50, 79, 80, 100].map(toneOf)).toEqual(['error', 'error', 'bad', 'bad', 'good', 'good', 'very', 'very'])
  })

  it('converts a double tap into one event and not after the window or a player change', () => {
    const match = start(sampleMatch())
    const [a, b] = match.players.map(p => p.id)
    const tap = (m: MatchDoc, previous: Tap | null, player: string, time: number, grade: Grade = 'very') =>
      tapRating(m, previous, player, 'serve', grade, time)
    const first = tap(match, null, a, 0)
    const second = tap(first.match, first.tap, a, 300)
    expect(ratings(second.match).map(r => r.grade)).toEqual(['max'])
    expect(ratings(undo(second.match))).toHaveLength(0)
    expect(ratings(tap(first.match, first.tap, a, 301).match)).toHaveLength(2)
    expect(ratings(tap(first.match, first.tap, b, 100).match)).toHaveLength(2)
  })

  it('computes the approved formulas', () => {
    let match = start(sampleMatch())
    const player = match.players[0].id // Rolle AA
    const add = (grade: Grade, count: number) => {
      for (let i = 0; i < count; i++) match = append(match, { type: 'rating', playerId: player, discipline: 'attack', grade, attackType: 'lob' })
    }
    add('error', 3); add('blocked', 2); add('bad', 4); add('good', 6); add('max', 5)
    let attack = disciplineStats(ratings(match), 'attack')
    expect(attack.performance).toBeCloseTo(52.5)
    expect(attack.pointRate).toBeCloseTo(25)
    expect(attack.efficiency).toBeCloseTo(0)
    add('good', 41)
    attack = disciplineStats(ratings(match), 'attack')
    expect(attack.performance).toBeCloseTo(67.62295, 4)
    expect(attack.pointRate).toBeCloseTo(8.19672, 4)
    const total = playerSummary(ratings(match))
    expect(total.performance).toBeCloseTo(67.62295, 4) // fehlende Disziplinen werden renormalisiert
    expect(total.missing).toHaveLength(4)
    expect(teamSummary([]).performance).toBeNull()
    expect(disciplineStats(ratings(match), 'serve').performance).toBeNull()
  })

  it('pools raw actions across matches and derives rally rates', () => {
    const build = (count: number, grade: Grade, date: string) => {
      let match = start({ ...sampleMatch(), date }, 'them')
      for (let i = 0; i < count; i++) match = append(match, { type: 'rating', playerId: match.players[0].id, discipline: 'serve', grade, attackType: null })
      return points(match, 'us', 2)
    }
    const series = progression([build(1, 'max', '2026-12-01'), build(3, 'error', '2026-12-02')])
    expect(series.at(-1)!.cumulative.performance).toBeCloseTo(25)
    const rally = rallySummary([build(1, 'max', '2026-12-01')])
    expect(rally.receiving).toMatchObject({ n: 1, won: 1, rate: 100 })
    expect(rally.serving).toMatchObject({ n: 1, won: 1 })
  })
})
