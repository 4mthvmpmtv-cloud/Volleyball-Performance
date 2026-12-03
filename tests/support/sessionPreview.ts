import { buffer } from 'node:stream/consumers'
import { preview } from 'vite'
import { createSessionHandler } from '../../server/session.ts'
import { createSupabaseSessionStore } from '../../server/supabase.ts'
import { localPostgrestClient } from './localPostgrest.ts'

// Test-only adapter for the same Web Request handler used by Vercel.
const origin = 'http://127.0.0.1:4173'
const handle = createSessionHandler(createSupabaseSessionStore(localPostgrestClient()), origin, true)

await preview({
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
  plugins: [{
    name: 'local-session-integration',
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        if (new URL(request.url ?? '/', origin).pathname !== '/api/session') return next()
        void (async () => {
          const method = request.method ?? 'GET'
          const body = method === 'POST' ? await buffer(request) : undefined
          const headers = new Headers()
          for (const [name, value] of Object.entries(request.headers)) {
            if (value !== undefined) headers.set(name, Array.isArray(value) ? value.join(', ') : value)
          }
          const result = await handle(new Request(new URL(request.url ?? '/', origin), { method, headers, body }))
          for (const [name, value] of result.headers) {
            if (name !== 'set-cookie') response.setHeader(name, value)
          }
          const cookies = result.headers.getSetCookie()
          if (cookies.length) response.setHeader('Set-Cookie', cookies)
          response.writeHead(result.status)
          response.end(Buffer.from(await result.arrayBuffer()))
        })().catch(next)
      })
    },
  }],
})
