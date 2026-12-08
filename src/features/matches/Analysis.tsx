import { useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, Download, Share2 } from 'lucide-react'
import { Action, Card } from '../../design/components'
import { replay } from './engine'
import { attackLabels, disciplineLabels, disciplines, scale, type Discipline, type MatchDoc } from './model'
import { playerReport, reportFileName, teamReport } from './report'
import { attackSummary, chronological, formatPercent, formatSigned, playerSummary, progression, rallySummary, ratings, record, teamSummary, type Rating, type Summary } from './stats'
import { useRecords } from './store'
import { dateText, go, Kpi, Lines, Radar, Sample, Segments } from './ui'

function useScope(kind: string | undefined, id: string | undefined) {
  const { matches, tournaments, loaded } = useRecords()
  const alive = chronological(matches.filter(match => !match.deleted))
  const [team, setTeam] = useState('')
  const teams = [...new Map(alive.map(match => [match.teamId, match.teamName])).entries()]
  const teamId = team || alive.at(-1)?.teamId || ''
  if (kind === 'match') {
    const match = alive.find(row => row.id === id)
    return { loaded, matches: match ? [match] : [], title: match ? 'Spiel gegen ' + match.opponentName : 'Spiel', teams: [], teamId, setTeam }
  }
  if (kind === 'tournament') {
    const tournament = tournaments.find(row => row.id === id)
    return { loaded, matches: alive.filter(match => match.tournamentId === id), title: tournament?.name ?? 'Turnier', teams: [], teamId, setTeam }
  }
  if (kind === 'selection') {
    const ids = new Set(id?.split(','))
    return { loaded, matches: alive.filter(match => ids.has(match.id)), title: 'Ausgewählte Spiele', teams: [], teamId, setTeam }
  }
  return { loaded, matches: alive.filter(match => match.teamId === teamId), title: 'Alle Spiele', teams, teamId, setTeam }
}

async function deliver(bytes: Uint8Array<ArrayBuffer>, name: string, share: boolean) {
  const file = new File([bytes], name, { type: 'application/pdf' })
  if (share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: name })
    return
  }
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

function Details({ summary }: { summary: Summary }) {
  return <div className="vp-table-wrap"><table>
    <thead><tr><th>Disziplin</th><th>Leistung</th><th>Positiv</th><th>Fehler</th><th>Punktquote</th><th>Effizienz</th><th>Aktionen</th></tr></thead>
    <tbody>{disciplines.map(key => {
      const stats = summary.byDiscipline[key]
      return <tr key={key}><th scope="row">{disciplineLabels[key]}</th><td><b>{formatPercent(stats.performance)}</b></td><td>{formatPercent(stats.positive)}</td>
        <td>{formatPercent(stats.errorRate)}</td><td>{formatPercent(stats.pointRate)}</td><td>{formatSigned(stats.efficiency)}</td><td><Sample n={stats.n} /></td></tr>
    })}</tbody>
  </table></div>
}

function Distribution({ summary }: { summary: Summary }) {
  return <div className="vp-distribution">{disciplines.map(key => {
    const stats = summary.byDiscipline[key]
    return <div key={key}><span>{disciplineLabels[key]}</span>
      <div className="vp-bar" role="img" aria-label={scale[key].map(entry => `${entry.label} ${stats.counts[entry.grade] ?? 0}`).join(', ')}>
        {scale[key].map(entry => stats.counts[entry.grade] ? <i key={entry.grade} className={'vp-rate-' + entry.grade} style={{ flexGrow: stats.counts[entry.grade] }} title={`${entry.label}: ${stats.counts[entry.grade]}`}>{stats.counts[entry.grade]}</i> : null)}
      </div></div>
  })}
    <p className="vp-hint">Von links: Fehler · Geblockt · Schlecht · Gut · Sehr gut · Ass/Killblock/Direkter Angriffspunkt</p>
  </div>
}

function Attacks({ rows }: { rows: Rating[] }) {
  const entries = attackSummary(rows).filter(entry => entry.n)
  return <div className="vp-table-wrap"><table><thead><tr><th>Angriffsart</th><th>Leistung</th><th>Punktquote</th><th>Effizienz</th><th>Angriffe</th></tr></thead>
    <tbody>{entries.map(entry => <tr key={entry.type ?? 'none'}><th scope="row">{entry.type ? attackLabels[entry.type] : 'ohne Angabe'}</th><td>{formatPercent(entry.performance)}</td>
      <td>{formatPercent(entry.pointRate)}</td><td>{formatSigned(entry.efficiency)}</td><td><Sample n={entry.n} /></td></tr>)}</tbody></table></div>
}

const trend = (entries: ReturnType<typeof progression>) => [
  { name: 'Gesamt', values: entries.map(entry => entry.single.performance) },
  ...disciplines.map((key: Discipline) => ({ name: disciplineLabels[key], values: entries.map(entry => entry.single.byDiscipline[key].performance) })),
]

export default function Analysis({ kind, id }: { kind?: string; id?: string }) {
  const scope = useScope(kind, id)
  const [view, setView] = useState<'team' | 'player' | 'rotation'>('team')
  const [set, setSet] = useState(0)
  const [player, setPlayer] = useState('')
  const [error, setError] = useState('')
  const matches = scope.matches
  const single: MatchDoc | undefined = matches.length === 1 ? matches[0] : undefined
  const setNumber = single && set ? set : undefined
  const rows = matches.flatMap(match => ratings(match, setNumber))
  const players = [...new Map(matches.flatMap(match => match.players).map(entry => [entry.id, entry])).values()]
    .map(entry => ({ ...entry, summary: playerSummary(rows.filter(row => row.playerId === entry.id)) }))
    // Feste Reihenfolge nach Trikotnummer, damit Blättern auch nach einem Filterwechsel gleich bleibt.
    .sort((a, b) => Number(a.jersey || 999) - Number(b.jersey || 999) || a.name.localeCompare(b.name, 'de'))
  const selected = players.find(entry => entry.id === player) ?? players.toSorted((a, b) => b.summary.n - a.summary.n)[0]
  const step = (offset: number) => setPlayer(players[(players.indexOf(selected) + offset + players.length) % players.length].id)
  const team = teamSummary(rows)
  const balance = record(matches)
  const rally = rallySummary(matches, setNumber)

  if (!matches.length) return <Card title="Analyse"><p>{scope.loaded ? 'Noch keine erfassten Spiele für diese Auswahl.' : 'Lädt …'}</p><Action onClick={() => go('matches')}>Zum Spielbetrieb</Action></Card>

  const summary = view === 'player' && selected ? selected.summary : team
  const own = view === 'player' && selected ? rows.filter(row => row.playerId === selected.id) : rows
  const state = single ? replay(single) : null
  const setsTrend = single && !set && state ? state.sets.map(entry => {
    const list = ratings(single, entry.number).filter(row => view !== 'player' || row.playerId === selected?.id)
    return { single: view === 'player' ? playerSummary(list) : teamSummary(list), label: 'Satz ' + entry.number }
  }) : null
  const development = setsTrend ?? (!single ? progression(matches, view === 'player' ? selected?.id : undefined) : null)

  function report(type: 'team' | 'player' | 'all', share: boolean) {
    setError('')
    const who = type === 'team' ? 'Mannschaft' : type === 'all' ? 'Alle-Spieler' : selected!.name
    const title = scope.title
    const bytes = type === 'team' ? teamReport(matches, title)
      : playerReport(matches, title, type === 'all' ? players.filter(entry => entry.summary.n).map(entry => entry.id) : [selected!.id])
    deliver(bytes, reportFileName(matches, title, who), share).catch(reason => {
      if (!(reason instanceof Error && reason.name === 'AbortError')) setError('Teilen nicht möglich. Bitte herunterladen.')
    })
  }

  return <div className="vp-flow">
    <div className={'vp-analysis-head' + (view === 'player' && selected ? ' has-player' : '')}>
      <div className="vp-analysis-controls">
        <div className="vp-row">
          <h2>{scope.title}</h2>
          {single && <small>{dateText(single.date)} · {state!.sets.map(entry => `${entry.score.us}:${entry.score.them}`).join('  ')}{state!.status !== 'finished' ? ' · läuft' : state!.incomplete ? ' · unvollständig' : ''}</small>}
          {single && <Action onClick={() => go('matches/live/' + single.id)}>{state!.status !== 'finished' ? 'Zur Erfassung' : 'Korrigieren'}</Action>}
          {scope.teams.length > 1 && <select aria-label="Mannschaft" value={scope.teamId} onChange={event => scope.setTeam(event.target.value)}>{scope.teams.map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select>}
        </div>
        <Segments label="Ansicht" value={view} onChange={setView} options={[{ value: 'team', label: 'Mannschaft' }, { value: 'player', label: 'Spieler' }, { value: 'rotation', label: 'Rotationen' }]} />
        {single && state!.sets.length > 1 && <Segments label="Satz" value={set} onChange={setSet} options={[{ value: 0, label: 'Gesamtes Spiel' }, ...state!.sets.map(entry => ({ value: entry.number, label: 'Satz ' + entry.number }))]} />}
      </div>
      {view === 'player' && selected && <div className="vp-switcher vp-card">
        <button type="button" className="vp-icon" aria-label="Vorheriger Spieler" disabled={players.length < 2} onClick={() => step(-1)}><ChevronLeft /></button>
        <label className="vp-switcher-select">
          <strong aria-hidden="true">{selected.name} <ChevronDown size={18} /></strong>
          <small aria-live="polite">{selected.summary.n} Aktionen{selected.jersey ? ' · Nr. ' + selected.jersey : ''}</small>
          <select aria-label="Spieler" value={selected.id} onChange={event => setPlayer(event.target.value)}>
            {players.map(entry => <option key={entry.id} value={entry.id}>{entry.jersey} {entry.name} · {entry.summary.n} Aktionen</option>)}</select>
        </label>
        <button type="button" className="vp-icon" aria-label="Nächster Spieler" disabled={players.length < 2} onClick={() => step(1)}><ChevronRight /></button>
      </div>}
    </div>

    {view !== 'rotation' && <>
      <div className="vp-kpis">
        <Kpi label={view === 'team' ? 'Teamperformance' : 'Gesamtperformance'} value={formatPercent(summary.performance)}
          hint={(view === 'player' && selected?.summary.note) || (summary.missing.length ? `${summary.missing.length} Disziplin(en) ohne Daten` : view === 'player' ? 'positionsgewichtet · ' + selected?.summary.roleLabel : 'je Disziplin 20 %')} />
        <Kpi label="Positivquote" value={formatPercent(summary.positive)} />
        <Kpi label="Ballkontakte" value={String(summary.n)} hint={summary.n < 10 ? 'geringe Stichprobe' : undefined} />
        <Kpi label="Sätze" value={`${balance.sets.us}:${balance.sets.them}`} hint={matches.length > 1 ? `Siegquote ${formatPercent(balance.winRate)}` : undefined} />
      </div>
      <div className="vp-two">
        <Card title="Leistungsprofil">
          <Radar title="Leistungsprofil" series={view === 'player' && selected ? [{ name: selected.name, summary }, { name: 'Mannschaft', summary: team }] : [{ name: 'Mannschaft', summary }]} />
        </Card>
        <Card title="Bewertungsverteilung"><Distribution summary={summary} /></Card>
      </div>
      <Card title="Kennzahlen"><Details summary={summary} /></Card>
      {attackSummary(own).length > 0 && <Card title="Angriffsarten (ältere Erfassung)"><Attacks rows={own} /></Card>}
      {development && <Card title={single ? 'Satzverlauf' : 'Leistungsentwicklung'}>
        <Lines title="Leistung im Verlauf" labels={development.map(entry => entry.label)}
          series={trend(development as ReturnType<typeof progression>)} />
        {!single && <><h2>Kumuliert aus allen Aktionen</h2><Lines title="Kumulierte Leistung" labels={development.map(entry => entry.label)}
          series={[{ name: 'Gesamt kumuliert', values: (development as ReturnType<typeof progression>).map(entry => entry.cumulative.performance) }]} /></>}
      </Card>}
      {view === 'team' && <Card title="Spieler">
        <div className="vp-table-wrap"><table><thead><tr><th>Spieler</th><th>Rolle</th><th>Gesamt</th><th>Aktionen</th></tr></thead>
          <tbody>{players.filter(entry => entry.summary.n).sort((a, b) => (b.summary.performance ?? -1) - (a.summary.performance ?? -1)).map(entry =>
            <tr key={entry.id}><th scope="row"><button type="button" className="vp-link" onClick={() => { setPlayer(entry.id); setView('player') }}>{entry.name}</button></th>
              <td>{entry.summary.roleLabel}</td><td>{formatPercent(entry.summary.performance)}</td><td><Sample n={entry.summary.n} /></td></tr>)}</tbody></table></div>
      </Card>}
    </>}

    {view === 'rotation' && <>
      <div className="vp-kpis">
        <Kpi label="Aufschlag-Punktquote" value={formatPercent(rally.serving.rate)} hint={`${rally.serving.won} von ${rally.serving.n} Ballwechseln`} />
        <Kpi label="Annahme-Punktquote" value={formatPercent(rally.receiving.rate)} hint={`${rally.receiving.won} von ${rally.receiving.n} Ballwechseln`} />
        <Kpi label="Punktbilanz" value={(rally.all.won - rally.all.lost > 0 ? '+' : '') + (rally.all.won - rally.all.lost)} hint={`${rally.all.won}:${rally.all.lost}`} />
      </div>
      <Card title="Rotationen"><div className="vp-table-wrap"><table><thead><tr><th>Rotation</th><th>Gewonnen</th><th>Verloren</th><th>Bilanz</th><th>Punktanteil</th></tr></thead>
        <tbody>{rally.rotations.map(row => <tr key={row.rotation}><th scope="row">{row.rotation}</th><td>{row.won}</td><td>{row.lost}</td><td>{row.won - row.lost}</td><td>{formatPercent(row.rate)}</td></tr>)}</tbody></table></div>
        <p className="vp-hint">Rotation 1 ist die Startaufstellung des jeweiligen Satzes.</p></Card>
    </>}

    <Card title="PDF-Berichte">
      <p className="vp-hint">Berichte enthalten die gesamte Auswahl (alle Sätze).</p>
      <div className="vp-reports">
        {([['team', 'Mannschaftsbericht'], ['player', selected ? 'Spielerbericht ' + selected.name : 'Spielerbericht'], ['all', 'Alle Spielerberichte']] as const).map(([type, label]) =>
          <div key={type} className="vp-row"><span>{label}</span>
            <Action aria-label={label + ' herunterladen'} onClick={() => report(type, false)}><Download />Laden</Action>
            <Action aria-label={label + ' teilen'} onClick={() => report(type, true)}><Share2 />Teilen</Action></div>)}
      </div>
      {error && <p role="alert">{error}</p>}
    </Card>
  </div>
}
