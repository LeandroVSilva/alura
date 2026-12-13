import { defineConfig, devices } from '@playwright/test'

const PORT = 4321

/**
 * Accessibility suite (WCAG 2.2 AA) run in a real browser, for checks jsdom
 * cannot do: color contrast, reflow, target size, visible focus, keyboard.
 * Run with `pnpm web test:a11y`.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  outputDir: 'test-results',
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'pt-BR',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    // --bypass-lock: runs alongside a `pnpm dev` server already open on 5173
    command: `pnpm exec vite --port ${PORT} --strictPort --bypass-lock`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
