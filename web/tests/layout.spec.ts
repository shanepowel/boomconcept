import { expect, test } from '@playwright/test'
import { openPage, routes, slugFor } from './routes'

/** Projects that keep a screenshot baseline. The others only get the overflow checks. */
const visualProjects = ['phone', 'tablet', 'desktop']

for (const route of routes) {
  test.describe(route, () => {
    test('nothing spills off the side of the screen', async ({ page }) => {
      await openPage(page, route)
      const overflow = await page.evaluate(() => {
        const width = document.documentElement.clientWidth
        const offenders: string[] = []
        for (const el of document.querySelectorAll<HTMLElement>('main *, header *, footer *')) {
          const box = el.getBoundingClientRect()
          if (!box.width || box.right <= width + 1) continue
          // Ignore anything clipped by an ancestor (carousels, decorative glows, tickers).
          let clipped = false
          for (let parent = el.parentElement; parent; parent = parent.parentElement) {
            const style = getComputedStyle(parent)
            if (style.overflowX !== 'visible' && parent.getBoundingClientRect().right <= width + 1) {
              clipped = true
              break
            }
          }
          if (clipped || getComputedStyle(el).visibility === 'hidden') continue
          const name = `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}.${String(el.className).split(' ').slice(0, 3).join('.')}`
          offenders.push(`${name} (right edge ${Math.round(box.right)}px)`)
        }
        return { scroll: document.documentElement.scrollWidth - width, offenders: offenders.slice(0, 10) }
      })
      expect(overflow.offenders, 'Elements past the right edge of the viewport').toEqual([])
      expect(overflow.scroll, 'Page scrolls sideways').toBeLessThanOrEqual(0)
    })

    test('text stays readable with increased spacing (WCAG 1.4.12)', async ({ page }) => {
      await openPage(page, route)
      await page.addStyleTag({
        content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }',
      })
      // Let the browser lay the page out again with the new spacing before measuring.
      const scroll = await page.evaluate(() => new Promise<number>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(document.documentElement.scrollWidth - document.documentElement.clientWidth)))))
      expect(scroll, 'Page scrolls sideways once text spacing is increased').toBeLessThanOrEqual(0)
    })

    test('@visual matches the baseline screenshot', async ({ page }, info) => {
      test.skip(!visualProjects.includes(info.project.name), 'No baseline for this viewport')
      await openPage(page, route)
      await expect(page).toHaveScreenshot(`${slugFor(route)}.png`, {
        fullPage: true,
        // Canvas art and live clocks change from run to run.
        mask: [page.locator('canvas'), page.locator('[data-visual-volatile]')],
      })
    })
  })
}
