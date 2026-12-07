import { VolleyballDatabase } from '../../core/database/localDatabase'
import type { RosterEnvelope } from './model'

export type RosterDraft = RosterEnvelope & { mutationId?: string }
export type RosterVaultRecord = {
  id: 'current'
  stamp: string
  key: CryptoKey
  iv: Uint8Array<ArrayBuffer>
  ciphertext: ArrayBuffer
}

const database = new VolleyballDatabase()
const current = 'current'
const binding = new TextEncoder().encode('volleyball-performance/roster-v1')

export async function readRosterVault() {
  const record = await database.rosterVault.get(current)
  if (!record) return undefined
  const clear = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: record.iv, additionalData: binding }, record.key, record.ciphertext)
  return { record, value: JSON.parse(new TextDecoder().decode(clear)) as RosterDraft }
}

export async function writeRosterVault(value: RosterDraft, previous?: RosterVaultRecord, replaceKey = false) {
  const key = (!replaceKey && previous?.key) || await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: binding }, key, new TextEncoder().encode(JSON.stringify(value)))
  const record: RosterVaultRecord = { id: current, stamp: crypto.randomUUID(), key, iv, ciphertext }
  await database.transaction('rw', database.rosterVault, async () => {
    if ((await database.rosterVault.get(current))?.stamp !== previous?.stamp) {
      throw new Error('Der lokale Bestand wurde in einem anderen Fenster geändert.')
    }
    await database.rosterVault.put(record)
  })
  return { record, value }
}

export async function clearRosterVault(expected?: RosterVaultRecord) {
  await database.transaction('rw', database.rosterVault, async () => {
    if (!expected || (await database.rosterVault.get(current))?.stamp === expected.stamp) {
      await database.rosterVault.delete(current)
    }
  })
}
