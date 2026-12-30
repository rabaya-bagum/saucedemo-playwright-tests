import { defineConfig, devices } from '@playwright/test';
import { env } from './src/utils/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.isCI,
  // The site occasionally ignores very early input (OBS-11). A test that passes only on
  // its retry is reported as "flaky", so the problem stays visible.
  retries: 1,
  // Kept low on purpose: this is a public site we do not own (risk R-09).
  workers: env.isCI ? 2 : 4,
  reporter: [
    ['list'],
    // Must come before Allure: it empties the results of earlier runs.
    ['./src/reporters/summary.reporter.ts', { cleanDir: 'allure-results' }],
    // CI runs each browser in its own job, so it saves mergeable "blob" reports instead.
    env.isCI ? ['blob'] : ['html', { open: 'never' }],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        environmentInfo: { site: env.baseURL, node: process.version, os: process.platform },
      },
    ],
  ],
  use: {
    baseURL: env.baseURL,
    headless: env.headless,
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
