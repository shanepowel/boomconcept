import { expect, test } from '@playwright/test'
import { routes, templatePrefixes } from './routes'

test('every page in the sitemap is covered by the checks', async ({ request }, info) => {
  test.skip(info.project.name !== 'desktop', 'Runs once')
  const xml = await (await request.get('/sitemap.xml')).text()
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname || '/')
  const missing = paths.filter((path) => !routes.includes(path) && !templatePrefixes.some((prefix) => path.startsWith(prefix)))
  expect(missing, 'Add these pages to tests/routes.ts').toEqual([])
})
