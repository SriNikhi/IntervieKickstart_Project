import { defineConfig, devices } from '@playwright/test';
//import process from 'process';
import MyReporter from './my-custom-reporter';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
 import path from 'path';
import dotenv from 'dotenv';

// 1. Link the .env configuration file
dotenv.config({ path: path.resolve(__dirname, '.env') });

// 2. Setup path routes to store temporary login state JSONs
export const QA_STORAGE_STATE = path.join(__dirname, '.auth/qa-state.json');
export const UAT_STORAGE_STATE = path.join(__dirname, '.auth/uat-state.json');

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({

  
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  timeout: 70000,
  // to change timeout for all assertions
  expect: { timeout: 6000},
  /* Run tests in files in parallel */
  fullyParallel: true,
  //fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  //forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  //retries: 1,
  /* Opt out of parallel tests on CI. */
  workers:  4 ,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html'],
    ['allure-playwright'],
    ['dot'],
    ['list']
    //['./my-custom-reporter.ts']
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    // Sets a standard desktop screen size (Width x Height in pixels)
    //viewport: { width: 1280, height: 720 },// it applies to all tests , if any test has its own viewport it overrides the global viewport
    // 🛠️ Ignore all SSL/HTTPS certificate errors globally  - 
    ignoreHTTPSErrors: true,
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    //trace: 'on-first-retry',
    trace: 'on',
    screenshot:'only-on-failure',
    video:'retain-on-failure',
  },

  projects: [
    // --- STEP 4A: THE GLOBAL AUTH PROJECT ---
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },

    // --- STEP 4B: THE QA AUTOMATION ENVIRONMENT ---
    {
      name: 'QA',
      use: { 
        ...devices['Desktop Chrome'],
        baseURL: process.env.QA_BASE_URL, 
        storageState: QA_STORAGE_STATE, 
      },
      dependencies: ['setup'],
      testIgnore: /auth\.setup\.ts/,
    },

    // --- STEP 4C: THE UAT AUTOMATION ENVIRONMENT ---
    {
      name: 'UAT',
      use: { 
        ...devices['Desktop Chrome'],
        baseURL: process.env.UAT_BASE_URL, 
        storageState: UAT_STORAGE_STATE, 
      },
      dependencies: ['setup'],
      testIgnore: /auth\.setup\.ts/,
    },
  ],
});

  /* Configure projects for major browsers 
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    

    // Test against mobile viewports. 
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    // Test against branded browsers. 
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  //Run your local dev server before starting the tests 
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
*/