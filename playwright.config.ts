import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: process.env.TEST_POSTGREST_URL
      ? 'tsc -p tsconfig.api-test.json && node .api-test/tests/support/sessionPreview.js'
      : 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock',
    port: 4173,
    reuseExistingServer: !process.env.CI && !process.env.TEST_POSTGREST_URL,
  },
})
