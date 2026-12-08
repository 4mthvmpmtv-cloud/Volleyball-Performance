import { useState, type ReactNode } from 'react'
import { Folder, Play, Plus, Trophy } from 'lucide-react'
import { Action, Card, GlassDialog } from '../../design/components'
import type { RosterDraft } from '../teams/vault'
import { replay } from './engine'
import { rulePresets, type MatchDoc, type TournamentDoc } from './model'
import { chronological, formatPercent, ratings, record, runningMatches, teamSummary } from './stats'
import { resolveConflict, saveMatch, saveTournament, useRecords } from './store'
import { freeTeamId } from './teams'
import { dateText, go, Kpi, Segments, today } from './ui'

export function MatchRow({ match, children, after }: { match: MatchDoc; children?: ReactNode; after?: ReactNode }) {
  const state = replay(match)
  const open = state.status !== 'finished'
  const result = open ? 'läuft' : state.incomplete ? 'unvollständig' : state.setsWon.us > state.setsWon.them ? 'Sieg' : state.setsWon.us < state.setsWon.them ? 'Niederlage' : 'Unentschieden'
  return <li className="vp-match-row">
    {children}
    <button type="button" className="vp-match-open" onClick={() => go(open ? 'matches/live/' + match.id : 'analysis/match/' + match.id)}>
      <span><b>{match.teamName} – {match.opponentName}</b><small>{dateText(match.date)} · {state.sets.map(set => `${set.score.us}:${set.score.them}`).join('  ') || 'noch ohne Punkte'}</small></span>
      <span className="vp-result"><strong>{state.setsWon.us}:{state.setsWon.them}</strong><small className={'vp-tag vp-tag-' + result}>{result}</small></span>
      <span className="vp-result"><strong>{formatPercent(teamSummary(ratings(match)).performance)}</strong><small>Leistung</small></span>
    </button>
    {after}
  </li>
}

export function Conflicts() {
  const { conflicts, matches, tournaments } = useRecords()
  if (!conflicts.length) return null
  return <Card title="Änderungen auf zwei Geräten" className="vp-wide">
    <p>Diese Einträge wurden auch auf einem anderen Gerät geändert. Bitte je Eintrag entscheiden.</p>
    {conflicts.map(id => <div key={id} className="vp-row">
      <span>{matches.find(row => row.id === id)?.opponentName ?? tournaments.find(row => row.id === id)?.name}</span>
      <Action onClick={() => { if (window.confirm('Die Version dieses Geräts ersetzt die Cloud-Version.')) void resolveConflict(id, 'local') }}>Dieses Gerät behalten</Action>
      <Action onClick={() => { if (window.confirm('Die lokalen Änderungen werden verworfen.')) void resolveConflict(id, 'server') }}>Cloud-Version laden</Action>
    </div>)}
  </Card>
}

function TournamentForm({ club, close }: { club: RosterDraft; close: () => void }) {
  const { matches, tournaments } = useRecords()
  const teams = club.document.teams.filter(team => !team.archived)
  const [value, setValue] = useState<TournamentDoc>(() => ({ id: crypto.randomUUID(), name: '', teamId: teams[0]?.id ?? '', seasonId: '', starts: today(), ends: today(), preset: 'mixed', closed: false, deleted: false }))
  const [free, setFree] = useState(!teams.length)
  const [freeName, setFreeName] = useState('')
  const [error, setError] = useState('')
  const set = (change: Partial<TournamentDoc>) => setValue({ ...value, ...change })
  return <GlassDialog title="Turnier anlegen" onClose={close}>
    <form className="vp-fields vp-one" onSubmit={event => {
      event.preventDefault()
      const name = value.name.trim()
      const teamName = freeName.trim() || name
      try {
        void saveTournament({ ...value, name, ...(free ? { teamId: freeTeamId(teamName, club.document.teams, matches, tournaments), teamName } : {}) })
        close(); go('matches/tournament/' + value.id)
      } catch (reason) { setError(reason instanceof Error ? reason.message : 'Nicht gespeichert.') }
    }}>
      <label>Name<input required maxLength={100} value={value.name} onChange={event => set({ name: event.target.value })} /></label>
      <label>Mannschaft<select value={free ? '' : value.teamId} onChange={event => { setFree(!event.target.value); if (event.target.value) set({ teamId: event.target.value }) }}>
        <option value="">Freie Spielerauswahl</option>{teams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}</select></label>
      {free && <label>Mannschaftsname im Turnier<input maxLength={100} value={freeName} placeholder={value.name || 'wie Turniername'} onChange={event => setFreeName(event.target.value)} /></label>}
      <label>Beginn<input type="date" required value={value.starts} onChange={event => set({ starts: event.target.value })} /></label>
      <label>Ende<input type="date" required min={value.starts} value={value.ends} onChange={event => set({ ends: event.target.value })} /></label>
      <label>Regelvorlage<select value={value.preset} onChange={event => set({ preset: event.target.value })}>{Object.entries(rulePresets).map(([key, preset]) => <option key={key} value={key}>{preset.label}</option>)}</select></label>
      {error && <p role="alert">{error}</p>}
      <Action type="submit" className="vp-primary" disabled={!free && !value.teamId}>Turnier speichern</Action>
    </form>
  </GlassDialog>
}

export function Hub({ club }: { club: RosterDraft }) {
  const { matches, tournaments, loaded } = useRecords()
  const [creating, setCreating] = useState(false)
  const running = runningMatches(matches)
  const finished = chronological(matches.filter(match => !match.deleted && replay(match).status === 'finished')).reverse()
  const list = tournaments.filter(row => !row.deleted).toSorted((a, b) => b.starts.localeCompare(a.starts))
  return <div className="vp-flow">
    <Conflicts />
    <div className="vp-two">
      <Card title="Laufendes Spiel" icon={<Play />}>
        {running.length ? <ul className="vp-matches">{running.map(match => <MatchRow key={match.id} match={match} />)}</ul>
          : <p>{loaded ? 'Kein laufendes Spiel.' : 'Lädt …'}</p>}
      </Card>
      <Card title="Neues Spiel" icon={<Plus />}>
        <div className="vp-stack">
          <Action className="vp-primary" onClick={() => go('matches/setup')}><Plus />Spiel einrichten</Action>
          <Action onClick={() => setCreating(true)}><Trophy />Turnier anlegen</Action>
          <Action onClick={() => go('matches/archive')}><Folder />Archiv</Action>
        </div>
      </Card>
    </div>
    <Card title="Turniere" icon={<Trophy />}>
      {!list.length && <p>Noch kein Turnier angelegt.</p>}
      <div className="vp-tiles">{list.map(tournament => {
        const own = matches.filter(match => !match.deleted && match.tournamentId === tournament.id)
        return <button type="button" key={tournament.id} onClick={() => go('matches/tournament/' + tournament.id)}>
          <b>{tournament.name}</b><small>{dateText(tournament.starts)}{tournament.ends !== tournament.starts ? ' – ' + dateText(tournament.ends) : ''}</small>
          <small>{own.length} Spiel(e) · {tournament.closed ? 'abgeschlossen' : 'offen'}</small>
        </button>
      })}</div>
    </Card>
    <Card title="Letzte Spiele">
      {!finished.length && <p>Abgeschlossene Spiele erscheinen hier.</p>}
      <ul className="vp-matches">{finished.slice(0, 5).map(match => <MatchRow key={match.id} match={match} />)}</ul>
    </Card>
    {creating && <TournamentForm club={club} close={() => setCreating(false)} />}
  </div>
}

export function Tournament({ id }: { id: string }) {
  const { matches, tournaments, loaded } = useRecords()
  const tournament = tournaments.find(row => row.id === id)
  if (!tournament) return <p role="status">{loaded ? 'Turnier nicht gefunden.' : 'Lädt …'}</p>
  const own = chronological(matches.filter(match => !match.deleted && match.tournamentId === id))
  const balance = record(own)
  const summary = teamSummary(own.flatMap(match => ratings(match)))
  const running = runningMatches(own)
  return <div className="vp-flow">
    <div className="vp-row"><Action onClick={() => go('matches')}>Zurück</Action><h2>{tournament.name}</h2><small>{dateText(tournament.starts)} – {dateText(tournament.ends)}</small></div>
    <div className="vp-kpis">
      <Kpi label="Teamperformance" value={formatPercent(summary.performance)} hint={summary.n + ' Aktionen'} />
      <Kpi label="Spiele" value={String(own.length)} />
      <Kpi label="Siegquote" value={formatPercent(balance.winRate)} hint={`${balance.wins} von ${balance.decided}`} />
      <Kpi label="Satzverhältnis" value={`${balance.sets.us}:${balance.sets.them}`} />
    </div>
    <div className="vp-row">
      {!tournament.closed && <Action className="vp-primary" onClick={() => go('matches/setup/' + id)}>Neues Turnierspiel</Action>}
      <Action disabled={!own.length} onClick={() => go('analysis/tournament/' + id)}>Analyse und Berichte</Action>
      <Action onClick={() => {
        if (tournament.closed) void saveTournament({ ...tournament, closed: false })
        else if (running.length) window.alert('Zuerst das laufende Spiel beenden.')
        else if (window.confirm('Turnier abschließen?')) void saveTournament({ ...tournament, closed: true })
      }}>{tournament.closed ? 'Turnier wieder öffnen' : 'Turnier abschließen'}</Action>
    </div>
    <Card title="Turnierspiele">
      {!own.length && <p>Noch keine Spiele.</p>}
      <ul className="vp-matches">{own.map(match => <MatchRow key={match.id} match={match} />)}</ul>
    </Card>
  </div>
}

export function Archive() {
  const { matches, tournaments, loaded, sync } = useRecords()
  const [query, setQuery] = useState('')
  const [folder, setFolder] = useState('all')
  const [filter, setFilter] = useState<'all' | 'win' | 'loss' | 'incomplete'>('all')
  const [chosen, setChosen] = useState<string[]>([])
  const finished = chronological(matches.filter(match => replay(match).status === 'finished')).reverse()
  const inFolder = (match: MatchDoc) => folder === 'trash' ? match.deleted : !match.deleted && (folder === 'all' || (folder.startsWith('t:') ? match.tournamentId === folder.slice(2) : match.teamId + match.competition === folder))
  const shown = finished.filter(match => {
    const state = replay(match)
    return inFolder(match) && (match.opponentName + ' ' + match.teamName + ' ' + dateText(match.date)).toLocaleLowerCase('de').includes(query.trim().toLocaleLowerCase('de')) &&
      (filter === 'all' || (filter === 'incomplete' ? state.incomplete : !state.incomplete && (filter === 'win') === (state.setsWon.us > state.setsWon.them)))
  })
  const competitions = { league: 'Liga', cup: 'Pokal', friendly: 'Freundschaft', tournament: 'Turnier ohne Ordner' }
  const folders = [{ key: 'all', label: 'Alle Spiele' },
    ...tournaments.filter(row => !row.deleted).map(row => ({ key: 't:' + row.id, label: 'Turnier · ' + row.name })),
    ...[...new Map(finished.filter(match => !match.tournamentId && !match.deleted).map(match => [match.teamId + match.competition, `${match.teamName} · ${competitions[match.competition]}`])).entries()].map(([key, label]) => ({ key, label })),
    { key: 'trash', label: 'Papierkorb' }]
  const selection = chosen.filter(id => shown.some(match => match.id === id))
  return <div className="vp-flow">
    <div className="vp-row"><Action onClick={() => go('matches')}>Zurück</Action><h2>Archiv</h2></div>
    {sync === 'offline' && <p role="status">Offline: angezeigt werden die auf diesem Gerät gespeicherten Spiele.</p>}
    <div className="vp-fields">
      <label>Ordner<select value={folder} onChange={event => { setFolder(event.target.value); setChosen([]) }}>{folders.map(row => <option key={row.key} value={row.key}>{row.label}</option>)}</select></label>
      <label>Suche<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Gegner, Mannschaft, Datum" /></label>
    </div>
    <Segments label="Ergebnis" value={filter} onChange={setFilter} options={[{ value: 'all', label: 'Alle' }, { value: 'win', label: 'Siege' }, { value: 'loss', label: 'Niederlagen' }, { value: 'incomplete', label: 'Unvollständig' }]} />
    {selection.length > 0 && folder !== 'trash' && <Action className="vp-primary" onClick={() => go('analysis/selection/' + selection.join(','))}>{selection.length} Spiel(e) zusammenfassen</Action>}
    <Card title={`${shown.length} Spiel(e)`}>
      {!shown.length && <p>{loaded ? 'Keine passenden Spiele.' : 'Lädt …'}</p>}
      <ul className="vp-matches">{shown.map(match => <MatchRow key={match.id} match={match} after={<button type="button" className="vp-link" onClick={() => {
          if (match.deleted || window.confirm('Spiel in den Papierkorb legen?')) void saveMatch({ ...match, deleted: !match.deleted, updatedAt: new Date().toISOString() })
        }}>{match.deleted ? 'Wiederherstellen' : 'Papierkorb'}</button>}>
          {folder !== 'trash' && <input type="checkbox" aria-label={'Spiel gegen ' + match.opponentName + ' auswählen'} checked={chosen.includes(match.id)}
            onChange={event => setChosen(event.target.checked ? [...chosen, match.id] : chosen.filter(id => id !== match.id))} />}
        </MatchRow>)}</ul>
    </Card>
  </div>
}
