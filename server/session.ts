import { createHash, randomBytes } from 'node:crypto'

export type OpenSession = { device_id: string; expires_at: string }
export type ClubSession = OpenSession & { organization_id: string }
export type ClubDeviceList = ClubSession & { devices: string[] }

export interface SessionStore {
  authorize(organizationId: string, keyHash: string, proofHash: string, tokenHash: string, previousTokenHash: string | null): Promise<OpenSession | null>
  renew(proofHash: string, tokenHash: string): Promise<ClubSession | null>
  read(tokenHash: string): Promise<ClubSession | null>
  listDevices(tokenHash: string): Promise<ClubDeviceList | null>
  revoke(tokenHash: string, deviceId: string | null): Promise<boolean>
}

const sessionCookie = '__Host-vp_session'
const deviceCookie = '__Host-vp_device'
const deviceCookieMaxAge = 400 * 24 * 60 * 60
const cookieAttributes = 'Path=/; Secure; HttpOnly; SameSite=Strict'
const tokenPattern = /^[A-Za-z0-9_-]{43}$/
const uuidPattern = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

function hash(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

export function sessionResponse(status: number, body: unknown = null, cookies: string[] = []) {
  const headers = new Headers({
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow',
    'Referrer-Policy': 'no-referrer',
  })

  for (const cookie of cookies) headers.append('Set-Cookie', cookie)
  if (status === 405) headers.set('Allow', 'GET, POST, DELETE')

  return body === null ? new Response(null, { status, headers }) : Response.json(body, { status, headers })
}

function readCookie(request: Request, cookieName: string) {
  const cookies = request.headers.get('cookie')?.split(';') ?? []
  const candidates = cookies.map((cookie) => cookie.trim()).filter((cookie) => cookie.startsWith(cookieName + '='))
  if (candidates.length !== 1) return null

  const token = candidates[0].slice(cookieName.length + 1)
  return tokenPattern.test(token) ? token : null
}

function sessionPayload(session: ClubSession) {
  return { deviceId: session.device_id, organizationId: session.organization_id, expiresAt: session.expires_at }
}

function issuedCookies(session: OpenSession, token: string, proof: string) {
  return [
    `${sessionCookie}=${token}; ${cookieAttributes}; Expires=${new Date(session.expires_at).toUTCString()}`,
    `${deviceCookie}=${proof}; ${cookieAttributes}; Max-Age=${deviceCookieMaxAge}`,
  ]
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

export function createSessionHandler(store: SessionStore, appOrigin: string, allowDeviceList = false) {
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

    const listDevices = method === 'GET' && requestUrl.searchParams.get('devices') === '1'
    if (listDevices && !allowDeviceList) return sessionResponse(404)

    try {
      const currentToken = readCookie(request, sessionCookie)
      const currentHash = currentToken === null ? null : hash(currentToken)

      if (method === 'POST') {
        if (requestUrl.searchParams.get('renew') === '1') {
          const proof = readCookie(request, deviceCookie)
          if (!proof) return sessionResponse(401)

          const token = randomBytes(32).toString('base64url')
          const session = await store.renew(hash(proof), hash(token))
          return session
            ? sessionResponse(200, sessionPayload(session), issuedCookies(session, token, proof))
            : sessionResponse(401)
        }

        const grant = await readGrant(request)
        if (!grant) return sessionResponse(400)

        const token = randomBytes(32).toString('base64url')
        const proof = randomBytes(32).toString('base64url')
        const session = await store.authorize(grant.organizationId, hash(grant.accessKey), hash(proof), hash(token), currentHash)
        if (!session) return sessionResponse(401)

        return sessionResponse(201, {
          deviceId: session.device_id,
          expiresAt: session.expires_at,
        }, issuedCookies(session, token, proof))
      }

      if (!currentHash) return sessionResponse(401)

      if (listDevices) {
        const session = await store.listDevices(currentHash)
        return session
          ? sessionResponse(200, { ...sessionPayload(session), devices: session.devices })
          : sessionResponse(401)
      }

      if (method === 'GET') {
        const session = await store.read(currentHash)
        return session ? sessionResponse(200, sessionPayload(session)) : sessionResponse(401)
      }

      const target = requestUrl.searchParams.get('deviceId')
      if (target !== null && !uuidPattern.test(target)) return sessionResponse(400)
      if (!await store.revoke(currentHash, target)) return sessionResponse(403)
      const cookies = target === null
        ? [sessionCookie, deviceCookie].map((name) => `${name}=; ${cookieAttributes}; Max-Age=0`)
        : []
      return sessionResponse(204, null, cookies)
    } catch {
      return sessionResponse(503)
    }
  }
}
