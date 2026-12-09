import { describe, expect, it } from 'vitest'
import { addToTeam, doubleMemberships, emptyRoster, jumpHeight, mergePlayers, playerHistory, preservesHistory, removeFromTeam, rosterSchema, teamSquad, type Measurement, type Player } from './model'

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

  it('assigns players without a season, once per team, and removes only the assignment', () => {
    const data = structuredClone(emptyRoster)
    const p = { ...player('Lina', 'Test'), jersey: '7' }
    data.players.push(p)
    const [first, second] = [crypto.randomUUID(), crypto.randomUUID()]
    for (const id of [first, second]) data.teams.push({ id, name: id, archived: false, system: '', goal: '' })
    addToTeam(data, first, p.id)
    addToTeam(data, first, p.id)
    addToTeam(data, second, p.id)
    expect(data.memberships).toHaveLength(2)
    expect(rosterSchema.safeParse(data).success).toBe(true)
    const before = structuredClone(data)
    removeFromTeam(data, first, p.id)
    expect(teamSquad(data, first)).toEqual([])
    expect(teamSquad(data, second)).toHaveLength(1)
    expect(data.players).toEqual(before.players)
    expect(preservesHistory(before, data)).toBe(true)
    addToTeam(data, first, p.id)
    expect(data.memberships).toHaveLength(2)
    data.memberships.shift()
    expect(preservesHistory(before, data)).toBe(false)
  })

  it('keeps older season assignments readable and removable', () => {
    const data = structuredClone(emptyRoster)
    const p = player('Mara', 'Test')
    data.players.push(p)
    const teamId = crypto.randomUUID()
    const seasonId = crypto.randomUUID()
    data.teams.push({ id: teamId, name: 'Team A', archived: false, system: '', goal: '' })
    data.seasons.push({ id: seasonId, name: '2025/26', archived: true, starts: '', ends: '' })
    data.memberships.push({ id: crypto.randomUUID(), teamId, playerId: p.id, seasonId, jersey: '07', active: true })
    expect(rosterSchema.safeParse(data).success).toBe(true)
    expect(teamSquad(data, teamId)).toHaveLength(1)
    const before = structuredClone(data)
    removeFromTeam(data, teamId, p.id)
    expect(preservesHistory(before, data)).toBe(true)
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

  it('rejects new double assignments but keeps older ones saveable', () => {
    const data = structuredClone(emptyRoster)
    const target = player('Nele', 'Test')
    const source = player('Nele', 'Test')
    data.players.push(target, source)
    const teamId = crypto.randomUUID()
    const seasonId = crypto.randomUUID()
    data.teams.push({ id: teamId, name: 'Team A', archived: false, system: '', goal: '' })
    data.seasons.push({ id: seasonId, name: '2025/26', archived: false, starts: '', ends: '' })
    addToTeam(data, teamId, target.id)
    data.memberships.push({ id: crypto.randomUUID(), teamId, seasonId, playerId: source.id, jersey: '', active: true })
    const before = structuredClone(data)
    // Zusammenführen darf keine zweite aktive Zuordnung erzeugen.
    mergePlayers(data, source.id, target.id)
    expect(doubleMemberships(data).size).toBe(0)
    expect(preservesHistory(before, data)).toBe(true)
    const doubled = structuredClone(data)
    doubled.memberships.find(row => row.playerId === target.id && row.seasonId === seasonId)!.active = true
    expect(preservesHistory(data, doubled)).toBe(false)
    expect(preservesHistory(doubled, structuredClone(doubled))).toBe(true)
    removeFromTeam(doubled, teamId, target.id)
    expect(preservesHistory(data, doubled)).toBe(true)
  })
})
