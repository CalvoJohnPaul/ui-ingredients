import {defineConfig} from '@playwright/test';

const baseURL = 'http://127.0.0.1:5174';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  use: {
    baseURL,
  },
  webServer: {
    command:
      'vite build --config tests/vite.config.ts && vite preview --config tests/vite.config.ts --host 127.0.0.1 --port 5174 --strictPort',
    url: baseURL,
  },
});
