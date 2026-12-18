import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { openPage, routes } from './routes'

const axeProjects = ['phone', 'desktop']

for (const route of routes) {
  test(`${route} has no automatically detectable accessibility issues`, async ({ page }, info) => {
    test.skip(!axeProjects.includes(info.project.name), 'Axe runs on phone and desktop')
    await openPage(page, route)
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze()
    const summary = results.violations.map((v) => ({
      rule: v.id,
      impact: v.impact,
      help: v.help,
      targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')),
    }))
    expect(summary).toEqual([])
  })
}
