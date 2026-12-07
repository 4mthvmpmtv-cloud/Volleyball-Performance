import { useState, type ReactNode } from 'react'
import { Action, Bento, Card } from '../../design/components'
import { exportRosterCsv, previewRosterCsv } from './csv'
import { AssignmentForm, Avatar, Field, MeasurementForm, OpponentForm, PlayerForm, SeasonForm, SubmitForm, TeamDialog, TeamForm } from './forms'
import { copyRoster, mergePlayers, nameKey, playerName, positions, states, type Membership, type Player, type Roster } from './model'
import { PlayerProfile } from './PlayerProfile'
import { authorizeRoster, changeRoster, refreshRoster, signOutRoster, useRoster } from './useRoster'
import type { RosterDraft } from './vault'
import './teams.css'

const tabs = ['Mannschaften', 'Kader', 'Saison', 'Gegner'] as const
const compare = (a: Player, b: Player) => a.lastName.localeCompare(b.lastName, 'de') || a.firstName.localeCompare(b.firstName, 'de')
const formString = (data: FormData, key: string) => String(data.get(key) ?? '').trim()

function replace<T extends { id: string }>(rows: T[], value: T) {
  const index = rows.findIndex(row => row.id === value.id)
  if (index < 0) rows.push(value)
  else rows[index] = value
}

export function DeviceForm({ label = 'Gerät freigeben', done }: { label?: string; done?: () => void }) {
  return <SubmitForm label={label} submit={async data => {
    await authorizeRoster(formString(data, 'organization'), formString(data, 'key'))
    done?.()
  }}>
    <Field label="Vereins-ID"><input name="organization" required autoCapitalize="none" autoComplete="off" maxLength={36} /></Field>
    <Field label="Verwaltungsschlüssel"><input name="key" type="password" required autoComplete="off" maxLength={43} /></Field>
  </SubmitForm>
}

function TransferDialog({ players, members, imported }: {
  players: Player[]; members: Membership[]; imported: (rows: ReturnType<typeof previewRosterCsv>['valid']) => Promise<void>
}) {
  const [preview, setPreview] = useState<ReturnType<typeof previewRosterCsv>>()
  const [error, setError] = useState('')
  function download() {
    const rows = members.flatMap(member => {
      const player = players.find(row => row.id === member.playerId)
      return player ? [{ player, jersey: member.jersey }] : []
    })
    const blob = new Blob([exportRosterCsv(rows)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'volleyball-kader.csv'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  async function inspect(file?: File) {
    setPreview(undefined)
    setError('')
    if (!file) return
    try {
      if (file.size > 200_000) throw new Error('Die CSV-Datei ist zu groß.')
      setPreview(previewRosterCsv(await file.text(), players))
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Die Vorschau konnte nicht erstellt werden.') }
  }
  return <>
    <Action onClick={download}>Kader als CSV exportieren</Action>
    <Field label="CSV-Datei"><input type="file" accept=".csv,text/csv" onChange={event => void inspect(event.target.files?.[0])} /></Field>
    {error && <p role="alert">{error}</p>}
    {preview && <section>
      <h3>Importvorschau</h3>
      <p>{preview.valid.length} neue Profile, {preview.errors.length} Hinweise</p>
      {preview.errors.length > 0 && <ul role="alert">{preview.errors.map(message => <li key={message}>{message}</li>)}</ul>}
      <ul>{preview.valid.map(({ player, jersey }) => <li key={player.id}>{playerName(player)} · {player.primary}{jersey ? ' · Nr. ' + jersey : ''}</li>)}</ul>
      {preview.errors.length === 0 && preview.valid.length > 0 &&
        <SubmitForm label="Neue Profile übernehmen" submit={() => imported(preview.valid)}>{null}</SubmitForm>}
    </section>}
  </>
}

function MergeDialog({ players, save }: { players: Player[]; save: (source: string, target: string) => Promise<void> }) {
  const [source, setSource] = useState('')
  const [target, setTarget] = useState('')
  const from = players.find(player => player.id === source)
  const into = players.find(player => player.id === target)
  return <SubmitForm label="Profile zusammenführen" submit={() => save(source, target)}>
    <Field label="Zu archivierende Dublette"><select required value={source} onChange={event => setSource(event.target.value)}>
      <option value="">Auswählen</option>{players.map(player => <option key={player.id} value={player.id}>{playerName(player)} · {player.primary} · {player.id.slice(0, 8)}</option>)}
    </select></Field>
    <Field label="Beizubehaltendes Profil"><select required value={target} onChange={event => setTarget(event.target.value)}>
      <option value="">Auswählen</option>{players.filter(player => player.id !== source && player.status !== 'archived')
        .map(player => <option key={player.id} value={player.id}>{playerName(player)} · {player.primary} · {player.id.slice(0, 8)}</option>)}
    </select></Field>
    {from && into && <p>{playerName(from)} wird archiviert. Fehlende aktuelle Zuordnungen gehen an {playerName(into)}. Bestehende Nummern, Messungen und historische Profil-IDs bleiben erhalten.</p>}
    <Field label="Zusammenführung bestätigen"><input type="checkbox" required /></Field>
  </SubmitForm>
}

function Workspace({ value, message }: { value: RosterDraft; message?: string }) {
  const data = value.document
  const [tab, setTab] = useState<(typeof tabs)[number]>('Kader')
  const [teamChoice, setTeamChoice] = useState('')
  const [seasonChoice, setSeasonChoice] = useState('')
  const [playerId, setPlayerId] = useState('')
  const [filter, setFilter] = useState('active')
  const [query, setQuery] = useState('')
  const [opponentQuery, setOpponentQuery] = useState('')
  const [showArchived, setShowArchived] = useState(false)
  const [dialog, setDialog] = useState<{ title: string; content: ReactNode }>()
  const team = data.teams.find(row => row.id === teamChoice) ?? data.teams.find(row => !row.archived) ?? data.teams[0]
  const season = data.seasons.find(row => row.id === seasonChoice) ?? data.seasons.find(row => !row.archived) ?? data.seasons[0]
  const player = data.players.find(row => row.id === playerId)
  const members = data.memberships.filter(row => row.teamId === team?.id && row.seasonId === season?.id)
  const people = data.players.toSorted(compare)
  const eligible = people.filter(row => !row.mergedInto)
  const editable = Boolean(team && season && !team.archived && !season.archived)
  const close = () => setDialog(undefined)
  const open = (title: string, content: ReactNode) => setDialog({ title, content })
  async function apply(edit: (draft: Roster) => void) {
    await changeRoster(value, edit)
    close()
  }
  const editPlayer = (profile?: Player) => open(profile ? 'Profil bearbeiten' : 'Spieler anlegen', <PlayerForm player={profile} save={next => apply(draft => replace(draft.players, next))} />)
  const editTeam = (record?: typeof team) => open(record ? 'Mannschaft bearbeiten' : 'Mannschaft anlegen', <TeamForm team={record} save={next => apply(draft => replace(draft.teams, next))} />)
  const editSeason = (record?: typeof season) => open(record ? 'Saison bearbeiten' : 'Saison anlegen', <SeasonForm season={record} save={next => apply(draft => replace(draft.seasons, next))} />)
  const editOpponent = (record?: Roster['opponents'][number]) => open(record ? 'Gegner bearbeiten' : 'Gegner anlegen', <OpponentForm opponent={record} save={next => apply(draft => replace(draft.opponents, next))} />)
  const visible = people.flatMap(person => {
    const member = members.find(row => row.playerId === person.id)
    const status = person.status === 'active' && member && !member.active ? 'inactive' : person.status
    const relevant = filter === 'club' || (Boolean(member) && (filter === 'all' || filter === status))
    return relevant && (nameKey(person) + ' ' + playerName(person).toLowerCase() + ' ' + person.primary.toLowerCase() + ' ' + (member?.jersey ?? '')).includes(query.trim().toLowerCase())
      ? [{ person, member, status }] : []
  })
  const activeIds = new Set(members.filter(row => row.active).map(row => row.playerId))
  const active = eligible.filter(row => row.status === 'active' && activeIds.has(row.id))
  const duplicateNames = new Set(eligible.map(nameKey)).size < eligible.length

  function transfer() {
    open('CSV-Import und -Export', <TransferDialog players={people} members={members} imported={rows => {
      if (!editable) throw new Error('Zum Import eine aktive Mannschaft und Saison wählen.')
      return apply(draft => {
        const existing = new Set(draft.players.map(nameKey))
        if (rows.some(({ player }) => existing.has(nameKey(player)))) throw new Error('Die Vorschau ist nicht mehr aktuell.')
        draft.players.push(...rows.map(row => row.player))
        draft.memberships.push(...rows.map(row => ({
          id: crypto.randomUUID(), teamId: team!.id, seasonId: season!.id, playerId: row.player.id, jersey: row.jersey, active: true,
        })))
      })
    }} />)
  }

  return <section className="vp-team-area">
    <Card title={value.organizationName}>
      <div className="vp-team-filters">
        <Field label="Mannschaft wählen"><select value={team?.id ?? ''} onChange={event => { setTeamChoice(event.target.value); setPlayerId('') }}>
          {!team && <option value="">Keine Mannschaft</option>}
          {data.teams.map(row => <option key={row.id} value={row.id}>{row.name}{row.archived ? ' (Archiv)' : ''}</option>)}
        </select></Field>
        <Field label="Saison wählen"><select value={season?.id ?? ''} onChange={event => { setSeasonChoice(event.target.value); setPlayerId('') }}>
          {!season && <option value="">Keine Saison</option>}
          {data.seasons.map(row => <option key={row.id} value={row.id}>{row.name}{row.archived ? ' (Archiv)' : ''}</option>)}
        </select></Field>
        <div className="vp-team-access">
          <Action onClick={() => open('Verein wechseln', <DeviceForm label="Verein wechseln" done={close} />)}>Verein wechseln</Action>
          <Action onClick={() => open('Gerät abmelden', <SubmitForm label="Gerät abmelden" submit={async () => { await signOutRoster(); close() }}>
            <p>Die lokale Gerätefreigabe wird widerrufen.</p>
          </SubmitForm>)}>Abmelden</Action>
        </div>
      </div>
      {value.mutationId && <div>
        <p role="status">{message ?? 'Änderungen sind lokal gespeichert und warten auf Übertragung.'}</p>
        <Action onClick={() => void refreshRoster()}>Übertragung erneut versuchen</Action>
        <Action onClick={() => open('Lokalen Entwurf verwerfen', <SubmitForm label="Entwurf verwerfen" submit={async () => {
          if (!navigator.onLine) throw new Error('Der Serverbestand ist offline nicht erreichbar.')
          await refreshRoster(true)
          close()
        }}><p>Die noch ausstehenden Änderungen gehen verloren.</p><Field label="Verwerfen bestätigen"><input type="checkbox" required /></Field></SubmitForm>)}>Entwurf verwerfen</Action>
      </div>}
    </Card>
    <nav className="vp-team-tabs" aria-label="Mannschaftsverwaltung">
      {tabs.map(name => <Action key={name} aria-pressed={tab === name && !player} onClick={() => { setTab(name); setPlayerId('') }}>{name}</Action>)}
    </nav>
    {player ? <PlayerProfile data={data} player={player} back={() => setPlayerId('')} edit={() => editPlayer(player)}
      manage={!player.mergedInto && player.status !== 'archived'} measure={row => open(row ? 'Messung korrigieren' : 'Messung erfassen',
        <MeasurementForm playerId={player.id} correction={row} save={measurement => apply(draft => { draft.measurements.push(measurement) })} />)} /> : <>
      {tab === 'Mannschaften' && <>
        <Action onClick={() => editTeam()}>Mannschaft anlegen</Action>
        <Bento>{data.teams.map(row => <Card title={row.name} className="vp-wide" key={row.id}>
          <p>{row.archived ? 'Archiviert' : 'Aktiv'}{row.system ? ' · ' + row.system : ''}</p>
          {row.goal && <p>{row.goal}</p>}
          <div className="vp-team-actions">
            <Action onClick={() => { setTeamChoice(row.id); setTab('Kader') }}>Kader öffnen</Action>
            {!row.archived && <Action onClick={() => editTeam(row)}>Bearbeiten</Action>}
          </div>
        </Card>)}</Bento>
        {!data.teams.length && <p>Für diesen Verein sind noch keine Mannschaften angelegt.</p>}
      </>}
      {tab === 'Saison' && <>
        <div className="vp-team-actions">
          <Action onClick={() => editSeason()}>Saison anlegen</Action>
          {team && !team.archived && season && data.seasons.some(row => row.id !== season.id && !row.archived) &&
            <Action onClick={() => open('Kader in Folgesaison übernehmen', <SubmitForm label="Aktive Zuordnungen übernehmen" submit={values => apply(draft =>
              copyRoster(draft, team.id, season.id, formString(values, 'target')))}>
              <p>{team.name} · Quelle {season.name}</p>
              <Field label="Zielsaison"><select name="target" required><option value="">Auswählen</option>
                {data.seasons.filter(row => row.id !== season.id && !row.archived).map(row => <option key={row.id} value={row.id}>{row.name}</option>)}
              </select></Field>
            </SubmitForm>)}>Kader übernehmen</Action>}
        </div>
        <Bento>{data.seasons.map(row => <Card title={row.name} className="vp-wide" key={row.id}>
          <p>{row.starts || '—'} bis {row.ends || '—'} · {row.archived ? 'Archiviert' : 'Aktiv'}</p>
          <div className="vp-team-actions"><Action onClick={() => { setSeasonChoice(row.id); setTab('Kader') }}>Kader öffnen</Action>
            {!row.archived && <Action onClick={() => editSeason(row)}>Bearbeiten</Action>}</div>
        </Card>)}</Bento>
        {!data.seasons.length && <p>Für diesen Verein sind noch keine Saisons angelegt.</p>}
      </>}
      {tab === 'Gegner' && <>
        <div className="vp-team-filters">
          <Action onClick={() => editOpponent()}>Gegner anlegen</Action>
          <Field label="Gegner suchen"><input value={opponentQuery} onChange={event => setOpponentQuery(event.target.value)} type="search" /></Field>
          <Field label="Archivierte anzeigen"><input type="checkbox" checked={showArchived} onChange={event => setShowArchived(event.target.checked)} /></Field>
        </div>
        <Bento>{data.opponents.filter(row => (showArchived || !row.archived) && [row.name, row.club, row.league].join(' ').toLowerCase().includes(opponentQuery.trim().toLowerCase()))
          .map(row => <Card key={row.id} title={row.name} className="vp-wide">
            {row.logo && <img className="vp-team-avatar" src={row.logo} alt="" />}
            {(row.club || row.league || row.archived) && <p>{[row.club, row.league, row.archived ? 'Archiviert' : ''].filter(Boolean).join(' · ')}</p>}
            {row.notes && <p>{row.notes}</p>}
            {row.roster.length > 0 && <details><summary>Gegnerkader</summary><ul>{row.roster.map((person, i) => <li key={i}>{person.name}{person.jersey ? ' · Nr. ' + person.jersey : ''}</li>)}</ul></details>}
            <Action onClick={() => editOpponent(row)}>Bearbeiten</Action>
          </Card>)}</Bento>
      </>}
      {tab === 'Kader' && <>
        <div className="vp-team-actions">
          <Action onClick={() => editPlayer()}>Spieler anlegen</Action>
          {editable && <Action onClick={() => open('Spieler zuordnen', <AssignmentForm members={members} players={eligible.filter(row => row.status !== 'archived')}
            save={(id, jersey, isActive) => apply(draft => {
              const old = members.find(row => row.playerId === id)
              replace(draft.memberships, { id: old?.id ?? crypto.randomUUID(), teamId: team!.id, seasonId: season!.id, playerId: id, jersey, active: isActive })
            })} />)}>Spieler zuordnen</Action>}
          {editable && <Action onClick={transfer}>CSV</Action>}
          {eligible.length > 1 && <Action onClick={() => open('Dubletten zusammenführen', <MergeDialog players={eligible} save={(source, target) =>
            apply(draft => mergePlayers(draft, source, target))} />)}>Dubletten zusammenführen</Action>}
        </div>
        <div className="vp-team-filters">
          <Field label="Spieler suchen"><input type="search" value={query} onChange={event => setQuery(event.target.value)} /></Field>
          <Field label="Bestand filtern"><select value={filter} onChange={event => setFilter(event.target.value)}>
            <option value="active">Aktiv im Kader</option><option value="inactive">Inaktiv im Kader</option>
            <option value="archived">Archiviert im Kader</option><option value="all">Ganzer Kader</option><option value="club">Alle Vereinsprofile</option>
          </select></Field>
        </div>
        <div className="vp-team-roster">
          <Card title="Spieler">
            {visible.length ? <ul className="vp-team-list">{visible.map(({ person, member, status }) => <li key={person.id}>
              <button type="button" className="vp-team-person" onClick={() => setPlayerId(person.id)}>
                <Avatar player={person} /><span><strong>{playerName(person)}</strong>
                  <small>{person.primary}{person.secondary ? ' · ' + person.secondary : ''}{member?.jersey ? ' · Nr. ' + member.jersey : ''} · {states[status]}</small></span>
              </button>
            </li>)}</ul> : <p>Keine Spieler in diesem Bestand.</p>}
          </Card>
          <Card title="Kaderübersicht">
            <p>{active.length} aktive Spieler</p>
            <dl className="vp-team-stats">{positions.map(position => <div key={position}><dt>{position}</dt>
              <dd>{active.filter(person => person.primary === position).length}</dd></div>)}</dl>
            {team?.system && <p>Spielsystem {team.system}</p>}
            {team?.goal && <p>{team.goal}</p>}
            {duplicateNames &&
              <p role="status">Mögliche Dubletten im Vereinsbestand. Profile vor dem Zusammenführen prüfen.</p>}
          </Card>
        </div>
      </>}
    </>}
    {dialog && <TeamDialog title={dialog.title} done={close}>{dialog.content}</TeamDialog>}
  </section>
}

export default function TeamManagement() {
  const state = useRoster()
  if (state.kind === 'ready') return <Workspace key={state.value.deviceId} value={state.value} message={state.message} />
  return <Card title="Vereinszugang">
    {state.kind === 'unauthorized' ? <DeviceForm /> :
      <p role="status">{state.message ?? 'Vereinsfreigabe wird geprüft …'}</p>}
    {state.kind === 'unavailable' && <Action onClick={() => void refreshRoster()}>Erneut prüfen</Action>}
  </Card>
}
