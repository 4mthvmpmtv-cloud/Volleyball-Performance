import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { comparePlayers, jerseyOf, nameKey, playerName, teamsOf, type Player, type Roster } from './model'

/**
 * Auswahlliste aller aktiven Spieler mit Plus und Minus. Bleibt für mehrere Eingaben geöffnet.
 * Ohne `remove` (Mannschaftszuordnung) stehen bereits Ausgewählte nicht in der Liste.
 */
export function PlayerPicker({ data, selected, teamId, add, remove }: {
  data: Roster; selected: Set<string>; teamId?: string; add: (player: Player) => void; remove?: (player: Player) => void
}) {
  const [query, setQuery] = useState('')
  const needle = query.trim().toLocaleLowerCase('de')
  const players = data.players.filter(player => player.status === 'active' && !player.mergedInto).toSorted(comparePlayers)
  const offered = remove ? players : players.filter(player => !selected.has(player.id))
  const found = offered.filter(player => (nameKey(player) + ' ' + playerName(player) + ' ' + jerseyOf(data, player, teamId)).toLocaleLowerCase('de').includes(needle))
  return <div className="vp-picker">
    <input type="search" aria-label="Spieler suchen" placeholder="Spieler suchen" value={query} onChange={event => setQuery(event.target.value)} />
    <p aria-live="polite">{selected.size} {remove ? 'ausgewählt' : 'in der Mannschaft'}</p>
    {!players.length && <p>Noch keine Spieler angelegt. <a href="#app/team">Zur Spielerverwaltung</a></p>}
    {players.length > 0 && !offered.length && <p>Keine weiteren Spieler verfügbar.</p>}
    <ul>{found.map(player => {
      const on = selected.has(player.id)
      const jersey = jerseyOf(data, player, teamId)
      return <li key={player.id} className={on ? 'is-on' : undefined}>
        <span><strong>{playerName(player)}</strong><small>{[jersey && 'Nr. ' + jersey, player.primary, teamsOf(data, player.id).map(team => team.name).join(', ')].filter(Boolean).join(' · ')}</small></span>
        <button type="button" className="vp-icon vp-team-toggle" aria-label={playerName(player) + (on ? ' entfernen' : ' hinzufügen')}
          onClick={() => (on && remove ? remove : add)(player)}>{on ? <Minus /> : <Plus />}</button>
      </li>
    })}</ul>
  </div>
}
