import { Field, SubmitForm } from './forms'
import { authorizeRoster } from './useRoster'

const formString = (data: FormData, key: string) => String(data.get(key) ?? '').trim()

export function DeviceForm({ label = 'Gerät freigeben', done }: { label?: string; done?: () => void }) {
  return <SubmitForm label={label} submit={async data => {
    await authorizeRoster(formString(data, 'organization'), formString(data, 'key'))
    done?.()
  }}>
    <Field label="Vereins-ID"><input name="organization" required autoCapitalize="none" autoComplete="off" maxLength={36} /></Field>
    <Field label="Verwaltungsschlüssel"><input name="key" type="password" required autoComplete="off" maxLength={43} /></Field>
  </SubmitForm>
}
