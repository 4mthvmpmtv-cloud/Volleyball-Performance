import { memo, useState, type CSSProperties } from 'react'
import { Volleyball } from 'lucide-react'
import type { MatchPlayer } from './model'

/** Spalte/Zeile je Position P1..P6 bei Netz rechts: links Hinterfeld (P5, P6, P1), rechts Vorderfeld (P4, P3, P2). */
const cells = [[0, 2], [1, 2], [1, 1], [1, 0], [0, 0], [0, 1]] as const
/** Netz links: dieselbe Aufstellung um 180° gedreht. */
const courtCell = (position: number, mirrored: boolean): readonly [number, number] => {
  const [column, row] = cells[position]
  return mirrored ? [1 - column, 2 - row] : [column, row]
}

type Props = {
  lineup: string[]; players: MatchPlayer[]; selected: string | null; serving?: boolean; libero?: string | null
  /** Spieler, für den der Libero auf dem Feld steht */
  liberoFor?: string | null
  mirrored?: boolean; onSelect: (id: string, index: number) => void
}

export const Court = memo(function Court({ lineup, players, selected, serving, libero, liberoFor, mirrored = false, onSelect }: Props) {
  // Die Karte folgt dem Spieler, damit sie bei einer Rotation gleitet. Beim Libero folgt sie dem
  // ersetzten Spieler, damit auch der automatische Rücktausch ohne Sprung erscheint.
  const cards = [0, 1, 2, 3, 4, 5].map(index => {
    const id = lineup[index]
    return { index, id, key: (id && id === libero && liberoFor) || id || 'frei-' + index }
  })
  // Feste Reihenfolge im Dokument: umgehängte Elemente würden ihre Bewegung abbrechen.
  cards.sort((a, b) => a.key.localeCompare(b.key))

  return <div className={'vp-court' + (mirrored ? ' is-mirrored' : '')}>
    <div className="vp-floor">
      <div className="vp-half-own">
        <i className="vp-attack-line" aria-hidden="true" />
        {/* Beim Seitenwechsel wird neu aufgebaut, statt quer über das Feld zu gleiten. */}
        <div className="vp-positions" key={String(mirrored)}>
          {cards.map(({ index, id, key }) => {
            const player = players.find(entry => entry.id === id)
            const [column, row] = courtCell(index, mirrored)
            const isLibero = Boolean(id) && id === libero
            const server = index === 0 && serving
            return <div key={key} className="vp-slot" data-position={index + 1} style={{ '--column': column, '--row': row } as CSSProperties}>
              <button type="button" className={'vp-player' + (isLibero ? ' is-libero' : '') + (selected && selected === id ? ' is-selected' : '') + (server ? ' is-server' : '')}
                aria-pressed={Boolean(selected) && selected === id} onClick={() => onSelect(id, index)}>
                <small>P{index + 1}</small>
                <b>{player?.jersey || '–'}</b>
                <span>{player?.name ?? 'frei'}</span>
                <small>{isLibero ? 'Libero' : player?.role}</small>
                {server && <i className="vp-server" title="Aufschlag"><Volleyball aria-hidden="true" /><span className="vp-sr">Aufschlag</span></i>}
              </button>
            </div>
          })}
        </div>
      </div>
      <i className="vp-net" aria-hidden="true" />
      <div className="vp-half-other" aria-hidden="true"><i className="vp-attack-line" /></div>
    </div>
  </div>
})

/** Aufstellung bearbeiten: zwei Spieler antippen tauscht, Bankspieler antippen ersetzt. */
export function CourtPicker({ lineup, players, libero, mirrored, onChange }: { lineup: string[]; players: MatchPlayer[]; libero: string | null; mirrored?: boolean; onChange: (lineup: string[]) => void }) {
  const [first, setFirst] = useState<number | null>(null)
  const bench = players.filter(player => !lineup.includes(player.id) && player.id !== libero)
  function select(_id: string, index: number) {
    if (first === null) return setFirst(index)
    const next = [...lineup]
    ;[next[first], next[index]] = [next[index], next[first]]
    setFirst(null)
    onChange(next)
  }
  return <div>
    <Court lineup={lineup} players={players} mirrored={mirrored} selected={first === null ? null : lineup[first]} onSelect={select} />
    <p className="vp-hint">{first === null ? 'Zwei Positionen antippen zum Tauschen.' : `P${first + 1} gewählt: zweite Position oder Bankspieler antippen.`}</p>
    <div className="vp-bench">{bench.map(player => <button type="button" key={player.id} disabled={first === null} onClick={() => {
      const next = [...lineup]
      next[first!] = player.id
      setFirst(null)
      onChange(next)
    }}><b>{player.jersey || '–'}</b> {player.name}</button>)}</div>
  </div>
}
