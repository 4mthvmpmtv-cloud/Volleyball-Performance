import assert from 'node:assert/strict'
import session from '../../api/session.js'
import roster from '../../api/roster.js'
import records from '../../api/records.js'

const origin = 'https://preview.invalid'
process.env.APP_ORIGIN = origin
process.env.SUPABASE_URL = 'https://database.invalid'
process.env.SUPABASE_SECRET_KEY = 'sb_secret_test_fixture'

for (const [path, handler] of Object.entries({ session, roster, records })) {
  const response = await handler.fetch(new Request(origin + '/api/' + path))
  assert.equal(response.status, 401, 'Unsigned request to /api/' + path)
}
