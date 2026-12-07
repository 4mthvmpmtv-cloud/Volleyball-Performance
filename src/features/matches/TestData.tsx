// Nur in der Testumgebung eingebunden. Ausschließlich frei erfundene Daten.
import { useState } from 'react'
import { Action, Card } from '../../design/components'
import { changeRoster } from '../teams/useRoster'
import type { Player } from '../teams/model'
import { saveMatch, saveTournament } from './store'
import { playedMatch, sampleMatch } from './testing'
import { useClub } from './useClub'

const teamName = 'Testmannschaft Mixed'
const people: [string, Player['primary'], Player['gender']][] = [
  ['Alex', 'AA', 'F'], ['Bente', 'MB', 'F'], ['Chris', 'Z', 'M'], ['Dana', 'AA', 'F'], ['Eli', 'MB', 'M'],
  ['Finn', 'DIA', 'M'], ['Gabi', 'L', 'F'], ['Henri', 'AA', 'M'], ['Ika', 'Z', 'F'], ['Jona', 'MB', 'M'],
]

export default function TestData() {
  const club = useClub()
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  if (club.kind !== 'ready') return null
  const value = club.value
  const exists = value.document.teams.some(team => team.name === teamName)

  async function create() {
    setBusy(true)
    setMessage('Wird angelegt …')
    try {
      const teamId = crypto.randomUUID()
      const seasonId = crypto.randomUUID()
      const players: Player[] = people.map(([first, primary, gender], index) => ({
        id: crypto.randomUUID(), firstName: first, lastName: 'Muster' + (index + 1), displayName: '', gender, primary, secondary: '', status: 'active', photo: '', mergedInto: null,
      }))
      await changeRoster(value, draft => {
        draft.teams.push({ id: teamId, name: teamName, system: '5-1', goal: '', archived: false })
        draft.seasons.push({ id: seasonId, name: 'Testsaison 2026/27', starts: '2026-09-01', ends: '2027-06-30', archived: false })
        draft.players.push(...players)
        draft.memberships.push(...players.map((player, index) => ({ id: crypto.randomUUID(), teamId, seasonId, playerId: player.id, jersey: String(index + 1), active: true })))
        for (const name of ['Beispielgegner Nord', 'Beispielgegner Süd', 'Beispielgegner West']) {
          if (!draft.opponents.some(row => row.name === name)) draft.opponents.push({ id: crypto.randomUUID(), name, club: '', league: '', logo: '', notes: '', archived: false, roster: [] })
        }
      })
      const base = {
        ...sampleMatch(), teamId, teamName, seasonId,
        players: players.map((player, index) => ({ id: player.id, name: player.firstName + ' ' + player.lastName, jersey: String(index + 1), role: player.primary, gender: player.gender })),
      }
      const tournamentId = crypto.randomUUID()
      await saveTournament({ id: tournamentId, name: 'Beispielturnier', teamId, seasonId, starts: '2026-12-05', ends: '2026-12-05', preset: 'mixed', closed: true, deleted: false })
      const games: [number, string, string, string | null][] = [
        [1, '2026-11-14', 'Beispielgegner Nord', null], [2, '2026-11-28', 'Beispielgegner Süd', null],
        [3, '2026-12-05', 'Beispielgegner West', tournamentId], [4, '2026-12-05', 'Beispielgegner Nord', tournamentId], [5, '2026-12-05', 'Beispielgegner Süd', tournamentId],
      ]
      for (const [seed, date, opponentName, tournament] of games) {
        await saveMatch({ ...playedMatch(seed, base), date, opponentName, tournamentId: tournament, competition: tournament ? 'tournament' : 'league' })
      }
      setMessage('Testmannschaft, fünf Beispielspiele und Beispielturnier angelegt.')
    } catch (reason) {
      setMessage(reason instanceof Error ? reason.message : 'Testdaten konnten nicht angelegt werden.')
    } finally { setBusy(false) }
  }

  return <Card title="Testdaten" className="vp-wide">
    <p>Legt eine erfundene Mannschaft mit zehn Spielern, Beispielspiele und ein Beispielturnier an.</p>
    <Action disabled={busy || exists} onClick={() => void create()}>{exists ? 'Testdaten sind vorhanden' : 'Testdaten anlegen'}</Action>
    {message && <p role="status">{message}</p>}
  </Card>
}
