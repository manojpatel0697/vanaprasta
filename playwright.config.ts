import { defineConfig, devices } from '@playwright/test';

const PORT = 4100;

// Runs against the packaged build: `npm run package -- --test` first.
export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: Boolean(process.env.CI),
  workers: 2, // more browsers at once starve a laptop and cause false timeouts
  use: { baseURL: `http://127.0.0.1:${PORT}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: process.env.CI ? undefined : 'chrome' } },
    { name: 'phone', use: { ...devices['Pixel 7'], channel: process.env.CI ? undefined : 'chrome' }, testMatch: /lead-form/ },
    // ALL_BROWSERS=1 npm run e2e, after: npx playwright install firefox webkit
    ...(process.env.ALL_BROWSERS ? [
      { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
      { name: 'safari', use: { ...devices['Desktop Safari'] } },
      { name: 'iphone', use: { ...devices['iPhone 15'] }, testMatch: /lead-form/ },
    ] : []),
  ],
  webServer: {
    command: 'node scripts/serve-package.mjs',
    env: { E2E_PORT: String(PORT) },
    url: `http://127.0.0.1:${PORT}/robots.txt`,
    reuseExistingServer: false,
  },
});
