import { cloneElement, useId, useState, type FormEvent, type ReactElement, type ReactNode } from 'react'
import { Action, GlassDialog } from '../../design/components'
import { measurementKinds, positions, playerStates, playerName, states, tests, type Measurement, type Membership, type Opponent, type Player, type Season, type Team } from './model'

export function Field({ label, children }: { label: string; children: ReactElement<{ id?: string }> }) {
  const id = useId()
  return <div className="vp-team-field"><label htmlFor={id}>{label}</label>{cloneElement(children, { id })}</div>
}

export function SubmitForm({ submit, children, label = 'Speichern' }: {
  submit: (values: FormData) => Promise<void>; children: ReactNode; label?: string
}) {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const values = new FormData(event.currentTarget)
    setBusy(true)
    setMessage('')
    try { await submit(values) }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Speichern fehlgeschlagen.') }
    finally { setBusy(false) }
  }
  return <form className="vp-team-form" onSubmit={event => void onSubmit(event)}>
    <fieldset disabled={busy}>
      {children}
      {message && <p role="alert">{message}</p>}
      <Action type="submit">{busy ? 'Wird gespeichert …' : label}</Action>
    </fieldset>
  </form>
}

function Text({ label, name, value = '', required = false, max = 120, type = 'text' }: {
  label: string; name: string; value?: string; required?: boolean; max?: number; type?: string
}) {
  return <Field label={label}><input name={name} defaultValue={value} required={required} maxLength={max} type={type} /></Field>
}

const string = (data: FormData, key: string) => String(data.get(key) ?? '').trim()
const number = (data: FormData, key: string) => string(data, key) === '' ? null : Number(string(data, key))
const checked = (data: FormData, key: string) => data.get(key) === 'on'

async function readPhoto(input: FormDataEntryValue | null, previous: string) {
  if (!(input instanceof File) || !input.size) return previous
  if (input.size > 8_000_000 || !['image/jpeg', 'image/png', 'image/webp'].includes(input.type)) {
    throw new Error('Bitte JPEG, PNG oder WebP mit höchstens 8 MB wählen.')
  }
  const bitmap = await createImageBitmap(input)
  try {
    const scale = Math.min(1, 320 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Das Bild konnte nicht verarbeitet werden.')
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', .77)
  } finally { bitmap.close() }
}

export function TeamForm({ team, save }: { team?: Team; save: (value: Team) => Promise<void> }) {
  return <SubmitForm submit={data => save({
    id: team?.id ?? crypto.randomUUID(), name: string(data, 'name'), system: string(data, 'system'),
    goal: string(data, 'goal'), archived: checked(data, 'archived'),
  })}>
    <Text label="Mannschaftsname" name="name" value={team?.name} required max={100} />
    <Text label="Spielsystem" name="system" value={team?.system} />
    <Field label="Sportliche Ziele und Einstellungen"><textarea name="goal" maxLength={1500} defaultValue={team?.goal} /></Field>
    {team && <Field label="Archiviert"><input type="checkbox" name="archived" defaultChecked={team.archived} /></Field>}
  </SubmitForm>
}

export function SeasonForm({ season, save }: { season?: Season; save: (value: Season) => Promise<void> }) {
  return <SubmitForm submit={data => save({
    id: season?.id ?? crypto.randomUUID(), name: string(data, 'name'), starts: string(data, 'starts'),
    ends: string(data, 'ends'), archived: checked(data, 'archived'),
  })}>
    <Text label="Saisonname" name="name" value={season?.name} required max={100} />
    <Text label="Beginn" name="starts" value={season?.starts} type="date" />
    <Text label="Ende" name="ends" value={season?.ends} type="date" />
    {season && <Field label="Archiviert"><input type="checkbox" name="archived" defaultChecked={season.archived} /></Field>}
  </SubmitForm>
}

function Position({ label, name, value, optional = false }: { label: string; name: string; value?: string; optional?: boolean }) {
  return <Field label={label}><select name={name} defaultValue={value ?? (optional ? '' : 'UNI')}>
    {optional && <option value="">Keine</option>}
    {positions.map(position => <option key={position}>{position}</option>)}
  </select></Field>
}

export function Avatar({ player }: { player: Player }) {
  return player.photo ? <img className="vp-team-avatar" src={player.photo} alt="" /> :
    <span className="vp-team-avatar" aria-hidden="true">{player.firstName[0]}{player.lastName[0]}</span>
}

export function PlayerForm({ player, save }: { player?: Player; save: (value: Player) => Promise<void> }) {
  return <SubmitForm submit={async data => save({
    id: player?.id ?? crypto.randomUUID(), firstName: string(data, 'firstName'), lastName: string(data, 'lastName'),
    displayName: string(data, 'displayName'), gender: string(data, 'gender') as Player['gender'],
    primary: string(data, 'primary') as Player['primary'], secondary: string(data, 'secondary') as Player['secondary'],
    status: string(data, 'status') as Player['status'], mergedInto: null,
    photo: checked(data, 'remove') ? '' : await readPhoto(data.get('photo'), player?.photo ?? ''),
  })}>
    <Text label="Vorname" name="firstName" value={player?.firstName} required max={100} />
    <Text label="Nachname" name="lastName" value={player?.lastName} required max={100} />
    <Text label="Anzeigename" name="displayName" value={player?.displayName} />
    <Field label="Regelrelevante Geschlechtskategorie"><select name="gender" defaultValue={player?.gender ?? ''}>
      <option value="">Keine Angabe</option><option value="F">Weiblich</option><option value="M">Männlich</option><option value="X">Divers</option>
    </select></Field>
    <Position label="Hauptposition" name="primary" value={player?.primary} />
    <Position label="Nebenposition" name="secondary" value={player?.secondary} optional />
    <Field label="Status"><select name="status" defaultValue={player?.status ?? 'active'}>
      {playerStates.map(status => <option key={status} value={status}>{states[status]}</option>)}
    </select></Field>
    <Field label="Spielerbild"><input name="photo" type="file" accept="image/jpeg,image/png,image/webp" /></Field>
    {player?.photo && <Field label="Bild entfernen"><input name="remove" type="checkbox" /></Field>}
  </SubmitForm>
}

export function AssignmentForm({ members, players, save }: {
  members: Membership[]; players: Player[]
  save: (id: string, jersey: string, active: boolean) => Promise<void>
}) {
  const [chosen, setChosen] = useState('')
  const member = members.find(row => row.playerId === chosen)
  return <SubmitForm submit={data => save(chosen, string(data, 'jersey'), checked(data, 'active'))}>
    <Field label="Vereinsprofil"><select required value={chosen} onChange={event => setChosen(event.target.value)}>
      <option value="">Auswählen</option>{players.map(player => <option key={player.id} value={player.id}>
        {playerName(player)} · {player.primary}{member?.playerId === player.id ? ' · im Kader' : ''}
      </option>)}
    </select></Field>
    <div key={chosen}>
      <Field label="Trikotnummer"><input name="jersey" inputMode="numeric" pattern="[0-9]{1,3}" maxLength={3} defaultValue={member?.jersey} /></Field>
      <Field label="Aktiv im Kader"><input name="active" type="checkbox" defaultChecked={member?.active ?? true} /></Field>
    </div>
  </SubmitForm>
}

export function OpponentForm({ opponent, save }: { opponent?: Opponent; save: (value: Opponent) => Promise<void> }) {
  return <SubmitForm submit={async data => save({
    id: opponent?.id ?? crypto.randomUUID(), name: string(data, 'name'), club: string(data, 'club'),
    league: string(data, 'league'), notes: string(data, 'notes'), archived: checked(data, 'archived'),
    logo: checked(data, 'remove') ? '' : await readPhoto(data.get('logo'), opponent?.logo ?? ''),
    roster: string(data, 'roster').split(/\r?\n/).filter(Boolean).map(line => {
      const [name = '', jersey = '', extra] = line.split(';').map(part => part.trim())
      if (extra !== undefined) throw new Error('Pro Zeile Name und optionale Nummer mit Semikolon trennen.')
      return { name, jersey }
    }),
  })}>
    <Text label="Name" name="name" value={opponent?.name} required max={100} />
    <Text label="Verein" name="club" value={opponent?.club} />
    <Text label="Liga" name="league" value={opponent?.league} />
    <Field label="Taktische Notizen"><textarea name="notes" maxLength={1500} defaultValue={opponent?.notes} /></Field>
    <Field label="Gegnerkader: Name;Nummer pro Zeile"><textarea name="roster" maxLength={8400}
      defaultValue={opponent?.roster.map(row => row.name + ';' + row.jersey).join('\n')} /></Field>
    <Field label="Logo"><input name="logo" type="file" accept="image/jpeg,image/png,image/webp" /></Field>
    {opponent?.logo && <Field label="Logo entfernen"><input name="remove" type="checkbox" /></Field>}
    {opponent && <Field label="Archiviert"><input name="archived" type="checkbox" defaultChecked={opponent.archived} /></Field>}
  </SubmitForm>
}

function MeasureField({ label, name, max = 400, value }: { label: string; name: string; max?: number; value?: number | null }) {
  return <Field label={label}><input name={name} type="number" step=".1" min={1} max={max} defaultValue={value ?? ''} /></Field>
}

export function MeasurementForm({ playerId, correction, save }: {
  playerId: string; correction?: Measurement; save: (value: Measurement) => Promise<void>
}) {
  const [kind, setKind] = useState<Measurement['kind']>(correction?.kind ?? 'body')
  return <SubmitForm submit={data => save({
    id: crypto.randomUUID(), playerId: correction?.playerId ?? playerId, kind, date: string(data, 'date'),
    height: number(data, 'height'), weight: number(data, 'weight'),
    standingOne: number(data, 'standingOne'), standingTwo: number(data, 'standingTwo'),
    reached: kind === 'body' ? null : number(data, 'reached'),
    basis: kind === 'body' ? null : kind === 'block' ? 'two' : string(data, 'basis') as 'one' | 'two',
    corrects: correction?.id ?? null,
  })}>
    <Field label="Messart"><select value={kind} disabled={Boolean(correction)} onChange={event => setKind(event.target.value as Measurement['kind'])}>
      {measurementKinds.map(key => <option key={key} value={key}>{tests[key]}</option>)}
    </select></Field>
    <Text label="Messdatum" name="date" value={correction?.date} required type="date" />
    <MeasureField label="Körpergröße (cm)" name="height" value={correction?.height} />
    <MeasureField label="Körpergewicht (kg)" name="weight" value={correction?.weight} max={350} />
    <MeasureField label="Standreichhöhe einarmig (cm)" name="standingOne" value={correction?.standingOne} />
    <MeasureField label="Standreichhöhe beidarmig (cm)" name="standingTwo" value={correction?.standingTwo} />
    {kind !== 'body' && <MeasureField label="Erreichte Höhe (cm)" name="reached" value={correction?.reached} />}
    {kind !== 'body' && kind !== 'block' && <Field label="Bezugsreichhöhe"><select name="basis" defaultValue={correction?.basis ?? 'one'}>
      <option value="one">Einarmig</option><option value="two">Beidarmig</option>
    </select></Field>}
    {kind === 'block' && <p>Blockmessungen verwenden die beidarmige Standreichhöhe.</p>}
  </SubmitForm>
}

export function TeamDialog({ title, children, done }: { title: string; children: ReactNode; done: () => void }) {
  return <GlassDialog title={title} onClose={done}>{children}</GlassDialog>
}
