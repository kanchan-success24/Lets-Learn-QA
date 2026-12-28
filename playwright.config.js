
// @ts-check
/// <reference types="node" />

import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

const environment = process.env.ENV || 'prod';

dotenv.config({
  path: path.resolve(process.cwd(), `.github/workflows/env/.env.${environment}`),
  override: true
});

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  grep: process.env.TAGS
    ? new RegExp(process.env.TAGS.replace('@', ''))
    : undefined,

  reporter: [['html'], ['allure-playwright']],

  use: {
    screenshot: 'only-on-failure',
    headless: true,
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    launchOptions: {
      slowMo: 1000,
    },
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
