import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
import { n11BuildOrigin } from './config/n11-preview.ts'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const environment = env.VITE_APP_ENV ?? (mode === 'production' && !process.env.VERCEL_ENV ? 'production' : 'test')
  if (environment !== 'production' && environment !== 'test') {
    throw new Error('VITE_APP_ENV must be production or test')
  }
  if (process.env.VERCEL_ENV === 'preview' && environment !== 'test') {
    throw new Error('Vercel Preview requires VITE_APP_ENV=test')
  }
  const n11Origin = n11BuildOrigin(process.env, environment)
  const version = process.env.npm_package_version ?? '0.1.0'
  const previewRevision = n11Origin && process.env.VERCEL_ENV === 'preview'
    ? process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7)
    : undefined
  const isProduction = environment === 'production'
  const appName = isProduction ? 'Volleyball Performance' : 'Volleyball Performance Test'
  const appId = isProduction ? '/volleyball-performance/' : '/volleyball-performance-test/'

  return {
    define: {
      __N11_ENABLED__: JSON.stringify(Boolean(n11Origin)),
      __N11_ORIGIN__: JSON.stringify(n11Origin),
      __APP_ENV__: JSON.stringify(environment),
      'import.meta.env.VITE_APP_ENV': JSON.stringify(environment),
      __APP_VERSION__: JSON.stringify(previewRevision ? `${version}+${previewRevision}` : version),
    },
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'prompt',
        includeAssets: ['favicon.svg'],
        manifest: {
          id: appId,
          name: appName,
          short_name: isProduction ? 'Volleyball' : 'VP Test',
          description: 'Offline-first Volleyball-Statistik und Performance.',
          lang: 'de',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          background_color: '#0b0d10',
          theme_color: '#0b0d10',
          icons: [
            { src: '/icons/app-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any' },
            { src: '/icons/app-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any' },
          ],
        },
        workbox: {
          clientsClaim: true,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api(?:\/|\?|$)/],
          globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
          runtimeCaching: [],
        },
      }),
    ],
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/tests/setup.ts'],
      clearMocks: true,
      exclude: ['e2e/**', 'node_modules/**', 'dist/**'],
    },
  }
})
