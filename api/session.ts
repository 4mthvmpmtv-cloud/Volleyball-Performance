import { allowN11DeviceList } from '../config/n11-preview.js'
import { createSessionHandler, sessionResponse } from '../server/session.js'
import { configureSessionStore } from '../server/supabase.js'

export default {
  async fetch(request: Request) {
    try {
      const configuration = configureSessionStore(process.env)
      if (!configuration) return sessionResponse(503)
      return await createSessionHandler(
        configuration.store, configuration.appOrigin, allowN11DeviceList(process.env),
      )(request)
    } catch {
      return sessionResponse(503)
    }
  },
}
