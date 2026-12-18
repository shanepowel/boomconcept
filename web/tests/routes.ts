import { test } from '@playwright/test'
import { caseStudies } from '../src/content/fallback'
import { insights } from '../src/content/insights'

/**
 * The pages every check runs against. Templates with many pages (case studies, articles)
 * are represented by their first entry. `sitemap.spec.ts` fails if a new top-level page
 * appears in the sitemap without being added here.
 */
export const routes = [
  '/',
  '/work',
  `/work/${caseStudies[0].slug}`,
  '/services',
  '/therapy-areas',
  '/insights',
  `/insights/${insights[0].slug}`,
  '/about',
  '/careers',
  '/contact',
  '/press',
  '/sustainability',
  '/terms',
  '/privacy',
  '/cookies',
  '/this-page-does-not-exist',
]

export const templatePrefixes = ['/work/', '/insights/']

export function slugFor(route: string) {
  return route === '/' ? 'home' : route.replace(/^\//, '').replace(/\//g, '--')
}

/** Load a page and wait until it has settled enough to measure or screenshot. */
export async function openPage(page: import('@playwright/test').Page, route: string) {
  // Answer the analytics question up front so the consent banner doesn't cover the page.
  await page.context().addCookies([{ name: 'boom-consent', value: 'rejected', url: test.info().project.use.baseURL! }])
  const response = await page.goto(route, { waitUntil: 'networkidle' })
  // Scroll through once so lazy images load, then wait (up to 5s) for the visible ones to finish.
  // Images inside hidden panels never load, so they are left out and the wait is capped.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 50))
    }
    window.scrollTo(0, 0)
    const pending = [...document.images]
      .filter((img) => !img.complete && img.checkVisibility())
      .map((img) => new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true })
        img.addEventListener('error', resolve, { once: true })
      }))
    await Promise.race([Promise.all(pending), new Promise((resolve) => setTimeout(resolve, 5000))])
    await document.fonts.ready
  })
  return response
}
