import { readFile } from 'node:fs/promises'
import { buffer } from 'node:stream/consumers'
import { preview } from 'vite'
import { createSessionHandler } from '../../server/session.js'
import { createRosterHandler, createSupabaseRosterStore } from '../../server/roster.js'
import { createRecordHandler, createSupabaseRecordStore } from '../../server/records.js'
import { createSupabaseSessionStore } from '../../server/supabase.js'
import { localPostgrestClient } from './localPostgrest.js'

// Test-only adapter for the same Web Request handler used by Vercel.
const { TEST_PREVIEW_CERT, TEST_PREVIEW_KEY } = process.env
if (Boolean(TEST_PREVIEW_CERT) !== Boolean(TEST_PREVIEW_KEY)) throw new Error('Provide both test preview TLS files.')
const https = TEST_PREVIEW_CERT && TEST_PREVIEW_KEY
  ? { cert: await readFile(TEST_PREVIEW_CERT), key: await readFile(TEST_PREVIEW_KEY) }
  : undefined
const origin = (https ? 'https' : 'http') + '://127.0.0.1:4173'
const handle = createSessionHandler(createSupabaseSessionStore(localPostgrestClient()), origin)
const handleRoster = createRosterHandler(createSupabaseRosterStore(localPostgrestClient()), origin)

const handleRecords = createRecordHandler(createSupabaseRecordStore(localPostgrestClient()), origin)

await preview({
  preview: { host: '127.0.0.1', port: 4173, strictPort: true, https },
  plugins: [{
    name: 'local-session-integration',
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = new URL(request.url ?? '/', origin).pathname
        if (path !== '/api/session' && path !== '/api/roster' && path !== '/api/records') return next()
        void (async () => {
          const method = request.method ?? 'GET'
          const body = method === 'POST' || method === 'PUT' ? await buffer(request) : undefined
          const headers = new Headers()
          for (const [name, value] of Object.entries(request.headers)) {
            if (value !== undefined && !name.startsWith(':')) headers.set(name, Array.isArray(value) ? value.join(', ') : value)
          }
          const route = path === '/api/roster' ? handleRoster : path === '/api/records' ? handleRecords : handle
          const result = await route(new Request(new URL(request.url ?? '/', origin), { method, headers, body }))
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
