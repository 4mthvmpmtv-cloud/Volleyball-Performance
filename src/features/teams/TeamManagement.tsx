import { useEffect, useState, type ReactNode } from 'react'
import { ChevronLeft, Minus, Plus } from 'lucide-react'
import { Action, Bento, Card } from '../../design/components'
import { openClub } from '../matches/store'
import { Avatar, Field, MeasurementForm, OpponentForm, PlayerForm, SubmitForm, TeamDialog, TeamForm } from './forms'
import { addToTeam, comparePlayers, jerseyOf, mergePlayers, nameKey, playerName, positions, removeFromTeam, states, teamSquad, teamsOf, type Player, type Roster, type Team } from './model'
import { PlayerPicker } from './PlayerPicker'
import { PlayerProfile } from './PlayerProfile'
import { authorizeRoster, changeRoster, refreshRoster, signOutRoster, useRoster } from './useRoster'
import type { RosterDraft } from './vault'
import './teams.css'

const tabs = ['Mannschaften', 'Spieler', 'Gegner'] as const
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

function PlayerLine({ data, player, teamId }: { data: Roster; player: Player; teamId?: string }) {
  const jersey = jerseyOf(data, player, teamId)
  const teams = teamsOf(data, player.id).map(team => team.name).join(', ')
  return <><Avatar player={player} /><span><strong>{playerName(player)}</strong>
    <small>{[jersey && 'Nr. ' + jersey, player.primary + (player.secondary ? ' / ' + player.secondary : ''), teamId ? '' : teams || 'Ohne Mannschaft'].filter(Boolean).join(' · ')}</small></span></>
}

/** Eigene Trikotnummer je Mannschaft; leer gilt die Nummer des Profils. */
function JerseyInput({ value, placeholder, name, save }: { value: string; placeholder: string; name: string; save: (jersey: string) => void }) {
  const [draft, setDraft] = useState(value)
  return <input className="vp-team-jersey" aria-label={'Trikotnummer ' + name} inputMode="numeric" maxLength={3} value={draft} placeholder={placeholder || 'Nr.'}
    onChange={event => setDraft(event.target.value.replace(/\D/g, ''))} onBlur={() => { if (draft !== value) save(draft) }} />
}

type Profile = { id: string; ids: string[]; origin: string; scroll: number }

function Workspace({ value, message }: { value: RosterDraft; message?: string }) {
  const data = value.document
  const [tab, setTab] = useState<(typeof tabs)[number]>('Mannschaften')
  const [teamChoice, setTeamChoice] = useState('')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [filter, setFilter] = useState<Player['status']>('active')
  const [query, setQuery] = useState('')
  const [opponentQuery, setOpponentQuery] = useState('')
  const [showArchived, setShowArchived] = useState(false)
  const [dialog, setDialog] = useState<{ title: string; content: ReactNode }>()
  const [picking, setPicking] = useState(false)
  const [leaving, setLeaving] = useState<Player | null>(null)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  // Spielstatistiken für die Spielerprofile bereitstellen.
  useEffect(() => { void openClub(value.organizationId, value.deviceId) }, [value.organizationId, value.deviceId])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  const team = data.teams.find(row => row.id === teamChoice)
  const player = data.players.find(row => row.id === profile?.id)
  const people = data.players.toSorted(comparePlayers)
  const eligible = people.filter(row => !row.mergedInto)
  const squad = team ? teamSquad(data, team.id) : []
  const close = () => setDialog(undefined)
  const open = (title: string, content: ReactNode) => setDialog({ title, content })

  async function apply(edit: (draft: Roster) => void, done = 'Gespeichert.') {
    await changeRoster(value, edit)
    close()
    setError('')
    setNotice(done)
  }
  /** Für direkte Tasten ohne Formular: Fehler sichtbar machen. */
  const change = (edit: (draft: Roster) => void, done: string) => {
    apply(edit, done).catch(reason => setError(reason instanceof Error ? reason.message : 'Speichern fehlgeschlagen.'))
  }

  const savePlayer = (next: Player, previous?: Player) => apply(draft => {
    replace(draft.players, next)
    if (previous && next.jersey !== undefined) {
      const old = jerseyOf(data, previous)
      // Zuordnungen, die der bisherigen Standardnummer folgen, folgen auch der neuen.
      if (old !== next.jersey) for (const row of draft.memberships) if (row.playerId === next.id && row.jersey === old &&
        !draft.teams.find(item => item.id === row.teamId)?.archived) row.jersey = ''
    }
  }, playerName(next) + ' wurde gespeichert.')
  const editPlayer = (current?: Player) => open(current ? 'Profil bearbeiten' : 'Spieler hinzufügen',
    <PlayerForm player={current} jersey={current ? jerseyOf(data, current) : ''} existing={data.players} save={next => savePlayer(next, current)} />)
  const editTeam = (record?: Team) => open(record ? 'Mannschaft bearbeiten' : 'Mannschaft anlegen', <TeamForm team={record} save={async next => {
    await apply(draft => replace(draft.teams, next), next.name + ' wurde gespeichert.')
    if (!record) setTeamChoice(next.id)
  }} />)
  const editOpponent = (record?: Roster['opponents'][number]) => open(record ? 'Gegner bearbeiten' : 'Gegner anlegen', <OpponentForm opponent={record} save={next => apply(draft => replace(draft.opponents, next))} />)

  function show(person: Player, list: Player[], origin: string) {
    setProfile({ id: person.id, ids: list.map(row => row.id), origin, scroll: window.scrollY })
    window.scrollTo(0, 0)
  }
  function back() {
    const scroll = profile?.scroll ?? 0
    setProfile(null)
    requestAnimationFrame(() => window.scrollTo(0, scroll))
  }
  function step(offset: number) {
    if (!profile) return
    const index = profile.ids.indexOf(profile.id)
    setProfile({ ...profile, id: profile.ids[(index + offset + profile.ids.length) % profile.ids.length] })
  }

  const needle = query.trim().toLocaleLowerCase('de')
  const listed = eligible.concat(filter === 'archived' ? people.filter(row => row.mergedInto) : []).filter(row => row.status === filter)
  const found = listed.filter(person => (nameKey(person) + ' ' + playerName(person) + ' ' + person.primary + ' ' + person.secondary + ' ' + jerseyOf(data, person) + ' ' +
    teamsOf(data, person.id).map(item => item.name).join(' ')).toLocaleLowerCase('de').includes(needle))
  const duplicateNames = new Set(eligible.map(nameKey)).size < eligible.length
  const waiting = Boolean(value.mutationId) && (Boolean(message) || !navigator.onLine)

  return <section className="vp-team-area">
    <Card title={value.organizationName}>
      <div className="vp-team-filters">
        <p className="vp-team-sync" aria-live="polite">{value.mutationId ? (waiting ? 'Nur auf diesem Gerät gespeichert' : 'Wird synchronisiert …') : 'Synchronisiert'}</p>
        <div className="vp-team-access">
          <Action onClick={() => open('Verein wechseln', <DeviceForm label="Verein wechseln" done={close} />)}>Verein wechseln</Action>
          <Action onClick={() => open('Gerät abmelden', <SubmitForm label="Gerät abmelden" submit={async () => { await signOutRoster(); close() }}>
            <p>Die lokale Gerätefreigabe wird widerrufen.</p>
          </SubmitForm>)}>Abmelden</Action>
        </div>
      </div>
      {waiting && <div>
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
      {tabs.map(name => <Action key={name} aria-pressed={tab === name && !player} onClick={() => {
        if (tab === name && !player) setTeamChoice('')
        setTab(name)
        setProfile(null)
      }}>{name}</Action>)}
    </nav>
    {notice && <p role="status" className="vp-team-notice">{notice}</p>}
    {error && <p role="alert">{error}</p>}
    {player && profile ? <PlayerProfile key="profile" data={data} player={player} origin={profile.origin}
      position={profile.ids.indexOf(player.id) + 1} total={profile.ids.length} step={step} back={back} edit={() => editPlayer(player)}
      manage={!player.mergedInto && player.status !== 'archived'} measure={row => open(row ? 'Messung korrigieren' : 'Messung erfassen',
        <MeasurementForm playerId={player.id} correction={row} save={measurement => apply(draft => { draft.measurements.push(measurement) })} />)} /> : <>
      {tab === 'Mannschaften' && !team && <>
        <div className="vp-team-actions"><Action className="vp-primary" onClick={() => editTeam()}><Plus />Mannschaft anlegen</Action></div>
        <Bento>{data.teams.map(row => <Card title={row.name} className="vp-wide" key={row.id}>
          <p>{teamSquad(data, row.id).length} Spieler{row.archived ? ' · Archiviert' : ''}{row.system ? ' · ' + row.system : ''}</p>
          {row.goal && <p>{row.goal}</p>}
          <div className="vp-team-actions"><Action aria-label={row.name + ' öffnen'} onClick={() => setTeamChoice(row.id)}>Öffnen</Action></div>
        </Card>)}</Bento>
        {!data.teams.length && <p>Noch keine Mannschaft angelegt.</p>}
      </>}
      {tab === 'Mannschaften' && team && <>
        <div className="vp-team-actions">
          <Action onClick={() => setTeamChoice('')}><ChevronLeft />Alle Mannschaften</Action>
          {!team.archived && <><Action className="vp-primary" onClick={() => setPicking(true)}><Plus />Spieler hinzufügen</Action>
            <Action onClick={() => editTeam(team)}>Mannschaft bearbeiten</Action></>}
        </div>
        <div className="vp-team-roster">
          <Card title={team.name}>
            {squad.length ? <ul className="vp-team-list">{squad.map(person => <li key={person.id} className="vp-team-row">
              <button type="button" className="vp-team-person" onClick={() => show(person, squad, team.name)}><PlayerLine data={data} player={person} teamId={team.id} /></button>
              {!team.archived && <>
                <JerseyInput key={person.id + jerseyOf(data, person, team.id)} name={playerName(person)} placeholder={person.jersey ?? ''}
                  value={data.memberships.find(row => row.teamId === team.id && row.playerId === person.id && row.active)?.jersey ?? ''}
                  save={jersey => change(draft => { for (const row of draft.memberships) if (row.teamId === team.id && row.playerId === person.id && row.active) row.jersey = jersey }, 'Trikotnummer gespeichert.')} />
                <button type="button" className="vp-icon vp-team-toggle" aria-label={playerName(person) + ' aus der Mannschaft entfernen'}
                  onClick={() => setLeaving(person)}><Minus /></button>
              </>}
            </li>)}</ul> : <p>Noch keine Spieler in dieser Mannschaft.</p>}
          </Card>
          <Card title="Kaderübersicht">
            <p>{squad.length === 1 ? '1 aktiver Spieler' : squad.length + ' aktive Spieler'}</p>
            <dl className="vp-team-stats">{positions.map(position => <div key={position}><dt>{position}</dt>
              <dd>{squad.filter(person => person.primary === position).length}</dd></div>)}</dl>
            {team.system && <p>Spielsystem {team.system}</p>}
            {team.goal && <p>{team.goal}</p>}
          </Card>
        </div>
      </>}
      {tab === 'Spieler' && <>
        <div className="vp-team-actions">
          <Action className="vp-primary" onClick={() => editPlayer()}><Plus />Spieler hinzufügen</Action>
          {eligible.length > 1 && <Action onClick={() => open('Dubletten zusammenführen', <MergeDialog players={eligible} save={(source, target) =>
            apply(draft => mergePlayers(draft, source, target))} />)}>Dubletten zusammenführen</Action>}
        </div>
        <div className="vp-team-filters">
          <Field label="Spieler suchen"><input type="search" value={query} onChange={event => setQuery(event.target.value)} /></Field>
          <Field label="Status anzeigen"><select value={filter} onChange={event => setFilter(event.target.value as Player['status'])}>
            {(['active', 'inactive', 'archived'] as const).map(key => <option key={key} value={key}>{states[key]}</option>)}
          </select></Field>
        </div>
        {duplicateNames && <p role="status">Mögliche Dubletten im Vereinsbestand. Profile vor dem Zusammenführen prüfen.</p>}
        <Card title={`${found.length} Spieler`}>
          {found.length ? <ul className="vp-team-list">{found.map(person => <li key={person.id} className="vp-team-row">
            <button type="button" className="vp-team-person" onClick={() => show(person, listed, 'Spielerliste')}><PlayerLine data={data} player={person} /></button>
          </li>)}</ul> : <p>Keine passenden Spieler.</p>}
        </Card>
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
    </>}
    {picking && team && <TeamDialog title="Spieler hinzufügen" done={() => setPicking(false)}>
      <PlayerPicker data={data} selected={new Set(squad.map(person => person.id))} teamId={team.id}
        add={person => change(draft => addToTeam(draft, team.id, person.id), playerName(person) + ' hinzugefügt.')} />
    </TeamDialog>}
    {leaving && team && <TeamDialog title="Spieler entfernen?" done={() => setLeaving(null)}>
      <p>Möchtest du {playerName(leaving)} aus der Mannschaft {team.name} entfernen? Das Spielerprofil und alle bisherigen Statistiken bleiben erhalten.</p>
      <div className="vp-confirm">
        <Action onClick={() => setLeaving(null)}>Abbrechen</Action>
        <Action className="vp-danger" onClick={() => {
          setLeaving(null)
          change(draft => removeFromTeam(draft, team.id, leaving.id), playerName(leaving) + ' aus der Mannschaft entfernt.')
        }}>Entfernen</Action>
      </div>
    </TeamDialog>}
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
