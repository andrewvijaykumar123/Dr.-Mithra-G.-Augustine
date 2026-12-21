import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  use: { baseURL: 'http://localhost:4173/Dr.-Mithra-G.-Augustine/', channel: 'chrome' },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173/Dr.-Mithra-G.-Augustine/',
    reuseExistingServer: true,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', use: { viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: 'mobile-320', use: { viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true } },
  ],
})
