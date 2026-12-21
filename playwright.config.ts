import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: 'html',
  use: {
    baseURL: 'https://www.saucedemo.com',
    browserName: 'chromium',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
