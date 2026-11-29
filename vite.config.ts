import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ mode }) => {
  const environment = process.env.VITE_APP_ENV ?? (mode === 'production' ? 'production' : 'test')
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
          navigateFallback: '/index.html',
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
