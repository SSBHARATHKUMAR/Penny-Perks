import { defineConfig } from '@playwright/test';

const externalBase = process.env.PW_BASE_URL;

export default defineConfig({
  testDir: './tests',
  timeout: 120_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: externalBase || 'http://localhost:3000',
    trace: 'off',
    video: 'off',
  },
  webServer: externalBase
    ? undefined
    : {
        command: 'npm run dev',
        url: 'http://localhost:3000',
        reuseExistingServer: true,
        timeout: 180_000,
      },
});
