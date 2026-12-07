import { useState } from 'react'
import type { MatchPlayer } from './model'

// Eigenes Halbfeld, Netz rechts: Spalte 1 hinten (P5, P6, P1), Spalte 2 vorne (P4, P3, P2).
const cells = [4, 3, 5, 2, 0, 1]

export function Court({ lineup, players, selected, serving, libero, mirrored, onSelect }: {
  lineup: string[]; players: MatchPlayer[]; selected: string | null; serving?: boolean; libero?: string | null; mirrored?: boolean; onSelect: (id: string, index: number) => void
}) {
  // Auf der rechten Seite um 180° gedreht, Netz links.
  const order = mirrored ? cells.toReversed() : cells
  return <div className={'vp-court' + (mirrored ? ' is-mirrored' : '')}>{order.map(index => {
    const player = players.find(entry => entry.id === lineup[index])
    return <button type="button" key={index} className={(lineup[index] === libero ? 'is-libero ' : '') + (selected && selected === lineup[index] ? 'is-selected' : '')}
      aria-pressed={selected === lineup[index]} onClick={() => onSelect(lineup[index], index)}>
      <small>P{index + 1}{index === 0 && serving ? ' · Aufschlag' : ''}{lineup[index] === libero ? ' · Libero' : ''}</small>
      <b>{player?.jersey || '–'}</b>
      <span>{player?.name ?? 'frei'}</span>
      <small>{player?.role}</small>
    </button>
  })}</div>
}

/** Aufstellung bearbeiten: zwei Spieler antippen tauscht, Bankspieler antippen ersetzt. */
export function CourtPicker({ lineup, players, libero, onChange }: { lineup: string[]; players: MatchPlayer[]; libero: string | null; onChange: (lineup: string[]) => void }) {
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
    <Court lineup={lineup} players={players} selected={first === null ? null : lineup[first]} onSelect={select} />
    <p className="vp-hint">{first === null ? 'Zwei Positionen antippen zum Tauschen.' : `P${first + 1} gewählt: zweite Position oder Bankspieler antippen.`}</p>
    <div className="vp-bench">{bench.map(player => <button type="button" key={player.id} disabled={first === null} onClick={() => {
      const next = [...lineup]
      next[first!] = player.id
      setFirst(null)
      onChange(next)
    }}><b>{player.jersey || '–'}</b> {player.name}</button>)}</div>
  </div>
}
