import type { Team } from '../teams/model'
import type { MatchDoc, TournamentDoc } from './model'

/** Frei zusammengestellte Mannschaften behalten je Name dieselbe Kennung, damit Auswertungen zusammenpassen. */
export function freeTeamId(name: string, teams: Team[], matches: MatchDoc[], tournaments: TournamentDoc[]) {
  const key = name.trim().toLocaleLowerCase('de')
  const fixed = new Set(teams.map(team => team.id))
  const known = [...matches, ...tournaments].find(row => !fixed.has(row.teamId) && row.teamName?.trim().toLocaleLowerCase('de') === key)
  return known?.teamId ?? crypto.randomUUID()
}
