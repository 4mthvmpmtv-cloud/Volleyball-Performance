// Remove with the temporary Phase 01 acceptance panel.
export const n11PreviewOrigin = 'https://volleyball-performance-test-git-f-32f859-volleyball-performance.vercel.app'
const n11DatabaseOrigin = 'https://cpwnbzumbysoaxvcbcoo.supabase.co'
const n11Branch = 'feature/phase-01-foundation'

export function n11BuildOrigin(environment: NodeJS.ProcessEnv, appEnvironment: string) {
  if (appEnvironment !== 'test') return ''
  if (environment.VERCEL_ENV === 'preview' && environment.VERCEL_GIT_COMMIT_REF === n11Branch &&
      environment.VERCEL_BRANCH_URL === new URL(n11PreviewOrigin).host) {
    return n11PreviewOrigin
  }
  // The disposable Playwright fixture exercises the panel without a hosted login.
  return !environment.VERCEL_ENV && environment.TEST_POSTGREST_URL === 'http://127.0.0.1:3100'
    ? 'http://127.0.0.1:4173'
    : ''
}

export function allowN11DeviceList(environment: NodeJS.ProcessEnv) {
  return environment.VERCEL_ENV === 'preview' && environment.APP_ORIGIN === n11PreviewOrigin &&
    environment.SUPABASE_URL === n11DatabaseOrigin
}
