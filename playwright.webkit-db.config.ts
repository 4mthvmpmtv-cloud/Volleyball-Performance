import { defineConfig } from '@playwright/test'
import shared from './playwright.config'

// The DB job supplies a loopback-only HTTPS server for Secure cookies in WebKit.
export default defineConfig({
  ...shared,
  projects: [{
    name: 'webkit-touch',
    testMatch: /(team-management|settings|live-area|rc4|rc5|rc5-live|rings|app-icon)\.spec\.ts/,
    use: { browserName: 'webkit', hasTouch: true, isMobile: true, ignoreHTTPSErrors: true, baseURL: 'https://127.0.0.1:4173' },
  }],
  webServer: {
    command: 'tsc -p tsconfig.api-test.json && node .api-test/tests/support/sessionPreview.js',
    url: 'https://127.0.0.1:4173',
    ignoreHTTPSErrors: true,
    reuseExistingServer: false,
  },
})
