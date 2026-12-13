import axe, { type AxeResults, type RunOptions } from 'axe-core'

/**
 * WCAG 2.2 level AA (which includes level A) plus the earlier 2.0/2.1 tags,
 * since axe files each rule under the WCAG version that introduced it.
 */
export const WCAG_AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']

const defaultOptions: RunOptions = {
  runOnly: { type: 'tag', values: WCAG_AA_TAGS },
  rules: {
    // jsdom does no layout or color computation, so axe cannot judge contrast
    // here. Contrast is checked in the browser by the Playwright suite (e2e/).
    'color-contrast': { enabled: false },
  },
}

function formatViolations(violations: AxeResults['violations']) {
  return violations
    .map((violation) => {
      const nodes = violation.nodes
        .map((node) => `    - ${node.target.join(' ')}\n      ${node.failureSummary?.replace(/\n/g, '\n      ')}`)
        .join('\n')
      return `[${violation.impact}] ${violation.id}: ${violation.help}\n  ${violation.helpUrl}\n${nodes}`
    })
    .join('\n\n')
}

/**
 * Runs axe against a rendered element and fails the test with a readable list
 * of WCAG A/AA violations.
 */
export async function expectNoA11yViolations(element: Element = document.body, options: RunOptions = {}) {
  const results = await axe.run(element, { ...defaultOptions, ...options })
  if (results.violations.length > 0) {
    throw new Error(`Found ${results.violations.length} accessibility violation(s):\n\n${formatViolations(results.violations)}`)
  }
}
