import { useState } from 'react'
import { Play, Plus, Zap } from 'lucide-react'
import { Action, Card } from '../../design/components'
import { replay } from './engine'
import { MatchRow } from './Hub'
import { disciplineLabels, disciplines } from './model'
import { chronological, formatPercent, progression, ratings, record, runningMatches, teamSummary } from './stats'
import { useRecords } from './store'
import { go, Kpi, Lines, Radar, Segments, today } from './ui'

export function Dashboard() {
  const { matches, loaded: opened, sync } = useRecords()
  const loaded = opened && (matches.length > 0 || sync !== 'syncing')
  const [period, setPeriod] = useState<'all' | '90' | '30'>('all')
  const [team, setTeam] = useState('')
  const alive = chronological(matches.filter(match => !match.deleted))
  const teams = [...new Map(alive.map(match => [match.teamId, match.teamName])).entries()]
  const teamId = team || alive.at(-1)?.teamId || ''
  const since = period === 'all' ? '' : new Date(Date.parse(today()) - Number(period) * 864e5).toISOString().slice(0, 10)
  const own = alive.filter(match => match.teamId === teamId && match.date >= since && ratings(match).length + replay(match).sets.length > 0)
  const finished = own.filter(match => replay(match).status === 'finished')
  const summary = teamSummary(own.flatMap(match => ratings(match)))
  const balance = record(finished)
  const series = progression(own).slice(-12)
  const running = runningMatches(matches)[0]

  return <div className="vp-flow">
    {running && <Card title="Laufendes Spiel" icon={<Play />}><ul className="vp-matches"><MatchRow match={running} /></ul>
      <Action className="vp-primary" onClick={() => go('matches/live/' + running.id)}><Play />Spiel fortsetzen</Action></Card>}
    <div className="vp-row">
      {teams.length > 1 && <select aria-label="Mannschaft" value={teamId} onChange={event => setTeam(event.target.value)}>{teams.map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select>}
      <Segments label="Zeitraum" value={period} onChange={setPeriod} options={[{ value: 'all', label: 'Alle' }, { value: '90', label: '90 Tage' }, { value: '30', label: '30 Tage' }]} />
      <Action className="vp-primary" onClick={() => go('matches/setup')}><Plus />Neues Spiel</Action>
      <Action disabled={!matches.length} onClick={() => go('matches/quick')}><Zap />Schnellstart</Action>
    </div>
    {!own.length ? <Card title={loaded ? 'Noch keine Spieldaten' : 'Spieldaten'}><p>{loaded ? 'Nach dem ersten erfassten Spiel erscheinen hier Leistung, Siegquote und Entwicklung.' : 'Lädt …'}</p></Card> : <>
      <div className="vp-kpis">
        <Kpi label="Teamperformance" value={formatPercent(summary.performance)} hint={summary.missing.length ? `${summary.missing.length} Disziplin(en) ohne Daten` : 'alle Disziplinen'} />
        <Kpi label="Siegquote" value={formatPercent(balance.winRate)} hint={`${balance.wins} von ${balance.decided} Spielen`} />
        <Kpi label="Spielanzahl" value={String(own.length)} />
        <Kpi label="Ballkontakte" value={String(summary.n)} hint="erfasste Aktionen" />
      </div>
      <div className="vp-two">
        <Card title="Leistungsentwicklung"><Lines title="Leistung je Spiel" labels={series.map(entry => entry.label)}
          series={[{ name: 'Gesamt', values: series.map(entry => entry.single.performance) }, ...disciplines.map(key => ({ name: disciplineLabels[key], values: series.map(entry => entry.single.byDiscipline[key].performance) }))]} /></Card>
        <Card title="Mannschaftsleistung"><Radar title="Mannschaftsleistung" series={[{ name: 'Mannschaft', summary }]} /></Card>
      </div>
      <Card title="Letzte Spiele"><ul className="vp-matches">{own.slice(-4).reverse().map(match => <MatchRow key={match.id} match={match} />)}</ul></Card>
    </>}
  </div>
}
