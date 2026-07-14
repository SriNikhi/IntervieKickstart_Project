import { test, chromium, FullConfig } from '@playwright/test';
import { TestConfig } from '../test.config';

//declare reusable variables
let config : TestConfig;
/*
async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
   //hardcoded
  await page.goto('https://test.salesforce.com/');
  await page.fill('#username', 'madduluri.srinikhi@forsysinc.com');
  await page.fill('#password', 'ForsysPA@12');
  await page.click('#Login');

  
  
  // PAUSE: The script will wait here. Manually enter the code from your image.
  // Once you land on the Home page, the script continues.
  

  // Save the authenticated state to a file
  await page.context().storageState({ path: 'state.json' });
  await browser.close();
}
export default globalSetup;   

*/

// Playwright hook - runs before each test
test.beforeEach(async ({ page }) => {
    config = new TestConfig(); // Load configuration values like URL and product name
    await page.goto(config.appUrl); // Step 1: Navigate to the application
    await page.fill('#username', config.username);
  await page.fill('#password', config.password);
  await page.click('#Login');

    
});

// Playwright hook - runs after each test (optional cleanup)
test.afterEach(async ({ page }) => {
    await page.close(); // Closes the browser tab after test
});

test('Validate Search Functionality', async ({ page }) => {
    console.log("prit");
});