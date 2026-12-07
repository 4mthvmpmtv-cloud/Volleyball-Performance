import { buttons, doubleTapMs, type AttackType, type Discipline, type EventInput, type Grade, type MatchDoc, type MatchEvent, type MatchPlayer, type Side } from './model.js'

// Der Spielstand wird ausschließlich durch Abspielen der nicht zurückgenommenen Ereignisse berechnet.
// Rücknahmen und Korrekturen bleiben dadurch automatisch konsistent.

export type Rally = {
  winner: Side
  serving: Side
  rotation: number
  lineup: string[]
}
export type SetState = {
  number: number
  score: Record<Side, number>
  startLineup: string[]
  lineup: string[]
  startServing: Side
  serving: Side
  side: 'left' | 'right'
  rotation: number
  libero: string | null
  liberoFor: string | null
  substitutions: number
  pairs: { starter: string; substitute: string; back: boolean }[]
  timeouts: Record<Side, number>
  rallies: Rally[]
  switched: boolean
  closed: boolean
}
export type MatchState = {
  sets: SetState[]
  current: SetState | null
  setsWon: Record<Side, number>
  status: 'ready' | 'live' | 'break' | 'finished'
  incomplete: boolean
  /** Satz je Ereignis-ID, auch für Auswertungen */
  setOf: Map<string, number>
}

export const active = (match: MatchDoc) => match.events.filter(event => !event.voided)
export const rotate = (lineup: string[], step: 1 | -1) =>
  step === 1 ? [...lineup.slice(1), lineup[0]] : [lineup[5], ...lineup.slice(0, 5)]
const rotationNumber = (rotation: number, step: 1 | -1) => (rotation - 1 + step + 6) % 6 + 1

// Index 0..5 entspricht P1..P6. Vorderreihe sind P2, P3, P4.
export const frontRow = [1, 2, 3]

function releaseLibero(set: SetState) {
  if (!set.libero || !set.liberoFor) return
  const index = set.lineup.indexOf(set.libero)
  if (index >= 0) set.lineup[index] = set.liberoFor
  set.liberoFor = null
}

function enforceLibero(set: SetState) {
  if (!set.libero || !set.liberoFor) return
  const index = set.lineup.indexOf(set.libero)
  if (frontRow.includes(index) || (index === 0 && set.serving === 'us')) releaseLibero(set)
}

function turn(set: SetState, step: 1 | -1) {
  set.lineup = rotate(set.lineup, step)
  set.rotation = rotationNumber(set.rotation, step)
}

export function replay(match: MatchDoc): MatchState {
  const state: MatchState = { sets: [], current: null, setsWon: { us: 0, them: 0 }, status: 'ready', incomplete: false, setOf: new Map() }
  for (const event of active(match)) {
    const set = state.current
    if (event.type === 'matchEnd') {
      state.status = 'finished'
      state.incomplete = event.incomplete
      state.current = null
      continue
    }
    if (event.type === 'setStart') {
      state.current = {
        number: state.sets.length + 1, score: { us: 0, them: 0 }, startLineup: [...event.lineup], lineup: [...event.lineup],
        startServing: event.serving, serving: event.serving, side: event.side, rotation: 1, libero: event.libero, liberoFor: null,
        substitutions: 0, pairs: [], timeouts: { us: 0, them: 0 }, rallies: [], switched: false, closed: false,
      }
      state.sets.push(state.current)
      state.status = 'live'
      state.setOf.set(event.id, state.current.number)
      continue
    }
    if (!set) continue
    state.setOf.set(event.id, set.number)
    switch (event.type) {
      case 'point': {
        set.rallies.push({ winner: event.team, serving: set.serving, rotation: set.rotation, lineup: [...set.lineup] })
        set.score[event.team]++
        const sideOut = event.team !== set.serving
        set.serving = event.team
        if (sideOut && event.team === 'us') turn(set, 1)
        enforceLibero(set)
        break
      }
      case 'substitution': {
        const index = set.lineup.indexOf(event.out)
        if (index < 0 || set.lineup.includes(event.in)) break
        set.lineup[index] = event.in
        set.substitutions++
        const back = set.pairs.find(pair => pair.substitute === event.out && pair.starter === event.in && !pair.back)
        if (back) back.back = true
        else set.pairs.push({ starter: event.out, substitute: event.in, back: false })
        break
      }
      case 'libero': {
        if (!set.libero) break
        releaseLibero(set)
        const index = set.lineup.indexOf(event.out)
        if (index < 0 || frontRow.includes(index) || (index === 0 && set.serving === 'us')) break
        set.lineup[index] = set.libero
        set.liberoFor = event.out
        break
      }
      case 'liberoOut': releaseLibero(set); break
      case 'timeout': set.timeouts[event.team]++; break
      case 'rotate': turn(set, event.step); enforceLibero(set); break
      case 'lineup': set.lineup = [...event.lineup]; set.liberoFor = null; break
      case 'serving': set.serving = event.team; enforceLibero(set); break
      case 'sides': set.side = set.side === 'left' ? 'right' : 'left'; set.switched = true; break
      case 'setEnd': {
        set.closed = true
        if (set.score.us !== set.score.them) state.setsWon[set.score.us > set.score.them ? 'us' : 'them']++
        state.current = null
        state.status = 'break'
        break
      }
    }
  }
  return state
}

export const isDecider = (match: MatchDoc, set: number) => !match.rules.allSets && match.rules.bestOf > 1 && set === match.rules.bestOf
export const setTarget = (match: MatchDoc, set: number) => isDecider(match, set) ? match.rules.deciderPoints : match.rules.points

/** Gewinner nach Regelwerk, sonst null. Das Satzende wird immer erst nach Bestätigung gebucht. */
export function setWinner(match: MatchDoc, set: SetState): Side | null {
  const { us, them } = set.score
  const high = Math.max(us, them)
  const reached = high >= setTarget(match, set.number) && Math.abs(us - them) >= match.rules.winBy
  const capped = match.rules.cap !== null && high >= match.rules.cap && us !== them
  return reached || capped ? (us > them ? 'us' : 'them') : null
}

export function matchDecided(match: MatchDoc, state: MatchState) {
  if (match.rules.allSets) return state.sets.filter(set => set.closed).length >= match.rules.bestOf
  const needed = Math.floor(match.rules.bestOf / 2) + 1
  return state.setsWon.us >= needed || state.setsWon.them >= needed
}

export const needsSideSwitch = (match: MatchDoc, set: SetState) =>
  isDecider(match, set.number) && !set.switched && Math.max(set.score.us, set.score.them) >= Math.ceil(match.rules.deciderPoints / 2)

export function mixedProblem(match: MatchDoc, lineup: string[]) {
  if (match.rules.mixedMode === 'off' || match.rules.minWomen === 0) return null
  const women = lineup.filter(id => match.players.find(player => player.id === id)?.gender === 'F').length
  return women >= match.rules.minWomen ? null : `Mixed-Regel: mindestens ${match.rules.minWomen} Frauen auf dem Feld (aktuell ${women}).`
}

export function substitutionOptions(match: MatchDoc, set: SetState, out: string): { player: MatchPlayer; problem: string | null }[] {
  const bench = match.players.filter(player => !set.lineup.includes(player.id) && player.id !== set.libero && player.id !== set.liberoFor)
  return bench.map(player => {
    let problem: string | null = null
    if (out === set.libero) problem = 'Libero über „Libero zurück“ tauschen.'
    else if (set.substitutions >= match.rules.substitutions) problem = 'Alle Wechsel dieses Satzes verbraucht.'
    else if (match.rules.strictSubs) {
      const outPair = set.pairs.find(pair => pair.substitute === out || pair.starter === out)
      const inPair = set.pairs.find(pair => pair.substitute === player.id || pair.starter === player.id)
      const isReturn = outPair && !outPair.back && outPair.substitute === out && outPair.starter === player.id
      if (!isReturn && (outPair || inPair)) problem = 'Rückwechsel nur Starter gegen den eigenen Ersatz, je einmal.'
    }
    const mixed = mixedProblem(match, set.lineup.map(id => id === out ? player.id : id))
    if (!problem && mixed && match.rules.mixedMode === 'block') problem = mixed
    return { player, problem }
  })
}

const now = () => new Date().toISOString()

export function append(match: MatchDoc, input: EventInput, id: string = crypto.randomUUID()): MatchDoc {
  const at = now()
  return { ...match, updatedAt: at, events: [...match.events, { ...input, id, at } as MatchEvent] }
}

export const lastEvent = (match: MatchDoc) => active(match).at(-1)

function patch(match: MatchDoc, id: string, change: (event: MatchEvent) => MatchEvent): MatchDoc {
  return { ...match, updatedAt: now(), events: match.events.map(event => event.id === id ? change(event) : event) }
}

/** Nimmt das letzte fachliche Ereignis zurück. Die Historie bleibt erhalten. */
export function undo(match: MatchDoc) {
  const last = lastEvent(match)
  return last ? patch(match, last.id, event => ({ ...event, voided: true })) : match
}

export const voidEvent = (match: MatchDoc, id: string) => patch(match, id, event => ({ ...event, voided: true }))

export function correctRating(match: MatchDoc, id: string, change: { playerId: string; grade: Grade }) {
  return patch(match, id, event => event.type === 'rating' ? { ...event, ...change } : event)
}

/** Minus-Korrektur: der letzte Punkt dieser Mannschaft im laufenden Satz. */
export function removePoint(match: MatchDoc, team: Side) {
  const state = replay(match)
  if (!state.current) return match
  const number = state.current.number
  const point = active(match).findLast(event => event.type === 'point' && event.team === team && state.setOf.get(event.id) === number)
  return point ? voidEvent(match, point.id) : match
}

export type Tap = { eventId: string; playerId: string; discipline: Discipline; button: Grade; time: number }

/** Erster Tipp speichert sofort; der zweite Tipp auf dieselbe Taste wandelt dasselbe Ereignis um. */
export function tapRating(match: MatchDoc, previous: Tap | null, playerId: string, discipline: Discipline, button: Grade,
  attackType: AttackType, time: number): { match: MatchDoc; tap: Tap | null } {
  const double = buttons[discipline].find(entry => entry.grade === button)?.double
  if (double && previous && previous.playerId === playerId && previous.discipline === discipline && previous.button === button &&
      time - previous.time <= doubleTapMs && lastEvent(match)?.id === previous.eventId) {
    return { match: patch(match, previous.eventId, event => event.type === 'rating' ? { ...event, grade: double } : event), tap: null }
  }
  const id = crypto.randomUUID()
  const next = append(match, { type: 'rating', playerId, discipline, grade: button, attackType: discipline === 'attack' ? attackType : null }, id)
  return { match: next, tap: { eventId: id, playerId, discipline, button, time } }
}

export function reopenLastSet(match: MatchDoc) {
  let next = match
  for (const type of ['matchEnd', 'setEnd'] as const) {
    const event = active(next).findLast(entry => entry.type === type)
    if (!event) continue
    // Nur wenn danach kein neuer Satz begonnen wurde.
    const later = active(next).slice(active(next).indexOf(event) + 1)
    if (!later.some(entry => entry.type === 'setStart')) next = voidEvent(next, event.id)
  }
  return next
}
