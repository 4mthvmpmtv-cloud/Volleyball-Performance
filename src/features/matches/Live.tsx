import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowLeftRight, BarChart3, BookOpen, Ellipsis, Flag, ListChecks, Pause, Repeat, RotateCcw, RotateCw, Undo2, Users } from 'lucide-react'
import { Action, GlassDialog } from '../../design/components'
import { Court, CourtPicker } from './Court'
import { active, append, correctRating, matchDecided, mixedProblem, needsSideSwitch, removePoint, reopenLastSet, replay, rotate, setTarget, setWinner, substitutionOptions, tapRating, undo, voidEvent, type MatchState, type SetState, type Tap } from './engine'
import { attackLabels, disciplineLabels, disciplines, gradeInfo, legacyScale, scale, type Discipline, type EventInput, type Grade, type MatchDoc, type MatchEvent, type Side } from './model'
import { disciplineStats, formatPercent, playerSummary, ratings, teamSummary } from './stats'
import { currentMatch, saveMatch, useRecords } from './store'
import { go, Sample, Segments, SyncBadge } from './ui'
import { PlayerCards, PointButton, RatingMatrix, TeamRings } from './LiveParts'
import './live.css'

type Dialog = 'subs' | 'lineup' | 'timeout' | 'log' | 'legend' | 'more' | 'finish' | 'setEnd' | null

export default function Live({ id }: { id: string }) {
  const { matches, loaded } = useRecords()
  const stored = matches.find(match => match.id === id)
  if (!stored) return <div className="vp-live-missing"><p role="status">{loaded ? 'Dieses Spiel ist auf diesem Gerät nicht vorhanden.' : 'Lädt …'}</p><Action onClick={() => go('matches')}>Zum Spielbetrieb</Action></div>
  return <Board key={id} stored={stored} />
}

function Board({ stored: match }: { stored: MatchDoc }) {
  const [error, setError] = useState('')

  // Immer auf dem neuesten gespeicherten Stand aufbauen, auch bei sehr schnellen Tipps vor dem nächsten Rendern.
  const latest = () => currentMatch(match.id) ?? match
  function commit(change: (current: MatchDoc) => MatchDoc) {
    const current = latest()
    const next = change(current)
    if (next === current) return
    try {
      void saveMatch(next)
      setError('')
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Nicht gespeichert.') }
  }
  const add = (input: EventInput) => commit(current => append(current, input))

  const state = replay(match)
  const set = state.current
  const [dialog, setDialog] = useState<Dialog>(null)
  const [chosen, setChosen] = useState<string | null>(null)
  const [panel, setPanel] = useState<'rate' | 'stats'>('rate')
  const [flash, setFlash] = useState('')
  const rows = useMemo(() => ratings(match), [match])
  const tap = useRef<Tap | null>(null)

  // Neues eigenes Aufschlagrecht wählt den Aufschläger vor.
  const serveKey = set && set.serving === 'us' ? `${set.number}:${set.rotation}:${set.lineup[0]}` : ''
  const [previousServe, setPreviousServe] = useState('')
  if (serveKey !== previousServe) {
    setPreviousServe(serveKey)
    if (serveKey) setChosen(serveKey.split(':')[2])
  }
  const selected = chosen && set?.lineup.includes(chosen) ? chosen : null

  // Bildschirm während der Erfassung wach halten, soweit unterstützt.
  useEffect(() => {
    let lock: WakeLockSentinel | undefined
    const request = () => { if (document.visibilityState === 'visible') void navigator.wakeLock?.request('screen').then(value => { lock = value }).catch(() => {}) }
    request()
    document.addEventListener('visibilitychange', request)
    return () => { document.removeEventListener('visibilitychange', request); void lock?.release().catch(() => {}) }
  }, [])

  const winner = set ? setWinner(match, set) : null
  const winnerKey = set && winner ? `${set.number}:${set.score.us}:${set.score.them}` : ''
  const [previousWinner, setPreviousWinner] = useState('')
  if (winnerKey !== previousWinner) {
    setPreviousWinner(winnerKey)
    if (winnerKey) setDialog('setEnd')
  }

  function rate(discipline: Discipline, grade: Grade, time: number) {
    if (!selected) return
    const result = tapRating(latest(), tap.current, selected, discipline, grade, time)
    tap.current = result.tap
    commit(() => result.match)
    const rating = active(result.match).at(-1)
    if (rating?.type === 'rating') {
      const player = match.players.find(entry => entry.id === rating.playerId)
      setFlash(`${player?.name}: ${disciplineLabels[rating.discipline]} ${gradeInfo(rating.discipline, rating.grade, rating.v)!.label}`)
    }
  }
  function select(player: string) {
    setChosen(player)
    tap.current = null
  }
  function stepBack() {
    tap.current = null
    const current = latest()
    const last = active(current).at(-1)
    if (!last || (last.type === 'setStart' && state.sets.length === 1)) return
    commit(undo)
    setFlash('Zurückgenommen: ' + describe(current, last))
  }

  if (state.status === 'finished') return <Finished match={match} state={state} reopen={() => commit(reopenLastSet)} />
  if (!set) return <SetBreak match={match} state={state} error={error} add={add} reopen={() => commit(reopenLastSet)} />

  const summary = teamSummary(rows)
  const name = (player: string) => match.players.find(entry => entry.id === player)
  const mixed = mixedProblem(match, set.lineup)
  const setsText = `${state.setsWon.us} : ${state.setsWon.them}`
  const results = state.sets.filter(entry => entry.closed).map(entry => `${entry.score.us}:${entry.score.them}`).join('  ')
  const teamName = (team: Side) => team === 'us' ? match.teamName : match.opponentName

  function point(team: Side) {
    tap.current = null
    add({ type: 'point', team })
    setFlash('Punkt ' + teamName(team))
  }
  function takeBack(team: Side) {
    tap.current = null
    const current = latest()
    const next = removePoint(current, team)
    if (next === current) return setFlash(`${teamName(team)}: kein Punkt zum Abziehen`)
    commit(() => next)
    navigator.vibrate?.(30)
    setFlash(`−1 Punkt ${teamName(team)}`)
  }
  function timeout() {
    if (set!.timeouts.us >= match.rules.timeouts && !window.confirm('Auszeiten verbraucht. Trotzdem erfassen?')) return
    add({ type: 'timeout', team: 'us' })
    setDialog('timeout')
  }

  const teamLabel = (team: Side) => <p className={'vp-score-name vp-score-' + team}>
    <i className={set.serving === team ? 'is-serving' : ''} aria-hidden="true" />
    <span>{teamName(team)}</span>
    {set.serving === team && <span className="vp-sr">hat Aufschlag</span>}
  </p>

  return <section className="vp-live" aria-label="Live-Erfassung">
    <header className="vp-live-top">
      <button type="button" className="vp-round" aria-label="Spiel unterbrechen" onClick={() => go('matches')}><ArrowLeft /></button>
      <div className="vp-pane vp-scoreboard">
        {teamLabel('us')}
        <PointButton label="Punkt für uns" onAdd={() => point('us')} onRemove={() => takeBack('us')} />
        <div className="vp-score">
          <small>Satz {set.number} • bis {setTarget(match, set.number)}</small>
          <p><strong data-testid="score-us" key={'us' + set.score.us}>{set.score.us}</strong><span aria-hidden="true">:</span><strong data-testid="score-them" key={'them' + set.score.them}>{set.score.them}</strong></p>
          <small aria-label={'Satzstand ' + setsText}>Sätze {setsText}{results && <span> ({results.replaceAll('  ', ', ')})</span>}</small>
        </div>
        <PointButton label="Punkt für Gegner" onAdd={() => point('them')} onRemove={() => takeBack('them')} />
        {teamLabel('them')}
      </div>
      <SyncBadge compact />
    </header>

    <div className="vp-live-alerts">
      {error && <p role="alert" className="vp-live-alert">{error}</p>}
      {mixed && match.rules.mixedMode !== 'off' && <p role="alert" className="vp-live-alert">{mixed}</p>}
      {needsSideSwitch(match, set) && <p role="alert" className="vp-live-alert">Seitenwechsel im Entscheidungssatz. <Action onClick={() => add({ type: 'sides' })}>Seiten gewechselt</Action></p>}
      {winner && dialog !== 'setEnd' && <p role="alert" className="vp-live-alert">Satzende erreicht. <Action onClick={() => add({ type: 'setEnd' })}>Satz abschließen</Action></p>}
    </div>

    <div className="vp-pane vp-live-court">
      <Court lineup={set.lineup} players={match.players} selected={selected} serving={set.serving === 'us'} libero={set.libero} liberoFor={set.liberoFor} mirrored={set.side === 'right'} onSelect={select} />
      {set.libero && <div className="vp-libero">
        {set.liberoFor
          ? <Action onClick={() => add({ type: 'liberoOut' })}>Libero zurück für {name(set.liberoFor)?.name}</Action>
          : selected && [0, 4, 5].includes(set.lineup.indexOf(selected)) && !(set.lineup[0] === selected && set.serving === 'us')
            ? <Action onClick={() => { add({ type: 'libero', out: selected }); setChosen(set.libero) }}>Libero für {name(selected)?.name}</Action>
            : <small>Libero: {name(set.libero)?.name} · Hinterfeldspieler wählen</small>}
      </div>}
    </div>

    <div className="vp-pane vp-live-rating">
      <div className="vp-tabs" role="group" aria-label="Ansicht">
        <button type="button" aria-pressed={panel === 'rate'} onClick={() => setPanel('rate')}><ListChecks aria-hidden="true" />Aktion bewerten</button>
        <button type="button" aria-pressed={panel === 'stats'} onClick={() => setPanel('stats')}><BarChart3 aria-hidden="true" />Statistik</button>
      </div>
      <p className="vp-live-status">
        <span>{selected ? <><b>{name(selected)?.jersey} {name(selected)?.name}</b> · P{set.lineup.indexOf(selected) + 1}</> : <b>Spieler im Feld antippen</b>}</span>
        <span role="status">{flash}</span>
      </p>
      {panel === 'rate'
        ? <RatingMatrix disabled={!selected} onRate={rate} />
        : <div className="vp-live-stats"><PlayerTable match={match} /><Action onClick={() => go('analysis/match/' + match.id)}>Vollständige Analyse</Action></div>}
    </div>

    <div className="vp-pane vp-live-bar" role="toolbar" aria-label="Spielsteuerung">
      <button type="button" className="vp-control vp-undo" onClick={stepBack}><Undo2 aria-hidden="true" />Rückgängig</button>
      <button type="button" className="vp-control" onClick={() => { tap.current = null; add({ type: 'rotate', step: 1 }) }}><RotateCw aria-hidden="true" />Rotation<em data-testid="rotation">{set.rotation}</em></button>
      <button type="button" className="vp-control" onClick={() => add({ type: 'sides' })}><ArrowLeftRight aria-hidden="true" />Seitenwechsel</button>
      <i className="vp-divider" aria-hidden="true" />
      <button type="button" className="vp-control" onClick={timeout}><Pause aria-hidden="true" />Auszeit {set.timeouts.us}/{match.rules.timeouts}</button>
      <button type="button" className="vp-control" onClick={() => setDialog('subs')}><Repeat aria-hidden="true" />Wechsel {set.substitutions}/{match.rules.substitutions}</button>
      <button type="button" className="vp-control" onClick={() => setDialog('lineup')}><Users aria-hidden="true" />Aufstellung</button>
      <button type="button" className="vp-control" onClick={() => setDialog('more')}><Ellipsis aria-hidden="true" />Mehr</button>
    </div>

    <section className="vp-pane vp-live-players" aria-label="Einzelspielerperformance">
      <h2><i aria-hidden="true" />Einzelspielerperformance – {match.teamName}</h2>
      <PlayerCards lineup={set.lineup} players={match.players} rows={rows} selected={selected} onSelect={select} />
    </section>
    <section className="vp-pane vp-live-team" aria-label="Teamperformance">
      <h2><BarChart3 aria-hidden="true" />Teamperformance – {match.teamName}</h2>
      <TeamRings summary={summary} />
    </section>

    {dialog === 'more' && <GlassDialog title="Weitere Aktionen" onClose={() => setDialog(null)}>
      <div className="vp-stack">
        <Action onClick={() => { add({ type: 'timeout', team: 'them' }); setFlash('Auszeit ' + match.opponentName); setDialog(null) }}><Pause />Gegner-Auszeit erfassen ({set.timeouts.them})</Action>
        <Action onClick={() => { add({ type: 'serving', team: set.serving === 'us' ? 'them' : 'us' }); setDialog(null) }}><ArrowLeftRight />Aufschlagrecht wechseln</Action>
        <Action onClick={() => { add({ type: 'rotate', step: -1 }); setDialog(null) }}><RotateCcw />Rotation zurück</Action>
        <Action onClick={() => setDialog('log')}><ListChecks />Spielverlauf und Korrektur</Action>
        <Action onClick={() => setDialog('legend')}><BookOpen />Legende</Action>
        <Action onClick={() => setDialog('finish')}><Flag />Satz oder Spiel beenden</Action>
      </div>
    </GlassDialog>}
    {dialog === 'subs' && <Substitutions match={match} set={set} close={() => setDialog(null)} apply={(out, into) => { add({ type: 'substitution', out, in: into }); setChosen(into); setDialog(null) }} />}
    {dialog === 'lineup' && <LineupEditor match={match} set={set} close={() => setDialog(null)} apply={lineup => { add({ type: 'lineup', lineup }); setDialog(null) }} />}
    {dialog === 'timeout' && <Timeout match={match} set={set} close={() => setDialog(null)} />}
    {dialog === 'log' && <Log match={match} state={state} close={() => setDialog(null)} remove={event => commit(current => voidEvent(current, event))} correct={(event, change) => commit(current => correctRating(current, event, change))} />}
    {dialog === 'legend' && <GlassDialog title="Legende" onClose={() => setDialog(null)}>
      {disciplines.map(key => <p key={key}><b>{disciplineLabels[key]}:</b> {scale[key].map(entry => `${entry.label} ${entry.points}`).join(' · ')}</p>)}
      <p>Zweiter Tipp innerhalb von 0,3 Sekunden wandelt dieselbe Bewertung um. Bewertungen vergeben keine Spielpunkte.</p>
      <p>+1 gedrückt halten zieht genau einen Punkt ab.</p>
      <p className="vp-hint">Bewertungen aus älteren Spielen behalten ihre damaligen Punktwerte, zum Beispiel Aufschlag und Block „Gut“ 50 und „Sehr gut“ 75.</p>
    </GlassDialog>}
    {dialog === 'setEnd' && <GlassDialog title={`Satz ${set.number} beenden?`} onClose={() => setDialog(null)}>
      <p className="vp-big">{set.score.us} : {set.score.them}</p>
      <div className="vp-row"><Action className="vp-primary" onClick={() => { add({ type: 'setEnd' }); setDialog(null) }}>Satz abschließen</Action><Action onClick={() => setDialog(null)}>Weiter erfassen</Action></div>
    </GlassDialog>}
    {dialog === 'finish' && <GlassDialog title="Satz oder Spiel beenden" onClose={() => setDialog(null)}>
      <p>Stand {set.score.us}:{set.score.them} in Satz {set.number}.</p>
      <div className="vp-stack">
        {set.score.us !== set.score.them && <Action onClick={() => { add({ type: 'setEnd' }); setDialog(null) }}>Satz manuell abschließen</Action>}
        <Action onClick={() => { commit(current => append(append(current, { type: 'setEnd' }), { type: 'matchEnd', incomplete: true })); setDialog(null) }}>Spiel vorzeitig beenden (unvollständig)</Action>
        <Action onClick={() => go('matches')}>Nur unterbrechen und später fortsetzen</Action>
      </div>
    </GlassDialog>}
  </section>
}

function describe(match: MatchDoc, event: MatchEvent) {
  const name = (id: string) => match.players.find(player => player.id === id)?.name ?? '?'
  switch (event.type) {
    case 'rating': return `${name(event.playerId)} · ${disciplineLabels[event.discipline]} ${gradeInfo(event.discipline, event.grade, event.v)!.label}${event.attackType ? ' · ' + attackLabels[event.attackType] : ''}`
    case 'point': return `Punkt ${event.team === 'us' ? match.teamName : match.opponentName}`
    case 'substitution': return `Wechsel ${name(event.out)} → ${name(event.in)}`
    case 'libero': return `Libero für ${name(event.out)}`
    case 'liberoOut': return 'Libero zurück'
    case 'timeout': return `Auszeit ${event.team === 'us' ? match.teamName : match.opponentName}`
    case 'rotate': return event.step === 1 ? 'Rotation vor' : 'Rotation zurück'
    case 'lineup': return 'Aufstellung korrigiert'
    case 'serving': return 'Aufschlagrecht geändert'
    case 'sides': return 'Seitenwechsel'
    case 'setStart': return 'Satzbeginn'
    case 'setEnd': return 'Satzende'
    case 'matchEnd': return 'Spielende'
  }
}

function Log({ match, state, close, remove, correct }: {
  match: MatchDoc; state: MatchState; close: () => void; remove: (id: string) => void; correct: (id: string, change: { playerId: string; grade: Grade }) => void
}) {
  const [editing, setEditing] = useState('')
  const events = active(match).toReversed().filter(event => event.type !== 'setStart' && event.type !== 'matchEnd')
  return <GlassDialog title="Verlauf und Korrektur" onClose={close}>
    {!events.length && <p>Noch keine Einträge.</p>}
    <ul className="vp-log">{events.slice(0, 200).map(event => <li key={event.id}>
      <div><small>S{state.setOf.get(event.id)}</small> {describe(match, event)}</div>
      <div className="vp-row">
        {event.type === 'rating' && <Action onClick={() => setEditing(editing === event.id ? '' : event.id)}>Ändern</Action>}
        {event.type !== 'setEnd' && <Action onClick={() => remove(event.id)}>Löschen</Action>}
      </div>
      {editing === event.id && event.type === 'rating' && <div className="vp-fields">
        <label>Spieler<select value={event.playerId} onChange={e => correct(event.id, { playerId: e.target.value, grade: event.grade })}>
          {match.players.map(player => <option key={player.id} value={player.id}>{player.jersey} {player.name}</option>)}</select></label>
        <label>Bewertung<select value={event.grade} onChange={e => correct(event.id, { playerId: event.playerId, grade: e.target.value as Grade })}>
          {(event.v === 2 ? scale : legacyScale)[event.discipline].map(entry => <option key={entry.grade} value={entry.grade}>{entry.label}</option>)}</select></label>
      </div>}
    </li>)}</ul>
  </GlassDialog>
}

function Substitutions({ match, set, close, apply }: { match: MatchDoc; set: SetState; close: () => void; apply: (out: string, into: string) => void }) {
  const [out, setOut] = useState<string | null>(null)
  const options = out ? substitutionOptions(match, set, out) : []
  return <GlassDialog title={out ? 'Wer kommt?' : 'Wer geht?'} onClose={close}>
    {!out ? <Court lineup={set.lineup} players={match.players} selected={null} libero={set.libero} mirrored={set.side === 'right'} onSelect={player => setOut(player)} />
      : <div className="vp-stack">
        <p>Raus: {match.players.find(player => player.id === out)?.name}</p>
        {!options.length && <p>Keine Bankspieler vorhanden.</p>}
        {options.map(option => <div key={option.player.id}>
          <Action disabled={Boolean(option.problem)} onClick={() => apply(out, option.player.id)}>{option.player.jersey} {option.player.name} · {option.player.role}</Action>
          {option.problem && <small className="vp-hint">{option.problem}</small>}
        </div>)}
        <Action onClick={() => setOut(null)}>Zurück</Action>
        <p className="vp-hint">Regelfreie Korrekturen sind über „Aufstellung“ möglich.</p>
      </div>}
  </GlassDialog>
}

function LineupEditor({ match, set, close, apply }: { match: MatchDoc; set: SetState; close: () => void; apply: (lineup: string[]) => void }) {
  const [lineup, setLineup] = useState(set.lineup)
  const mixed = mixedProblem(match, lineup)
  return <GlassDialog title="Aufstellung korrigieren" onClose={close}>
    <p className="vp-hint">Korrektur ohne Wechselzählung. Die Änderung wird protokolliert.</p>
    <RotateRow onRotate={step => setLineup(rotate(lineup, step))} />
    <CourtPicker lineup={lineup} players={match.players} libero={set.libero} mirrored={set.side === 'right'} onChange={setLineup} />
    {mixed && <p role="alert">{mixed}</p>}
    <Action className="vp-primary" disabled={Boolean(mixed) && match.rules.mixedMode === 'block'} onClick={() => apply(lineup)}>Übernehmen</Action>
  </GlassDialog>
}

function RotateRow({ onRotate }: { onRotate: (step: 1 | -1) => void }) {
  return <div className="vp-row"><Action onClick={() => onRotate(-1)}><RotateCcw />Zurückrotieren</Action><Action onClick={() => onRotate(1)}><RotateCw />Weiterrotieren</Action></div>
}

function Timeout({ match, set, close }: { match: MatchDoc; set: SetState; close: () => void }) {
  const [started] = useState(() => Date.now())
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 500)
    return () => clearInterval(timer)
  }, [started])
  return <GlassDialog title="Auszeit" onClose={close}>
    <p className="vp-big" role="timer">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</p>
    <p className="vp-center">{set.score.us} : {set.score.them} · Satz {set.number}</p>
    <PlayerTable match={match} set={set.number} />
    <Action className="vp-primary" onClick={close}>Spiel fortsetzen</Action>
  </GlassDialog>
}

export function PlayerTable({ match, set }: { match: MatchDoc; set?: number }) {
  const rows = ratings(match, set)
  const players = match.players.map(player => ({ player, own: rows.filter(row => row.playerId === player.id) })).filter(entry => entry.own.length)
  if (!players.length) return <p>Noch keine Bewertungen.</p>
  return <div className="vp-table-wrap"><table><thead><tr><th>Spieler</th><th>Gesamt</th>{['Auf', 'Block', 'Ann', 'Zusp', 'Angr'].map(label => <th key={label}>{label}</th>)}<th>Aktionen</th></tr></thead>
    <tbody>{players.map(({ player, own }) => <tr key={player.id}><th scope="row">{player.name}</th><td>{formatPercent(playerSummary(own).performance)}</td>
      {disciplines.map(key => <td key={key}>{formatPercent(disciplineStats(own, key).performance)}</td>)}<td><Sample n={own.length} /></td></tr>)}</tbody></table></div>
}

function SetBreak({ match, state, add, reopen, error }: { match: MatchDoc; state: MatchState; add: (input: EventInput) => void; reopen: () => void; error: string }) {
  const last = state.sets.at(-1)!
  const [lineup, setLineup] = useState(last.startLineup)
  const [serving, setServing] = useState<Side | ''>(state.sets.length + 1 < match.rules.bestOf || match.rules.allSets ? (last.startServing === 'us' ? 'them' : 'us') : '')
  const [side, setSide] = useState<'left' | 'right'>(last.side === 'left' ? 'right' : 'left')
  const decided = matchDecided(match, state)
  const mixed = mixedProblem(match, lineup)
  const number = state.sets.length + 1
  return <section className="vp-card vp-break">
    <header className="vp-row"><h2>Satz {last.number} beendet · {last.score.us}:{last.score.them}</h2><SyncBadge /></header>
    <p className="vp-big">{match.teamName} {state.setsWon.us} : {state.setsWon.them} {match.opponentName}</p>
    <div className="vp-row">
      {decided && <Action className="vp-primary" onClick={() => add({ type: 'matchEnd', incomplete: false })}>Spiel abschließen</Action>}
      <Action onClick={reopen}>Satz wieder öffnen</Action>
      <Action onClick={() => { if (window.confirm('Spiel vorzeitig als unvollständig beenden?')) add({ type: 'matchEnd', incomplete: !decided }) }}>Spiel beenden</Action>
      <Action onClick={() => go('matches')}>Unterbrechen</Action>
    </div>
    {!decided && number <= match.rules.bestOf && <>
      <h2>Aufstellung Satz {number}</h2>
      <div className="vp-setup-court">
        <CourtPicker lineup={lineup} players={match.players} libero={last.libero} mirrored={side === 'right'} onChange={setLineup} />
        <div className="vp-fields vp-one">
          <RotateRow onRotate={step => setLineup(rotate(lineup, step))} />
          <Action onClick={() => setLineup(last.lineup.map(id => id === last.libero ? last.liberoFor! : id))}>Letzte Rotation übernehmen</Action>
          <p>Erster Aufschlag</p>
          <Segments label="Erster Aufschlag" value={serving} onChange={setServing} options={[{ value: 'us', label: 'Wir' }, { value: 'them', label: match.opponentName }]} />
          <p>Unsere Seite</p>
          <Segments label="Seite" value={side} onChange={setSide} options={[{ value: 'left', label: 'Links' }, { value: 'right', label: 'Rechts' }]} />
        </div>
      </div>
      {mixed && <p role="alert">{mixed}</p>}
      {error && <p role="alert">{error}</p>}
      <Action className="vp-primary" disabled={!serving || (Boolean(mixed) && match.rules.mixedMode === 'block')}
        onClick={() => add({ type: 'setStart', lineup, serving: serving as Side, side, libero: last.libero && !lineup.includes(last.libero) ? last.libero : null })}>Satz {number} starten</Action>
    </>}
    <h2>Werte aus Satz {last.number}</h2>
    <PlayerTable match={match} set={last.number} />
  </section>
}

function Finished({ match, state, reopen }: { match: MatchDoc; state: MatchState; reopen: () => void }) {
  return <section className="vp-card vp-break">
    <header className="vp-row"><h2>Spiel beendet{state.incomplete ? ' · unvollständig' : ''}</h2><SyncBadge /></header>
    <p className="vp-big">{match.teamName} {state.setsWon.us} : {state.setsWon.them} {match.opponentName}</p>
    <p className="vp-center">{state.sets.map(set => `${set.score.us}:${set.score.them}`).join(' · ')}</p>
    <p className="vp-center">Automatisch im Archiv gespeichert.</p>
    <div className="vp-row">
      <Action className="vp-primary" onClick={() => go('analysis/match/' + match.id)}>Analyse und PDF</Action>
      {match.tournamentId && <Action onClick={() => go('matches/tournament/' + match.tournamentId)}>Zum Turnier</Action>}
      <Action onClick={() => go('matches')}>Zum Spielbetrieb</Action>
      <Action onClick={() => { if (window.confirm('Spiel zur Korrektur wieder öffnen?')) reopen() }}>Zur Korrektur öffnen</Action>
    </div>
    <PlayerTable match={match} />
  </section>
}
