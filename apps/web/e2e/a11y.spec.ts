import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

/** WCAG 2.2 level AA (includes level A and the 2.0/2.1 criteria). */
const WCAG_AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']

const pages = [
  { path: '/login', heading: 'Login' },
  { path: '/cadastro', heading: 'Cadastro' },
]

async function open(page: Page, path: string, heading: string) {
  await page.goto(path)
  await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
  // Wait for web fonts and images: both change layout, contrast and target sizes.
  await page.evaluate(() => document.fonts.ready)
  await page.waitForLoadState('networkidle')
}

function formatViolations(violations: Awaited<ReturnType<AxeBuilder['analyze']>>['violations']) {
  return violations
    .map(
      (v) =>
        `[${v.impact}] ${v.id} (${v.tags.filter((t) => t.startsWith('wcag')).join(', ')}): ${v.help}\n  ${v.helpUrl}\n` +
        v.nodes.map((n) => `    - ${n.target.join(' ')}\n      ${n.failureSummary?.replace(/\n/g, '\n      ')}`).join('\n'),
    )
    .join('\n\n')
}

/** Every element the user can Tab to, in DOM order. */
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

/** Outer HTML (trimmed) of the focusable elements that are rendered, so Tab can reach them. */
function visibleFocusables(page: Page) {
  return page.$$eval(FOCUSABLE, (els) =>
    els
      .filter((el) => (el as HTMLElement).offsetParent !== null || getComputedStyle(el).position === 'fixed')
      .map((el) => el.outerHTML.slice(0, 80)),
  )
}

for (const { path, heading } of pages) {
  test.describe(`${path}`, () => {
    test.beforeEach(async ({ page }) => {
      await open(page, path, heading)
    })

    test('has no axe WCAG 2.2 A/AA violations', async ({ page }) => {
      const results = await new AxeBuilder({ page }).withTags(WCAG_AA_TAGS).analyze()
      // "incomplete" = axe could not decide (e.g. text over an image): flag for manual review
      for (const item of results.incomplete) {
        test.info().annotations.push({ type: 'needs manual review', description: `${item.id}: ${item.help}` })
      }
      expect(results.violations, formatViolations(results.violations)).toEqual([])
    })

    test('placeholder text meets 4.5:1 contrast against its input (1.4.3)', async ({ page }) => {
      const failures = await page.$$eval('input[placeholder]', (inputs) => {
        type RGB = [number, number, number]
        // Let the browser resolve any CSS color (rgb, oklab, color-mix, alpha...)
        // by painting the layers on a 1x1 canvas and reading the composited pixel.
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = 1
        const ctx = canvas.getContext('2d', { willReadFrequently: true })!
        const paint = (...layers: string[]): RGB => {
          ctx.clearRect(0, 0, 1, 1)
          for (const color of layers) {
            ctx.fillStyle = color
            ctx.fillRect(0, 0, 1, 1)
          }
          const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
          return [r, g, b]
        }
        const luminance = ([r, g, b]: RGB) => {
          const lin = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
          return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
        }
        const ratio = (a: RGB, b: RGB) => {
          const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
          return (hi + 0.05) / (lo + 0.05)
        }
        return inputs.flatMap((input) => {
          const backgroundColor = getComputedStyle(input).backgroundColor
          const background = paint(backgroundColor)
          const placeholder = paint(backgroundColor, getComputedStyle(input, '::placeholder').color)
          const value = ratio(placeholder, background)
          return value < 4.5 ? [`${input.getAttribute('name')}: ${value.toFixed(2)}:1`] : []
        })
      })
      expect(failures, 'placeholders below 4.5:1').toEqual([])
    })

    test('has no axe violations after submitting the empty form (3.3.1, 3.3.2)', async ({ page }) => {
      await page.locator('form button[type="submit"]').click()
      const results = await new AxeBuilder({ page }).withTags(WCAG_AA_TAGS).analyze()
      expect(results.violations, formatViolations(results.violations)).toEqual([])
    })

    test('reflows at 320 CSS px without horizontal scrolling (1.4.10)', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 })
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }))
      expect(overflow.scrollWidth, 'page scrolls horizontally at 320px').toBeLessThanOrEqual(overflow.clientWidth)
    })

    test('keeps content readable with increased text spacing (1.4.12)', async ({ page }) => {
      await page.addStyleTag({
        content: `* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
                  p { margin-bottom: 2em !important; }`,
      })
      const clipped = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('body *')]
          .filter((el) => {
            const style = getComputedStyle(el)
            const hides = ['hidden', 'clip'].some((v) => style.overflowX === v || style.overflowY === v)
            const hasText = [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())
            return hides && hasText && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)
          })
          .map((el) => el.outerHTML.slice(0, 120)),
      )
      expect(clipped, 'text clipped by its container').toEqual([])
      const scrollsX = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      )
      expect(scrollsX, 'page scrolls horizontally with increased text spacing').toBe(false)
    })

    test('reaches every interactive element with Tab, in a logical order (2.1.1, 2.4.3)', async ({ page }) => {
      const expected = await visibleFocusables(page)

      const reached: string[] = []
      for (let i = 0; i < expected.length; i++) {
        await page.keyboard.press('Tab')
        reached.push(await page.evaluate(() => document.activeElement?.outerHTML.slice(0, 80) ?? 'none'))
      }

      expect(reached).toEqual(expected)
    })

    test('shows a visible focus indicator on every element reached by keyboard (2.4.7)', async ({ page }) => {
      const count = (await visibleFocusables(page)).length
      const missing: string[] = []

      for (let i = 0; i < count; i++) {
        await page.keyboard.press('Tab')
        const indicator = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement
          const focused = getComputedStyle(el)
          const snapshot = (s: CSSStyleDeclaration) =>
            [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor].join('|')
          const withFocus = snapshot(focused)
          const hasOutline = focused.outlineStyle !== 'none' && parseFloat(focused.outlineWidth) > 0
          el.blur()
          const withoutFocus = snapshot(getComputedStyle(el))
          el.focus({ focusVisible: true } as FocusOptions)
          return { changed: withFocus !== withoutFocus || hasOutline, html: el.outerHTML.slice(0, 80) }
        })
        if (!indicator.changed) missing.push(indicator.html)
      }

      expect(missing, 'elements with no visible focus indicator').toEqual([])
    })

    test('does not hide the focused element behind other content (2.4.11)', async ({ page }) => {
      const count = (await visibleFocusables(page)).length
      const obscured: string[] = []

      for (let i = 0; i < count; i++) {
        await page.keyboard.press('Tab')
        const result = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement
          const r = el.getBoundingClientRect()
          const points = [
            [r.left + r.width / 2, r.top + r.height / 2],
            [r.left + 2, r.top + 2],
            [r.right - 2, r.bottom - 2],
          ]
          const visible = points.some(([x, y]) => {
            const hit = document.elementFromPoint(x, y)
            return hit !== null && (hit === el || el.contains(hit) || hit.contains(el))
          })
          return { visible, html: el.outerHTML.slice(0, 80) }
        })
        if (!result.visible) obscured.push(result.html)
      }

      expect(obscured, 'focused elements entirely hidden').toEqual([])
    })
  })
}

test('each page has a unique, descriptive title (2.4.2)', async ({ page }) => {
  const titles: string[] = []
  for (const { path, heading } of pages) {
    await open(page, path, heading)
    titles.push(await page.title())
  }
  expect(new Set(titles).size, `titles: ${titles.join(' / ')}`).toBe(titles.length)
})

/**
 * Pages that are linked already but not built yet. Links to them are reported
 * as annotations instead of failures. Remove an entry once its page exists.
 */
const PLANNED_ROUTES = ['/esqueci-a-senha']

test('every internal link leads to an existing page (2.4.4, 3.2.3)', async ({ page }) => {
  const broken: string[] = []
  for (const { path, heading } of pages) {
    await open(page, path, heading)
    const hrefs = await page.$$eval('a[href^="/"]', (links) => links.map((a) => a.getAttribute('href')!))
    for (const href of hrefs) {
      if (PLANNED_ROUTES.includes(href)) {
        test.info().annotations.push({ type: 'planned page', description: `${path} → ${href}` })
        continue
      }
      await page.goto(href)
      // The SPA renders after the load event: wait for the h1 instead of counting at once.
      const hasHeading = await page
        .getByRole('heading', { level: 1 })
        .waitFor({ state: 'visible', timeout: 5_000 })
        .then(() => true, () => false)
      if (!hasHeading) broken.push(`${path} → ${href}`)
      await open(page, path, heading)
    }
  }
  expect(broken, 'links to pages with no content').toEqual([])
})
