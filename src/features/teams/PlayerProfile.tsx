import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Action, Bento, Card, DataTable } from '../../design/components'
import { ringNames } from '../matches/LiveParts'
import { disciplineLabels, disciplines } from '../matches/model'
import { PerformanceRing } from '../matches/PerformanceRing'
import { playerSummary, ratings } from '../matches/stats'
import { useRecords } from '../matches/store'
import { Avatar } from './forms'
import { jerseyOf, jumpHeight, measurementKinds, playerHistory, playerName, states, teamsOf, tests, type Measurement, type Player, type Roster } from './model'

function shown(value: number | null | undefined, unit = 'cm') {
  return value == null ? '—' : new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 }).format(value) + ' ' + unit
}

const jumpTests = measurementKinds.filter(kind => kind !== 'body')

function Trend({ entries }: { entries: Measurement[] }) {
  const [discipline, setDiscipline] = useState('')
  const [metric, setMetric] = useState<'jump' | 'reach'>('jump')
  const rows = entries.filter(row => row.kind !== 'body' && (!discipline || row.kind === discipline))
  const points = rows.flatMap(row => {
    const value = metric === 'jump' ? jumpHeight(row) : row.reached
    return value === null ? [] : [{ row, value }]
  })
  const lower = Math.min(...points.map(point => point.value))
  const span = Math.max(1, Math.max(...points.map(point => point.value)) - lower)
  const series = new Map<string, { row: Measurement; value: number; index: number }[]>()
  points.forEach((point, index) => {
    const key = point.row.kind + '/' + point.row.basis
    const group = series.get(key) ?? []
    group.push({ ...point, index })
    series.set(key, group)
  })
  return <>
    <div className="vp-team-filters">
      <label>Test <select value={discipline} onChange={event => setDiscipline(event.target.value)} aria-label="Testverlauf">
        <option value="">Alle Sprungtests</option>
        {jumpTests.map(kind => <option key={kind} value={kind}>{tests[kind]}</option>)}
      </select></label>
      <label>Messwert <select value={metric} onChange={event => setMetric(event.target.value as 'jump' | 'reach')}>
        <option value="jump">Sprunghöhe</option><option value="reach">Reichhöhe</option>
      </select></label>
    </div>
    {points.length ? <>
      <svg viewBox="0 0 360 112" className="vp-team-chart" role="img" aria-label="Messverlauf. Einzelwerte stehen in der Messhistorie.">
        {[12, 41, 70, 99].map(y => <line key={y} x1={12} x2={348} y1={y} y2={y} />)}
        {Array.from(series.entries()).map(([key, measurements], color) => {
          const coordinates = measurements.map(point => [
            12 + point.index * 336 / Math.max(1, points.length - 1),
            99 - (point.value - lower) * 85 / span,
          ])
          return <g key={key} className={'vp-team-series vp-team-series-' + (color % 4)}>
            <polyline points={coordinates.map(([x, y]) => x + ',' + y).join(' ')} />
            {coordinates.map(([x, y], i) => <circle key={measurements[i].row.id} cx={x} cy={y} r={3} />)}
          </g>
        })}
      </svg>
      <ul className="vp-team-legend">{Array.from(series.keys()).map((key, index) => {
        const [kind, basis] = key.split('/') as [Measurement['kind'], string]
        return <li key={key} className={'vp-team-series-' + (index % 4)}>{tests[kind]} · {basis === 'two' ? 'beidarmig' : 'einarmig'}</li>
      })}</ul>
    </> : <p>Für diesen Verlauf sind noch keine vergleichbaren Messwerte erfasst.</p>}
  </>
}

const genders = { '': 'Keine Angabe', F: 'Weiblich', M: 'Männlich', X: 'Divers' }

/** Anzahl nur bei kleiner Stichprobe nennen, wie auf den Karten im Live-Spiel. */
const small = (n: number) => n > 0 && n < 5 ? <small>{n} Akt.</small> : null

function Performance({ profiles }: { profiles: Set<string> }) {
  const { matches, loaded } = useRecords()
  const played = matches.filter(match => !match.deleted).map(match => ratings(match).filter(row => profiles.has(row.playerId))).filter(rows => rows.length)
  const summary = playerSummary(played.flat())
  if (!loaded && !played.length) return <p>Lädt …</p>
  return <div className="vp-profile-performance">
    <figure className="vp-profile-total">
      <PerformanceRing testId="profile-total" value={summary.performance} label="Gesamtperformance" />
      <figcaption>Gesamtperformance{small(summary.n)}</figcaption>
    </figure>
    <ul className="vp-profile-rings">{disciplines.map(key => <li key={key}>
      <span className="vp-ring-fit"><PerformanceRing testId={'profile-' + key} value={summary.byDiscipline[key].performance} label={disciplineLabels[key]} /></span>
      <span>{ringNames[key]}{small(summary.byDiscipline[key].n)}</span>
    </li>)}</ul>
    {played.length ? <dl className="vp-team-metrics">
      <div><dt>Spiele</dt><dd>{played.length}</dd></div>
      <div><dt>Aktionen</dt><dd>{summary.n}</dd></div>
    </dl> : <p>Noch keine erfassten Spielaktionen.</p>}
  </div>
}

export function PlayerProfile({ data, player, origin, position, total, step, back, edit, measure, manage }: {
  data: Roster; player: Player; origin: string; position: number; total: number; step: (offset: number) => void
  back: () => void; edit: () => void; measure: (correction?: Measurement) => void; manage: boolean
}) {
  const profiles = playerHistory(data, player.id)
  const history = data.measurements.filter(row => profiles.has(row.playerId)).toSorted((a, b) => a.date.localeCompare(b.date))
  const corrected = new Set(history.map(row => row.corrects))
  const current = history.filter(row => !corrected.has(row.id))
  const latest = <K extends 'height' | 'weight' | 'standingOne' | 'standingTwo'>(field: K) =>
    current.findLast(row => row[field] !== null)?.[field] ?? null
  return <>
    <div className="vp-team-actions"><Action onClick={back}><ChevronLeft />Zurück: {origin}</Action>
      {manage && <><Action onClick={edit}>Profil bearbeiten</Action><Action onClick={() => measure()}>Messung erfassen</Action></>}
    </div>
    <header className="vp-switcher vp-card">
      <button type="button" className="vp-icon" aria-label="Vorheriger Spieler" disabled={total < 2} onClick={() => step(-1)}><ChevronLeft /></button>
      <div aria-live="polite"><h2>{playerName(player)}</h2><small>{position} von {total} · {origin}</small></div>
      <button type="button" className="vp-icon" aria-label="Nächster Spieler" disabled={total < 2} onClick={() => step(1)}><ChevronRight /></button>
    </header>
    <Bento key={player.id}>
      <Card className="vp-wide" title={<span className="vp-team-person"><Avatar player={player} />Spielerdaten</span>}>
        <dl className="vp-team-metrics">
          <div><dt>Name</dt><dd>{player.firstName} {player.lastName}</dd></div>
          <div><dt>Trikotnummer</dt><dd>{jerseyOf(data, player) || '—'}</dd></div>
          <div><dt>Positionen</dt><dd>{player.primary}{player.secondary ? ' · ' + player.secondary : ''}</dd></div>
          <div><dt>Geschlecht</dt><dd>{genders[player.gender]}</dd></div>
          <div><dt>Status</dt><dd>{states[player.status]}</dd></div>
          <div><dt>Mannschaften</dt><dd>{teamsOf(data, player.id).map(team => team.name).join(' · ') || 'Ohne Mannschaft'}</dd></div>
        </dl>
      </Card>
      <Card className="vp-wide" title="Einzelspielerperformance"><Performance profiles={profiles} /></Card>
      <Card className="vp-team-full" title="Athletik">
        <dl className="vp-team-metrics">
          <div><dt>Körpergröße</dt><dd>{shown(latest('height'))}</dd></div>
          <div><dt>Körpergewicht</dt><dd>{shown(latest('weight'), 'kg')}</dd></div>
          <div><dt>Standreichhöhe einarmig</dt><dd>{shown(latest('standingOne'))}</dd></div>
          <div><dt>Standreichhöhe beidarmig</dt><dd>{shown(latest('standingTwo'))}</dd></div>
        </dl>
      </Card>
      {jumpTests.map(kind => {
        const last = current.findLast(row => row.kind === kind)
        const comparable = last ? current.filter(row => row.kind === kind && row.basis === last.basis) : []
        const jumps = comparable.flatMap(row => jumpHeight(row) ?? [])
        const prior = comparable.at(-2)
        const recent = last ? jumpHeight(last) : null
        const previous = prior ? jumpHeight(prior) : null
        return <Card key={kind} title={tests[kind]}>
          <dl className="vp-team-stats">
            <div><dt>Bestwert</dt><dd>{shown(jumps.length ? Math.max(...jumps) : null)}</dd></div>
            <div><dt>Erreichte Höhe</dt><dd>{shown(last?.reached)}</dd></div>
            <div><dt>Letzte Messung</dt><dd>{last?.date ?? '—'}</dd></div>
            <div><dt>Veränderung</dt><dd>{shown(recent !== null && previous !== null ? recent - previous : null)}</dd></div>
          </dl>
        </Card>
      })}
      <Card className="vp-wide" title="Reichhöhen">
        <div className="vp-team-reach">
          <svg viewBox="0 0 96 120" className="vp-team-silhouette" aria-hidden="true">
            <circle cx="45" cy="33" r="8" /><path d="M45 42v34m0-31L24 69m21-24L61 15m-16 60L34 111m11-36l14 36M65 15h25M60 43h30M60 68h30" />
          </svg>
          <dl className="vp-team-stats">
            <div><dt>Stand einarmig</dt><dd>{shown(latest('standingOne'))}</dd></div>
            <div><dt>Angriffsreichhöhe</dt><dd>{shown(current.findLast(row => row.kind === 'attack')?.reached)}</dd></div>
            <div><dt>Blockreichhöhe</dt><dd>{shown(current.findLast(row => row.kind === 'block')?.reached)}</dd></div>
          </dl>
        </div>
      </Card>
      <Card className="vp-wide" title="Entwicklungsverlauf"><Trend entries={current} /></Card>
      <Card className="vp-team-full" title="Messhistorie">
        {history.length ? <DataTable caption="Datierte Messungen" headings={['Datum', 'Test', 'Reichhöhe', 'Sprunghöhe', 'Status / Aktion']}
          rows={history.toReversed().map(row => ({ key: row.id, cells: [
            row.date, tests[row.kind], shown(row.reached), shown(jumpHeight(row)),
            corrected.has(row.id) ? 'Korrigiert' : manage ? <Action onClick={() => measure(row)}>Korrigieren</Action> : 'Aktuell',
          ] }))} /> : <p>Keine Messung vorhanden.</p>}
      </Card>
    </Bento>
  </>
}
