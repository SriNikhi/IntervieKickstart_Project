import { test as setup } from '@playwright/test';
import { QA_STORAGE_STATE, UAT_STORAGE_STATE } from '../playwright.config';

setup('Authenticate QA Environment', async ({ page }) => {
  const baseUrl = process.env.QA_BASE_URL;
  const username = process.env.QA_USERNAME;
  const password = process.env.QA_PASSWORD;

  if (!baseUrl || !username || !password) {
    throw new Error('❌ Missing critical QA configuration variables inside your .env file!');
  }

  await page.goto(baseUrl);
  await page.fill('#username', username);
  await page.fill('#password', password);
  await page.click('#Login');

  // Highlights to the tester to actively fill the Verification Code
  console.log('👉 QA Environment: Please look at your email and type the validation OTP code directly into the browser panel...');
  await page.waitForURL('**/lightning/**', { timeout: 60000 }); 

  // Save the cookies and session cache storage
  await page.context().storageState({ path: QA_STORAGE_STATE });
  console.log('✅ QA Session successfully state-cached.');
});

setup('Authenticate UAT Environment', async ({ page }) => {
  const baseUrl = process.env.UAT_BASE_URL;
  const username = process.env.UAT_USERNAME;
  const password = process.env.UAT_PASSWORD;

  if (!baseUrl || !username || !password) {
    throw new Error('❌ Missing critical UAT configuration variables inside your .env file!');
  }

  await page.goto(baseUrl);
  await page.fill('#username', username);
  await page.fill('#password', password);
  await page.click('#Login');

  console.log('👉 UAT Environment: Please look at your email and type the validation OTP code directly into the browser panel...');
  await page.waitForURL('**/lightning/**', { timeout: 60000 }); 

  await page.context().storageState({ path: UAT_STORAGE_STATE });
  console.log('✅ UAT Session successfully state-cached.');
});