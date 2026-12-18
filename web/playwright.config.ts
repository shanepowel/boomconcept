import path from 'node:path'
import { defineConfig } from '@playwright/test'

/**
 * Layout, visual and accessibility regression checks.
 *
 *   npm run test:e2e              build and start the site, then run every check
 *   npm run test:visual:baseline  record screenshots of the current site (run on main)
 *   npm run test:visual           compare the current site with that baseline
 *
 * Set BASE_URL to test an already running site (for example a Vercel preview).
 * Screenshots are not committed: CI records a baseline from main and compares the pull request with it.
 */
const snapshotDir = path.resolve(process.env.SNAPSHOT_DIR ?? '.visual-baseline')
const port = Number(process.env.PORT ?? 3100)
const baseURL = process.env.BASE_URL ?? `http://localhost:${port}`

const viewports = {
  'phone-small': { width: 320, height: 640 },
  phone: { width: 375, height: 812 },
  'phone-landscape': { width: 812, height: 375 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1280, height: 900 },
  wide: { width: 1920, height: 1080 },
} as const

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  snapshotPathTemplate: `${snapshotDir}/{projectName}/{arg}{ext}`,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled', caret: 'hide', scale: 'css' },
  },
  use: {
    baseURL,
    trace: 'off',
    // Stills the fireworks, ticker and transitions so screenshots are stable.
    reducedMotion: 'reduce',
    locale: 'en-GB',
    timezoneId: 'Europe/London',
  },
  projects: Object.entries(viewports).map(([name, viewport]) => ({
    name,
    use: { viewport, hasTouch: name.startsWith('phone'), isMobile: false },
  })),
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npm run build && npx next start -p ${port}`,
        url: `${baseURL}/sitemap.xml`,
        reuseExistingServer: !process.env.CI,
        timeout: 300_000,
        env: { ENQUIRY_DEMO_MODE: 'true' },
      },
})
