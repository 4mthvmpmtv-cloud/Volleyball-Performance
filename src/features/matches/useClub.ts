import { useEffect, useState } from 'react'
import { useRoster } from '../teams/useRoster'
import { readRosterVault, type RosterDraft } from '../teams/vault'
import { closeClub, openClub } from './store'

export type Club = { kind: 'ready'; value: RosterDraft } | { kind: 'checking' | 'unauthorized' | 'unavailable'; message?: string }

/**
 * Hält den Verein während kurzer Netzprüfungen sichtbar. Schlechtes Hallen-WLAN darf eine laufende
 * Erfassung nicht ausblenden; ein bestätigter Entzug der Freigabe blendet sie aus.
 */
export function useClub(): Club {
  const roster = useRoster()
  const [kept, setKept] = useState<RosterDraft>()
  if (roster.kind === 'ready' && kept !== roster.value) setKept(roster.value)
  if (roster.kind === 'unauthorized' && kept) setKept(undefined)
  useEffect(() => {
    let cancelled = false
    if (roster.kind === 'unauthorized') void closeClub()
    else if (roster.kind !== 'ready') void readRosterVault().then(cached => { if (!cancelled && cached) setKept(cached.value) }).catch(() => {})
    return () => { cancelled = true }
  }, [roster])
  const value = roster.kind === 'ready' ? roster.value : roster.kind === 'unauthorized' ? undefined : kept
  const organizationId = value?.organizationId
  const deviceId = value?.deviceId
  useEffect(() => { if (organizationId && deviceId) void openClub(organizationId, deviceId) }, [organizationId, deviceId])
  if (value) return { kind: 'ready', value }
  return roster as Exclude<typeof roster, { kind: 'ready' }>
}
