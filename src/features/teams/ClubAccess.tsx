import { useState } from 'react'
import { Action } from '../../design/components'
import { openSettings } from '../../design/settingsBus'
import { SubmitForm } from './forms'
import { DeviceForm } from './DeviceForm'
import { refreshRoster, signOutRoster, useRoster } from './useRoster'

/** Hinweis in Bereichen, die eine Gerätefreigabe brauchen: die Freigabe selbst liegt in den Einstellungen. */
export function AccessNotice({ text }: { text?: string }) {
  return <>
    <p>{text ?? 'Mit Vereins-ID und Verwaltungsschlüssel einmalig freigeben.'}</p>
    <Action onClick={openSettings}>Vereinszugang in den Einstellungen öffnen</Action>
  </>
}

/** Abschnitt „Vereinszugang“ der Einstellungen: Erstfreigabe, Vereinswechsel und Abmeldung. */
export default function ClubAccess() {
  const state = useRoster()
  const [mode, setMode] = useState<'switch' | 'signOut'>()
  const close = () => setMode(undefined)
  return <section className="vp-settings-section vp-club-access" aria-labelledby="vp-club-access-title">
    <h3 id="vp-club-access-title">Vereinszugang</h3>
    {state.kind === 'unauthorized' && <>
      <p>Mit Vereins-ID und Verwaltungsschlüssel einmalig freigeben.</p>
      <DeviceForm />
    </>}
    {(state.kind === 'checking' || state.kind === 'unavailable') && <>
      <p role="status">{state.message ?? 'Vereinsfreigabe wird geprüft …'}</p>
      {state.kind === 'unavailable' && <Action onClick={() => void refreshRoster()}>Erneut prüfen</Action>}
    </>}
    {state.kind === 'ready' && <>
      <p>Dieses Gerät ist freigegeben für <strong>{state.value.organizationName}</strong>.</p>
      <div className="vp-club-actions">
        <Action aria-pressed={mode === 'switch'} onClick={() => setMode(mode === 'switch' ? undefined : 'switch')}>Verein wechseln</Action>
        <Action aria-pressed={mode === 'signOut'} onClick={() => setMode(mode === 'signOut' ? undefined : 'signOut')}>Abmelden</Action>
      </div>
      {mode === 'switch' && <DeviceForm label="Verein wechseln" done={close} />}
      {mode === 'signOut' && <SubmitForm label="Gerät abmelden" submit={async () => { await signOutRoster(); close() }}>
        <p>Die lokale Gerätefreigabe wird widerrufen.</p>
      </SubmitForm>}
    </>}
  </section>
}
