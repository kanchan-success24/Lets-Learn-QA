// @ts-check
/// <reference types="node" />
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Environment selection
const environment = process.env.ENV || 'prod';

dotenv.config({
  path: path.resolve(__dirname, `env/.env.${environment}`)
});

dotenv.config({
  path: path.resolve(__dirname, '.env')
});

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Tags selection
  grep: process.env.TAGS
    ? new RegExp(process.env.TAGS)
    : undefined,

  reporter: [
    ['html'],
    ['allure-playwright']
  ],

  use: {
    screenshot: 'only-on-failure',
    headless: true,

    launchOptions: {
      slowMo: 1000,
    },

    baseURL: process.env.BASE_URL,

    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
