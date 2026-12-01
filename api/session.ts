import { createSessionHandler, sessionResponse } from '../server/session.ts'
import { configureSessionStore } from '../server/supabase.ts'

export default {
  async fetch(request: Request) {
    try {
      const configuration = configureSessionStore(process.env)
      if (!configuration) return sessionResponse(503)
      return await createSessionHandler(configuration.store, configuration.appOrigin)(request)
    } catch {
      return sessionResponse(503)
    }
  },
}
