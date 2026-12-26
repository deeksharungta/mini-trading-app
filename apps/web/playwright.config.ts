import { defineConfig, devices } from '@playwright/test';

// Not the usual ports, so the tests can run beside `npm run dev`.
const SERVER_URL = 'http://localhost:4100';
const WEB_URL = 'http://localhost:3200';

export default defineConfig({
  testDir: 'e2e',
  testMatch: '*.e2e.ts',
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: WEB_URL, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'phone', use: devices['Pixel 7'] },
  ],
  webServer: [
    {
      command: 'npm start -w @mini-trading/server',
      cwd: '../..',
      url: `${SERVER_URL}/health`,
      // An empty key keeps the prices simulated, even when there is one in `.env`.
      env: { PORT: '4100', ALPACA_API_KEY: '', POSTHOG_KEY: '' },
    },
    {
      command: 'npm run build && npm start -- -p 3200',
      url: WEB_URL,
      // Not a real key, so analytics can be tested.
      env: { NEXT_PUBLIC_SERVER_URL: SERVER_URL, NEXT_PUBLIC_POSTHOG_KEY: 'test' },
      timeout: 180_000,
    },
  ],
});
