import { defineConfig } from '@playwright/test';

const chromiumExecutablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?.trim();
const requestedWorkers = Number(process.env.GEO_REACT_QUALITY_WORKERS ?? '');
const qualityWorkers =
  Number.isInteger(requestedWorkers) && requestedWorkers >= 1 && requestedWorkers <= 4
    ? requestedWorkers
    : 1;

const requestedPort = Number(process.env.GEO_REACT_QUALITY_PORT ?? '');
const previewPort =
  Number.isInteger(requestedPort) && requestedPort >= 1 && requestedPort <= 65535
    ? requestedPort
    : 4173;
const previewURL = 'http://127.0.0.1:' + String(previewPort);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: qualityWorkers,
  retries: process.env.CI ? 1 : 0,
  timeout: 30_000,
  use: {
    baseURL: previewURL,
    trace: 'on-first-retry',
    ...(chromiumExecutablePath
      ? { launchOptions: { executablePath: chromiumExecutablePath } }
      : {}),
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --strictPort --port ' + String(previewPort),
    url: previewURL,
    reuseExistingServer: false,
  },
});
