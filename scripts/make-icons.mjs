// Renders PWA icons (any + maskable + apple-touch) from an inline SVG monogram into public/icons.
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const svg = (size, pad) => `<!doctype html><body style="margin:0;background:#101b2b">
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 120 120">
<rect width="120" height="120" fill="#101b2b"/>
<g transform="translate(60 60) scale(${pad}) translate(-60 -60)">
<circle cx="60" cy="60" r="50" fill="none" stroke="#c6a66b" stroke-width="1.6"/>
<circle cx="60" cy="60" r="44" fill="none" stroke="#c6a66b" stroke-opacity=".4" stroke-width=".8"/>
<text x="60" y="71" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="30" letter-spacing="2" fill="#c6a66b">MGA</text>
</g></svg></body>`

mkdirSync('public/icons', { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
const jobs = [
  ['icon-192.png', 192, 1],
  ['icon-512.png', 512, 1],
  ['maskable-512.png', 512, 0.72],
  ['apple-touch-icon.png', 180, 0.9],
]
for (const [name, size, pad] of jobs) {
  const page = await browser.newPage({ viewport: { width: size, height: size } })
  await page.setContent(svg(size, pad))
  await page.screenshot({ path: `public/icons/${name}` })
  await page.close()
}
await browser.close()
