import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  workers: 2,
  use: { baseURL: 'http://localhost:4173/Dr.-Mithra-G.-Augustine/', channel: 'chrome' },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173/Dr.-Mithra-G.-Augustine/',
    reuseExistingServer: true,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', use: { viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: 'tv', use: { viewport: { width: 1920, height: 1080 } } },
    { name: 'phone-landscape', use: { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true } },
    { name: 'mobile-320', use: { viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true } },
  ],
})
