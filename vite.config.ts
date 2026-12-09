import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { loadEnv } from 'vite'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const environment = env.VITE_APP_ENV ?? (mode === 'production' && !process.env.VERCEL_ENV ? 'production' : 'test')
  if (environment !== 'production' && environment !== 'test') {
    throw new Error('VITE_APP_ENV must be production or test')
  }
  if (process.env.VERCEL_ENV === 'preview' && environment !== 'test') {
    throw new Error('Vercel Preview requires VITE_APP_ENV=test')
  }
  const isProduction = environment === 'production'
  const appName = isProduction ? 'Volleyball Performance' : 'Volleyball Performance Test'
  const appId = isProduction ? '/volleyball-performance/' : '/volleyball-performance-test/'

  return {
    define: {
      __APP_ENV__: JSON.stringify(environment),
      'import.meta.env.VITE_APP_ENV': JSON.stringify(environment),
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version ?? '0.1.0'),
    },
    plugins: [
      react(),
      {
        // iOS lädt das Apple-Symbol ohne Anmeldung der Seite nach. Hinter einem Zugangsschutz (Vercel-Testumgebung)
        // bekäme es die Anmeldeseite und zeigt ein Ersatzsymbol; eingebettet bleibt es unabhängig davon.
        name: 'inline-apple-touch-icon',
        transformIndexHtml: html => html.replace('/icons/v2/apple-touch-icon.png',
          'data:image/png;base64,' + readFileSync('public/icons/v2/apple-touch-icon.png').toString('base64')),
      },
      tailwindcss(),
      VitePWA({
        registerType: 'prompt',
        includeAssets: ['icons/v2/favicon-32.png', 'icons/v2/apple-touch-icon.png'],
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
            { src: '/icons/v2/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: '/icons/v2/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          ],
        },
        workbox: {
          clientsClaim: true,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api(?:\/|\?|$)/],
          globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2}'],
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
