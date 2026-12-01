import { createHash, randomBytes } from 'node:crypto'

export type OpenSession = { device_id: string; expires_at: string }
export type ClubSession = OpenSession & { organization_id: string }

export interface SessionStore {
  open(organizationId: string, keyHash: string, tokenHash: string, previousTokenHash: string | null): Promise<OpenSession | null>
  read(tokenHash: string): Promise<ClubSession | null>
  revoke(tokenHash: string, deviceId: string | null): Promise<boolean>
}

const cookieName = '__Host-vp_session'
const cookieAttributes = 'Path=/; Secure; HttpOnly; SameSite=Strict'
const tokenPattern = /^[A-Za-z0-9_-]{43}$/
const uuidPattern = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

function hash(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

export function sessionResponse(status: number, body: unknown = null, cookie?: string) {
  const headers = new Headers({
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow',
    'Referrer-Policy': 'no-referrer',
  })

  if (cookie) headers.set('Set-Cookie', cookie)
  if (status === 405) headers.set('Allow', 'GET, POST, DELETE')

  return body === null ? new Response(null, { status, headers }) : Response.json(body, { status, headers })
}

function readTokenHash(request: Request) {
  const cookies = request.headers.get('cookie')?.split(';') ?? []
  const candidates = cookies.map((cookie) => cookie.trim()).filter((cookie) => cookie.startsWith(cookieName + '='))
  if (candidates.length !== 1) return null

  const token = candidates[0].slice(cookieName.length + 1)
  return tokenPattern.test(token) ? hash(token) : null
}

async function readGrant(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return null
  }

  const reader = request.body?.getReader()
  if (!reader) return null

  let size = 0
  let body = ''
  const decoder = new TextDecoder()
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 1024) {
        await reader.cancel()
        return null
      }
      body += decoder.decode(value, { stream: true })
    }
    const grant: unknown = JSON.parse(body + decoder.decode())
    if (typeof grant !== 'object' || grant === null ||
        !('organizationId' in grant) || typeof grant.organizationId !== 'string' ||
        !('accessKey' in grant) || typeof grant.accessKey !== 'string' ||
        !uuidPattern.test(grant.organizationId) || !tokenPattern.test(grant.accessKey)) {
      return null
    }

    return { organizationId: grant.organizationId, accessKey: grant.accessKey }
  } catch {
    return null
  }
}

export function createSessionHandler(store: SessionStore, appOrigin: string) {
  return async (request: Request): Promise<Response> => {
    const { method } = request
    const requestUrl = new URL(request.url)
    if (method !== 'GET' && method !== 'POST' && method !== 'DELETE') {
      return sessionResponse(405)
    }

    // Only the configured application origin may create or revoke sessions.
    if (requestUrl.origin !== appOrigin || request.headers.get('sec-fetch-site') === 'cross-site' ||
        (method !== 'GET' && request.headers.get('origin') !== appOrigin)) {
      return sessionResponse(403)
    }

    try {
      if (method === 'POST') {
        const grant = await readGrant(request)
        if (!grant) return sessionResponse(400)

        const token = randomBytes(32).toString('base64url')
        const session = await store.open(grant.organizationId, hash(grant.accessKey), hash(token), readTokenHash(request))
        if (!session) return sessionResponse(401)

        return sessionResponse(201, {
          deviceId: session.device_id,
          expiresAt: session.expires_at,
        }, `${cookieName}=${token}; ${cookieAttributes}; Expires=${new Date(session.expires_at).toUTCString()}`)
      }

      const tokenHash = readTokenHash(request)
      if (!tokenHash) return sessionResponse(401)

      if (method === 'GET') {
        const session = await store.read(tokenHash)
        if (!session) return sessionResponse(401)
        return sessionResponse(200, {
          deviceId: session.device_id,
          organizationId: session.organization_id,
          expiresAt: session.expires_at,
        })
      }

      const target = requestUrl.searchParams.get('deviceId')
      if (target !== null && !uuidPattern.test(target)) return sessionResponse(400)
      if (!await store.revoke(tokenHash, target)) return sessionResponse(403)
      return sessionResponse(204, null, target === null ? `${cookieName}=; ${cookieAttributes}; Max-Age=0` : undefined)
    } catch {
      return sessionResponse(503)
    }
  }
}
