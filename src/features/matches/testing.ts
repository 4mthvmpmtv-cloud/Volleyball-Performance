// Synthetische Daten ausschließlich für automatisierte Tests.
import { append, setWinner, replay, tapRating } from './engine.js'
import { buttons, disciplines, rulePresets, attackTypes, type MatchDoc, type Role, type Side } from './model.js'

export function sampleMatch(): MatchDoc {
  const roles: Role[] = ['AA', 'MB', 'Z', 'AA', 'MB', 'DIA', 'L', 'AA', 'Z']
  return {
    id: crypto.randomUUID(), date: '2026-12-08', createdAt: '2026-12-08T09:00:00.000Z', updatedAt: '2026-12-08T09:00:00.000Z',
    teamId: crypto.randomUUID(), teamName: 'Team A', seasonId: crypto.randomUUID(), opponentName: 'Team B', competition: 'league',
    tournamentId: null, system: '5-1', rules: { ...rulePresets.league.rules }, deleted: false, events: [],
    players: roles.map((role, index) => ({ id: crypto.randomUUID(), name: 'Person ' + (index + 1), jersey: String(index + 1), role, gender: index < 2 ? 'F' as const : 'M' as const })),
  }
}

/** Vollständiges Spiel mit reproduzierbaren Aktionen. Alle Spiele nutzen denselben Kader. */
export function playedMatch(seed: number, base: MatchDoc = shared): MatchDoc {
  let state = seed * 9301 + 49297
  const random = (limit: number) => { state = (state * 9301 + 49297) % 233280; return Math.floor(state / 233280 * limit) }
  let match: MatchDoc = { ...base, id: crypto.randomUUID(), createdAt: `2026-12-08T0${seed}:00:00.000Z`, opponentName: 'Gegner ' + seed, events: [], rules: { ...rulePresets.short.rules } }
  let time = 0
  for (let number = 0; number < 3 && replay(match).setsWon.us < 2 && replay(match).setsWon.them < 2; number++) {
    match = append(match, { type: 'setStart', lineup: match.players.slice(0, 6).map(p => p.id), serving: number % 2 ? 'them' : 'us', side: 'left', libero: match.players[6].id })
    while (!setWinner(match, replay(match).current!)) {
      const court = replay(match).current!.lineup
      for (let i = 0; i <= random(3); i++) {
        const discipline = disciplines[random(5)]
        const button = buttons[discipline][random(3)]
        const player = court[random(6)]
        const type = attackTypes[random(4)]
        const first = tapRating(match, null, player, discipline, button.grade, type, time += 1000)
        match = button.double && random(100) < 30 ? tapRating(first.match, first.tap, player, discipline, button.grade, type, time += 100).match : first.match
      }
      const team: Side = random(100) < 52 ? 'us' : 'them'
      match = append(match, { type: 'point', team })
    }
    match = append(match, { type: 'setEnd' })
  }
  return append(match, { type: 'matchEnd', incomplete: false })
}
const shared = sampleMatch()
