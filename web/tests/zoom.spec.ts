import { expect, test } from '@playwright/test'
import { openPage, routes } from './routes'

/**
 * WCAG 1.4.4 Resize text: at 200% text size nothing should be cut off or force sideways scrolling.
 * Emulated by doubling the root font size on a desktop window (the 320px project covers 400% zoom reflow).
 */
for (const route of routes) {
  test(`${route} works with text at 200%`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'Runs once')
    await openPage(page, route)
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
    const scroll = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(scroll).toBeLessThanOrEqual(0)
  })
}
