import { createRecordHandler, createSupabaseRecordStore } from '../server/records.js'
import { sessionResponse } from '../server/session.js'
import { configureSessionStore } from '../server/supabase.js'

export default {
  async fetch(request: Request) {
    try {
      const configuration = configureSessionStore(process.env)
      if (!configuration) return sessionResponse(503)
      return await createRecordHandler(createSupabaseRecordStore(configuration.client), configuration.appOrigin)(request)
    } catch {
      return sessionResponse(503)
    }
  },
}
