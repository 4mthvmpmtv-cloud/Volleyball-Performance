import { describe, expect, it } from 'vitest'
import { playerReport, reportFileName, teamReport } from './report'
import { playedMatch } from './testing'

const text = (bytes: Uint8Array) => new TextDecoder('latin1').decode(bytes)

describe('reports', () => {
  it('creates team, player and tournament PDFs from raw events', () => {
    const matches = [playedMatch(1), playedMatch(2), playedMatch(3)]
    const team = text(teamReport(matches, 'Testturnier'))
    expect(team).toMatch('%PDF-1.4')
    expect(team).toMatch('Leistungsentwicklung')
    expect(team).toMatch('%%EOF')
    const ids = matches[0].players.map(player => player.id)
    const players = text(playerReport(matches, 'Testturnier', ids.slice(0, 2)))
    expect(players).toMatch('die Spiele')
    expect(players).not.toMatch('Person 3')
    expect(text(playerReport([matches[0]], 'Team B', [ids[0]]))).toMatch('Person 1')
    expect(reportFileName(matches, 'Winter Cup', 'Mannschaft')).toBe('2026-12-08_Winter-Cup_Mannschaft.pdf')
  })
})
