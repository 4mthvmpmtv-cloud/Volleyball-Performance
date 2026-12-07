import { describe, expect, it } from 'vitest'
import { copyRoster, emptyRoster, jumpHeight, mergePlayers, playerHistory, preservesHistory, rosterSchema, type Measurement, type Player } from './model'
import { exportRosterCsv, previewRosterCsv } from './csv'

function player(firstName: string, lastName: string): Player {
  return { id: crypto.randomUUID(), firstName, lastName, displayName: '', gender: '', primary: 'AA',
    secondary: '', status: 'active', photo: '', mergedInto: null }
}

const sport = (playerId: string): Measurement => ({
  id: crypto.randomUUID(), playerId, date: '2026-12-05', kind: 'block', height: null, weight: null,
  standingOne: 214, standingTwo: 218, reached: 275, basis: 'two', corrects: null,
})

describe('club roster rules', () => {
  it('uses the recorded reach for the selected method and preserves missing values', () => {
    const record = sport(player('Ada', 'Test').id)
    expect(jumpHeight(record)).toBe(57)
    expect(jumpHeight({ ...record, standingTwo: null })).toBe(null)
    expect(jumpHeight({ ...record, reached: null })).toBe(null)
  })

  it('copies memberships with stable player IDs and keeps archived history', () => {
    const data = structuredClone(emptyRoster)
    const p = player('Lina', 'Test')
    data.players.push(p)
    const teamId = crypto.randomUUID()
    const old = crypto.randomUUID()
    const next = crypto.randomUUID()
    data.teams.push({ id: teamId, name: 'Team A', archived: false, system: '', goal: '' })
    data.seasons.push(...[old, next].map(id => ({ id, name: id, archived: false, starts: '', ends: '' })))
    data.memberships.push({ id: crypto.randomUUID(), teamId, playerId: p.id, seasonId: old, jersey: '07', active: true })
    const before = structuredClone(data)
    copyRoster(data, teamId, old, next)
    copyRoster(data, teamId, old, next)
    expect(data.memberships).toHaveLength(2)
    expect(data.memberships[0]).toEqual(before.memberships[0])
    expect(data.memberships[1]).toMatchObject({ playerId: p.id, jersey: '07', seasonId: next })
    expect(preservesHistory(before, data)).toBe(true)
    data.memberships.shift()
    expect(preservesHistory(before, data)).toBe(false)
  })

  it('keeps the original profile and measurement after controlled merging', () => {
    const data = structuredClone(emptyRoster)
    const first = player('Ada', 'Berlin')
    const second = player('Ada', 'Berlin')
    data.players.push(first, second)
    data.measurements.push(sport(first.id))
    const before = structuredClone(data)
    mergePlayers(data, first.id, second.id)
    expect(data.players[0]).toMatchObject({ status: 'archived', mergedInto: second.id })
    expect(data.measurements).toEqual(before.measurements)
    expect(playerHistory(data, second.id)).toEqual(new Set([second.id, first.id]))
    expect(rosterSchema.safeParse(data).success).toBe(true)
    expect(preservesHistory(before, data)).toBe(true)
    data.measurements[0].reached = 255
    expect(preservesHistory(before, data)).toBe(false)
  })

  it('round-trips CSV punctuation, Unicode and escaped formula text, then detects duplicates', () => {
    const athlete = player('=Éva', 'Müller; "Nord"')
    const csv = exportRosterCsv([{ player: athlete, jersey: '07' }])
    expect(csv).toContain('"\'=Éva"')
    const transferred = previewRosterCsv(csv, [])
    expect(transferred.errors).toEqual([])
    expect(transferred.valid[0]).toMatchObject({ player: { firstName: athlete.firstName, lastName: athlete.lastName }, jersey: '07' })
    expect(previewRosterCsv(csv, [athlete]).errors).toHaveLength(1)
    expect(previewRosterCsv(csv.replace(/"AA"/, '"INVALID"'), []).errors).toHaveLength(1)
    expect(() => previewRosterCsv('Vorname;Irgendwas\nAda;Nord', [])).toThrow()
  })
})
