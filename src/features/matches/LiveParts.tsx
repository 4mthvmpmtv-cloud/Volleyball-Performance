import { memo, useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowUpFromDot, Hand, Shield, Volleyball, Zap } from 'lucide-react'
import { buttons, disciplineLabels, disciplines, gradeInfo, type Discipline, type Grade, type MatchPlayer } from './model'
import { formatPercent, playerSummary, toneOf, type Rating, type Summary } from './stats'

const holdMs = 600

/** Kurz antippen: +1. Gedrückt halten: genau ein Punkt weniger; das Loslassen vergibt dann nichts. */
export function PointButton({ label, onAdd, onRemove }: { label: string; onAdd: () => void; onRemove: () => void }) {
  const press = useRef({ timer: 0, consumed: false, x: 0, y: 0 })
  const [holding, setHolding] = useState(false)
  const stop = () => { window.clearTimeout(press.current.timer); setHolding(false) }
  useEffect(() => () => window.clearTimeout(press.current.timer), [])

  function down(event: PointerEvent) {
    if (event.button !== 0) return
    window.clearTimeout(press.current.timer)
    press.current = {
      consumed: false, x: event.clientX, y: event.clientY,
      timer: window.setTimeout(() => { press.current.consumed = true; setHolding(false); onRemove() }, holdMs),
    }
    setHolding(true)
  }
  function move(event: PointerEvent) {
    // Weggezogener Finger bricht ab, ohne zu zählen.
    if (holding && Math.hypot(event.clientX - press.current.x, event.clientY - press.current.y) > 40) {
      press.current.consumed = true
      stop()
    }
  }
  return <button type="button" className={'vp-plus' + (holding ? ' is-holding' : '')} aria-label={label} aria-description="Gedrückt halten zieht einen Punkt ab"
    onPointerDown={down} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onPointerLeave={stop}
    onContextMenu={event => event.preventDefault()} onKeyDown={() => { press.current.consumed = false }}
    onClick={() => {
      if (press.current.consumed) { press.current.consumed = false; return }
      onAdd()
    }}><span>+1</span></button>
}

const icons = { serve: Volleyball, block: Hand, reception: Shield, set: ArrowUpFromDot, attack: Zap }

export function RatingMatrix({ disabled, onRate }: { disabled: boolean; onRate: (discipline: Discipline, grade: Grade, time: number) => void }) {
  return <div className="vp-matrix" role="group" aria-label="Bewertung">
    {disciplines.map(discipline => {
      const Icon = icons[discipline]
      return <div key={discipline} className="vp-matrix-row" role="group" aria-label={disciplineLabels[discipline]}>
        <h2><Icon aria-hidden="true" /><span>{disciplineLabels[discipline]}</span></h2>
        {buttons[discipline].map(button => {
          const label = gradeInfo(discipline, button.grade, 2)!.label
          const double = button.double && gradeInfo(discipline, button.double, 2)!.label
          return <button type="button" key={button.grade} disabled={disabled} className={'vp-rate vp-rate-' + button.grade} data-testid={`rate-${discipline}-${button.grade}`}
            aria-label={`${disciplineLabels[discipline]} ${label}${double ? `, doppelt ${double}` : ''}`} onClick={event => onRate(discipline, button.grade, event.timeStamp)}>
            <b>{label}</b>{double && <small>{double}</small>}
          </button>
        })}
      </div>
    })}
  </div>
}

const byJersey = (a: MatchPlayer, b: MatchPlayer) => a.jersey.localeCompare(b.jersey, 'de', { numeric: true }) || a.name.localeCompare(b.name, 'de')

export function PlayerCards({ lineup, players, rows, selected, onSelect }: {
  lineup: string[]; players: MatchPlayer[]; rows: Rating[]; selected: string | null; onSelect: (id: string) => void
}) {
  const fielded = players.filter(player => lineup.includes(player.id)).sort(byJersey)
  return <ul className="vp-player-cards">{fielded.map(player => {
    const summary = playerSummary(rows.filter(row => row.playerId === player.id))
    return <li key={player.id}>
      <button type="button" aria-pressed={selected === player.id} onClick={() => onSelect(player.id)} title={summary.note || undefined}>
        <b>{player.jersey || '–'}</b>
        <span>{player.name}</span>
        <strong>{summary.performance === null ? '–' : formatPercent(summary.performance)}</strong>
        {/* kleine Stichprobe bleibt gekennzeichnet */}
        {summary.n > 0 && (summary.n < 5 || summary.performance === null) && <small>{summary.n} Akt.</small>}
      </button>
    </li>
  })}</ul>
}

const ringNames: Record<Discipline, string> = { ...disciplineLabels, reception: 'Annahme' }
const circumference = 2 * Math.PI * 44

const Ring = memo(function Ring({ discipline, value }: { discipline: Discipline; value: number | null }) {
  const share = value === null ? 0 : Math.min(100, Math.max(0, value))
  return <li className={'vp-gauge' + (value === null ? '' : ' vp-tone-' + toneOf(value))} data-testid={'ring-' + discipline}
    aria-label={`${disciplineLabels[discipline]}: ${value === null ? 'keine Daten' : formatPercent(value)}`}>
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle className="vp-gauge-track" cx="50" cy="50" r="44" />
      <circle className="vp-gauge-value" cx="50" cy="50" r="44" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - share / 100)} />
    </svg>
    <span aria-hidden="true"><small>{ringNames[discipline]}</small><strong>{formatPercent(value)}</strong></span>
  </li>
})

export function TeamRings({ summary }: { summary: Summary }) {
  return <ul className="vp-gauges">{disciplines.map(key => <Ring key={key} discipline={key} value={summary.byDiscipline[key].performance} />)}</ul>
}
