// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 1,
  workers: 1,
  reporter: 'html',
 
  expect: {
    timeout: 10000,
  },
  use: {
    baseURL: 'https://demowebshop.tricentis.com',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    headless: false,
    launchOptions: {
      slowMo: 500,
    },
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
