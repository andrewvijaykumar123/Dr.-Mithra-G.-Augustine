// Renders scripts/og-card.html to public/og-image.png (typographic title card, not a photograph).
import { chromium } from '@playwright/test'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.goto(pathToFileURL(resolve('scripts/og-card.html')).href)
await page.screenshot({ path: 'public/og-image.png' })
await browser.close()
