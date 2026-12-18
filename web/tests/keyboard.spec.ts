import { expect, test } from '@playwright/test'
import { openPage } from './routes'

test.describe('keyboard and assistive technology', () => {
  test('skip link is the first stop and jumps to the main content', async ({ page }) => {
    await openPage(page, '/services')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await expect(skip).toBeInViewport()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#main$/)
  })

  test('quick finder opens from the keyboard, is named, and returns focus when closed', async ({ page }, info) => {
    test.skip(!['desktop', 'wide'].includes(info.project.name), 'The header search button shows from lg')
    await openPage(page, '/')
    const trigger = page.locator('.site-header__finder')
    await trigger.focus()
    await page.keyboard.press('Enter')
    const dialog = page.getByRole('dialog', { name: 'Quick Finder' })
    await expect(dialog).toBeVisible()
    await expect(page.getByRole('combobox')).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()

    await page.keyboard.press('Control+K')
    await expect(dialog).toBeVisible()
    await expect(page.getByRole('dialog'), 'The shortcut should open exactly one finder').toHaveCount(1)
    await page.keyboard.press('Escape')
  })

  test('mobile menu traps focus, closes with Escape and returns focus', async ({ page }, info) => {
    test.skip(!info.project.name.startsWith('phone') && info.project.name !== 'tablet', 'Menu button shows below lg')
    await openPage(page, '/')
    const button = page.getByRole('button', { name: 'Open navigation' })
    await button.focus()
    await page.keyboard.press('Enter')
    const menu = page.getByRole('dialog', { name: 'Navigation' })
    await expect(menu).toBeVisible()
    for (let i = 0; i < 25; i++) await page.keyboard.press('Tab')
    expect(await menu.evaluate((el) => el.contains(document.activeElement))).toBe(true)
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(button).toBeFocused()
  })

  test('the moving facts ticker can be paused', async ({ page }, info) => {
    test.skip(info.project.name !== 'phone', 'Runs once')
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await openPage(page, '/')
    const ticker = page.getByRole('navigation', { name: 'BOOM! at a glance' })
    const toggle = ticker.getByRole('button', { name: 'Pause the scrolling facts' })
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    const state = await ticker.locator('.ticker__track').evaluate((el) => getComputedStyle(el).animationPlayState)
    expect(state).toBe('paused')
  })

  test('nothing keeps moving when the visitor asks for reduced motion', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'Runs once')
    for (const route of ['/', '/services', '/therapy-areas', '/about']) {
      await openPage(page, route)
      const running = await page.evaluate(() =>
        document
          .getAnimations()
          .filter((a) => a.playState === 'running' && (a.effect?.getComputedTiming().iterations ?? 1) === Infinity)
          .map((a) => (a.effect as KeyframeEffect | null)?.target?.className ?? 'unknown'),
      )
      expect(running, `Infinite animations on ${route}`).toEqual([])
    }
  })
})
