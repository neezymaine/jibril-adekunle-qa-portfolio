// @ts-check
import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL;

if (!baseURL) {
  throw new Error('Set PLAYWRIGHT_BASE_URL before running the Playwright tests.');
}

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  /* Max time one whole test can run. Must be larger than actionTimeout. */
  timeout: 600000,

  /* Default wait for expect(...) assertions */
  expect: {
    timeout: 30000,
  },

  /* Keep tests sequential because they share a test account and environment. */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry failed tests twice before marking them failed. */
  retries: 2,
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Set locally; do not commit environment-specific application URLs. */
    baseURL,

    /* Run with the browser window visible */
    headless: false,

    /* Default wait for click, fill, waitFor, etc. */
    actionTimeout: 180000,

    /* Default wait for page.goto, waitForURL, etc. */
    navigationTimeout: 180000,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Run on Google Chrome only */
  projects: [
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',   // uses your installed Google Chrome
      },
    },
  ],
});
