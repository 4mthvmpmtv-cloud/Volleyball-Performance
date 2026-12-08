import { useMemo, useState } from 'react'
import { Action, Card, GlassDialog } from '../../design/components'
import { changeRoster } from '../teams/useRoster'
import type { RosterDraft } from '../teams/vault'
import { jerseyOf, playerName, teamSquad, type Player } from '../teams/model'
import { PlayerPicker } from '../teams/PlayerPicker'
import '../teams/teams.css'
import { append, mixedProblem, replay, rotate } from './engine'
import { roles, rulePresets, type MatchDoc, type MatchPlayer, type Role, type Rules, type Side, type TournamentDoc } from './model'
import { saveMatch, useRecords } from './store'
import { CourtPicker } from './Court'
import { freeTeamId } from './teams'
import { go, Segments, today } from './ui'

const competitions = { league: 'Liga', cup: 'Pokal', friendly: 'Freundschaft', tournament: 'Turnier' } as const
const systems = ['5-1', '4-2', '6-2', 'frei']

/** Sechs Startplätze aus dem Kader vorschlagen, bei Mixed zuerst die nötigen Frauen. */
function suggestLineup(players: MatchPlayer[], rules: Rules) {
  const field = players.filter(player => player.role !== 'L')
  const women = rules.mixedMode === 'off' ? [] : field.filter(player => player.gender === 'F').slice(0, rules.minWomen)
  const six = [...women, ...field.filter(player => !women.includes(player))].slice(0, 6)
  return Array.from({ length: 6 }, (_, i) => six[i]?.id ?? '')
}

export function Setup({ club, tournament }: { club: RosterDraft; tournament?: TournamentDoc }) {
  const roster = club.document
  const { matches, tournaments } = useRecords()
  const history = useMemo(() => matches.filter(match => !match.deleted).toSorted((a, b) => b.createdAt.localeCompare(a.createdAt)), [matches])
  // Im Turnier wird die Aufstellung des letzten Turnierspiels übernommen.
  const [initial] = useState(() => tournament ? history.find(match => match.tournamentId === tournament.id) : undefined)

  const teams = roster.teams.filter(team => !team.archived)
  const isTeam = (id: string) => roster.teams.some(team => team.id === id)
  const [source, setSource] = useState<'team' | 'free'>(tournament ? (isTeam(tournament.teamId) ? 'team' : 'free') : teams.length ? 'team' : 'free')
  const [teamId, setTeamId] = useState(tournament?.teamId ?? teams[0]?.id ?? '')
  const [freeName, setFreeName] = useState(initial?.teamName ?? tournament?.teamName ?? '')
  const [opponent, setOpponent] = useState('')
  const [date, setDate] = useState(today())
  const [competition, setCompetition] = useState<MatchDoc['competition']>(tournament ? 'tournament' : 'league')
  const [rules, setRules] = useState<Rules>(initial?.rules ?? rulePresets[tournament?.preset ?? 'league']?.rules ?? rulePresets.league.rules)
  const [system, setSystem] = useState(initial?.system ?? roster.teams.find(team => team.id === teamId)?.system ?? '5-1')
  const [step, setStep] = useState(1)
  const [chosen, setChosen] = useState<Record<string, Role> | null>(initial ? Object.fromEntries(initial.players.map(player => [player.id, player.role])) : null)
  const [lineup, setLineup] = useState<string[] | null>(() => initial ? replay(initial).sets[0]?.startLineup ?? null : null)
  const [libero, setLibero] = useState<string | null>(() => initial ? replay(initial).sets[0]?.libero ?? null : null)
  const [serving, setServing] = useState<Side | null>(null)
  const [side, setSide] = useState<'left' | 'right'>('left')
  const [picking, setPicking] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const available = new Map(roster.players.filter(row => row.status === 'active' && !row.mergedInto).map(row => [row.id, row]))
  const base = source === 'team' ? teamSquad(roster, teamId) : []
  const picked: Record<string, Role> = chosen ?? Object.fromEntries(base.map(player => [player.id, player.primary]))
  const jersey = (player: Player) => jerseyOf(roster, player, source === 'team' && base.some(row => row.id === player.id) ? teamId : undefined)
  const byJersey = (a: Player, b: Player) => Number(jersey(a) || 999) - Number(jersey(b) || 999) || playerName(a).localeCompare(playerName(b), 'de')
  const squad = Object.keys(picked).flatMap(id => available.get(id) ?? []).sort(byJersey)
  const selected: MatchPlayer[] = squad.map(player => ({ id: player.id, name: playerName(player), jersey: jersey(player), role: picked[player.id], gender: player.gender }))
  const cards = [...new Map([...base, ...squad].map(player => [player.id, player])).values()].sort(byJersey)
  const ids = new Set(selected.map(player => player.id))
  const usedLibero = libero && ids.has(libero) ? libero : selected.find(player => player.role === 'L' && libero === null)?.id ?? null
  const suggestion = suggestLineup(selected.filter(player => player.id !== usedLibero), rules)
  const six = lineup && lineup.every(id => ids.has(id)) ? lineup : suggestion
  const complete = six.every(Boolean) && new Set(six).size === 6
  const mixed = complete ? mixedProblem({ rules, players: selected } as MatchDoc, six) : null
  const teamName = source === 'team' ? roster.teams.find(team => team.id === teamId)?.name ?? '' : freeName.trim()

  function setPlayer(player: Player, on: boolean) {
    const next = { ...picked }
    if (!on) delete next[player.id]
    else if (Object.keys(next).length >= 30) return setError('Höchstens 30 Spieler je Spiel.')
    else next[player.id] = player.primary
    setError('')
    setChosen(next)
    setLineup(null)
  }
  const setRole = (id: string, role: Role) => setChosen({ ...picked, [id]: role })
  function choose(next: 'team' | 'free', id = teamId) {
    setSource(next); setTeamId(id); setChosen(null); setLineup(null); setLibero(null)
  }
  /** Mannschaft, Kader, Regeln und Aufstellung des letzten Spiels übernehmen. */
  function reuse() {
    const last = history[0]
    if (!last) return
    const known = isTeam(last.teamId)
    setSource(known ? 'team' : 'free')
    if (known) setTeamId(last.teamId)
    setFreeName(last.teamName)
    setRules(last.rules)
    setSystem(last.system)
    if (last.competition !== 'tournament') setCompetition(last.competition)
    setChosen(Object.fromEntries(last.players.map(player => [player.id, player.role])))
    const first = replay(last).sets[0]
    setLineup(first?.startLineup ?? null)
    setLibero(first?.libero ?? null)
  }

  async function start() {
    setError('')
    if (!serving) return setError('Bitte das erste Aufschlagrecht wählen.')
    if (!complete) return setError('Sechs verschiedene Startspieler wählen.')
    if (mixed && rules.mixedMode === 'block') return setError(mixed)
    setBusy(true)
    try {
      const name = opponent.trim()
      if (!roster.opponents.some(row => row.name.toLocaleLowerCase('de') === name.toLocaleLowerCase('de'))) {
        // Neuen Gegner für das nächste Mal merken. Das Spiel startet auch, wenn das nicht gelingt.
        await changeRoster(club, draft => { draft.opponents.push({ id: crypto.randomUUID(), name, club: '', league: '', logo: '', notes: '', archived: false, roster: [] }) }).catch(() => {})
      }
      const now = new Date().toISOString()
      const match: MatchDoc = append({
        id: crypto.randomUUID(), date, createdAt: now, updatedAt: now,
        teamId: source === 'team' ? teamId : tournament?.teamId ?? freeTeamId(teamName, roster.teams, matches, tournaments), teamName,
        seasonId: '', opponentName: name, competition, tournamentId: tournament?.id ?? null, system, rules, players: selected, events: [], deleted: false,
      }, { type: 'setStart', lineup: six, serving, side, libero: usedLibero && !six.includes(usedLibero) ? usedLibero : null })
      await saveMatch(match)
      go('matches/live/' + match.id)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Das Spiel konnte nicht gestartet werden.')
      setBusy(false)
    }
  }

  const cancel = () => { if (window.confirm('Spieleinrichtung abbrechen?')) go(tournament ? 'matches/tournament/' + tournament.id : 'matches') }
  const step1 = Boolean(teamName && opponent.trim() && date)
  const name = (id: string) => selected.find(player => player.id === id)

  if (available.size < 6) {
    return <Card title="Zuerst Spieler anlegen" className="vp-wide">
      <p>Für ein Spiel werden mindestens sechs Spieler benötigt. Eine feste Mannschaft ist nicht erforderlich.</p>
      <Action onClick={() => go('team')}>Zur Spielerverwaltung</Action>
    </Card>
  }

  return <section className="vp-card vp-setup">
    <header className="vp-row"><h2>Spieleinrichtung{tournament ? ' · ' + tournament.name : ''}</h2><Action onClick={cancel}>Abbrechen</Action></header>
    <Segments label="Schritt" value={step} onChange={next => { if (next === 1 || step1) setStep(next) }}
      options={[{ value: 1, label: '1 · Spiel' }, { value: 2, label: '2 · Kader' }, { value: 3, label: '3 · Aufstellung' }]} />

    {step === 1 && !tournament && <div className="vp-row">
      <Segments label="Kader aus" value={source} onChange={next => choose(next, next === 'team' ? (isTeam(teamId) ? teamId : teams[0]?.id ?? '') : teamId)}
        options={[...(teams.length ? [{ value: 'team' as const, label: 'Mannschaft' }] : []), { value: 'free' as const, label: 'Freie Spielerauswahl' }]} />
      {history.length > 0 && <Action onClick={reuse}>Letzte Aufstellung übernehmen</Action>}
    </div>}
    {step === 1 && <div className="vp-fields">
      {source === 'team'
        ? <label>Mannschaft<select value={teamId} disabled={Boolean(tournament)} onChange={event => choose('team', event.target.value)}>
            {teams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}</select></label>
        : <label>Mannschaftsname<input value={freeName} maxLength={100} autoComplete="off" placeholder="z. B. Hobbyteam" onChange={event => setFreeName(event.target.value)} /></label>}
      <label>Gegner<input list="vp-opponents" value={opponent} maxLength={100} autoComplete="off" placeholder="Name wählen oder eingeben" onChange={event => setOpponent(event.target.value)} /></label>
      <datalist id="vp-opponents">{roster.opponents.filter(row => !row.archived).map(row => <option key={row.id} value={row.name} />)}</datalist>
      <label>Datum<input type="date" value={date} onChange={event => setDate(event.target.value)} /></label>
      {!tournament && <label>Wettbewerb<select value={competition} onChange={event => setCompetition(event.target.value as MatchDoc['competition'])}>
        {(['league', 'cup', 'friendly'] as const).map(key => <option key={key} value={key}>{competitions[key]}</option>)}</select></label>}
      <label>Spielsystem<select value={system} onChange={event => setSystem(event.target.value)}>
        {[...new Set([system, ...systems])].filter(Boolean).map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Regelvorlage<select value="" onChange={event => { const preset = rulePresets[event.target.value]; if (preset) { setRules(preset.rules); setLineup(null) } }}>
        <option value="">{Object.values(rulePresets).find(preset => JSON.stringify(preset.rules) === JSON.stringify(rules))?.label ?? 'Eigene Regeln'}</option>
        {Object.entries(rulePresets).map(([key, preset]) => <option key={key} value={key}>{preset.label}</option>)}</select></label>
      <details className="vp-rules"><summary>Regeln anpassen</summary><div className="vp-fields">
        {([['bestOf', 'Maximale Satzzahl', 1, 7], ['points', 'Punkte je Satz', 5, 50], ['deciderPoints', 'Punkte Entscheidungssatz', 5, 50], ['winBy', 'Mindestvorsprung', 1, 5],
          ['timeouts', 'Auszeiten je Satz', 0, 20], ['substitutions', 'Wechsel je Satz', 0, 99], ['minWomen', 'Mindestzahl Frauen', 0, 6]] as const).map(([key, label, min, max]) =>
          <label key={key}>{label}<input type="number" inputMode="numeric" min={min} max={max} value={rules[key]}
            onChange={event => setRules({ ...rules, [key]: Math.min(max, Math.max(min, Math.round(Number(event.target.value) || min))) })} /></label>)}
        <label>Punktelimit (leer = keines)<input type="number" inputMode="numeric" value={rules.cap ?? ''} onChange={event => setRules({ ...rules, cap: event.target.value ? Math.min(99, Math.max(5, Number(event.target.value))) : null })} /></label>
        <label>Mixed-Prüfung<select value={rules.mixedMode} onChange={event => setRules({ ...rules, mixedMode: event.target.value as Rules['mixedMode'] })}>
          <option value="block">Blockieren</option><option value="warn">Warnen</option><option value="off">Aus</option></select></label>
        <label className="vp-check"><input type="checkbox" checked={rules.allSets} onChange={event => setRules({ ...rules, allSets: event.target.checked })} />Alle Sätze spielen</label>
        <label className="vp-check"><input type="checkbox" checked={rules.strictSubs} onChange={event => setRules({ ...rules, strictSubs: event.target.checked })} />Feste Wechselpaare (Rückwechsel)</label>
      </div></details>
    </div>}

    {step === 2 && <>
      <p>{selected.length} ausgewählt · Antippen zum Ab- oder Anwählen, Rolle gilt für dieses Spiel.</p>
      {selected.length < 6 && <p role="status">Noch {6 - selected.length} Spieler wählen.</p>}
      <div className="vp-picks">{cards.map(player => {
        const on = ids.has(player.id)
        return <div key={player.id} className={'vp-pick' + (on ? ' is-on' : '')}>
          <button type="button" aria-pressed={on} onClick={() => setPlayer(player, !on)}><b>{jersey(player) || '–'}</b>{playerName(player)}</button>
          {on && <select aria-label={'Rolle ' + playerName(player)} value={picked[player.id]} onChange={event => setRole(player.id, event.target.value as Role)}>
            {roles.map(role => <option key={role}>{role}</option>)}</select>}
        </div>
      })}</div>
      {source === 'team'
        ? <div className="vp-row"><Action onClick={() => setPicking(true)}>Weitere Spieler hinzufügen</Action></div>
        : <PlayerPicker data={roster} selected={ids} add={player => setPlayer(player, true)} remove={player => setPlayer(player, false)} />}
      {picking && <GlassDialog title="Spieler hinzufügen" onClose={() => setPicking(false)}>
        <PlayerPicker data={roster} selected={ids} add={player => setPlayer(player, true)} remove={player => setPlayer(player, false)} />
      </GlassDialog>}
    </>}

    {step === 3 && <>
      <div className="vp-setup-court">
        <CourtPicker lineup={six} players={selected} libero={usedLibero} onChange={setLineup} />
        <div className="vp-fields vp-one">
          <div className="vp-row"><Action onClick={() => setLineup(rotate(six, -1))}>Zurückrotieren</Action><Action onClick={() => setLineup(rotate(six, 1))}>Weiterrotieren</Action></div>
          <label>Libero<select value={usedLibero ?? ''} onChange={event => { setLibero(event.target.value); setLineup(null) }}>
            <option value="">Ohne Libero</option>{selected.map(player => <option key={player.id} value={player.id}>{player.jersey} {player.name}</option>)}</select></label>
          <p>Erster Aufschlag</p>
          <Segments label="Erster Aufschlag" value={serving ?? ''} onChange={value => setServing(value as Side)}
            options={[{ value: 'us', label: 'Wir' }, { value: 'them', label: opponent.trim() || 'Gegner' }]} />
          <p>Unsere Seite aus Sicht der Erfassung</p>
          <Segments label="Seite" value={side} onChange={setSide} options={[{ value: 'left', label: 'Links' }, { value: 'right', label: 'Rechts' }]} />
          <p className="vp-summary">{teamName} – {opponent.trim()} · {system} · {rules.bestOf} Sätze max. bis {rules.points} · Start: {six.map(id => name(id)?.jersey || name(id)?.name || '?').join(', ')}</p>
        </div>
      </div>
      {mixed && <p role="alert">{mixed}</p>}
    </>}

    {error && <p role="alert">{error}</p>}
    <footer className="vp-row">
      {step > 1 && <Action onClick={() => setStep(step - 1)}>Zurück</Action>}
      {step < 3 && <Action className="vp-primary" disabled={!step1 || (step === 2 && selected.length < 6)} onClick={() => setStep(step + 1)}>Weiter</Action>}
      {step === 3 && <Action className="vp-primary" disabled={busy || !complete || !serving} onClick={() => void start()}>Spiel starten</Action>}
    </footer>
  </section>
}
