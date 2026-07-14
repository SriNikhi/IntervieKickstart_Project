import { test as base, expect } from '@playwright/test';
import { authenticator } from 'otplib';

type MyFixtures = {
  authenticatedPage: any;
};

export const test = base.extend<MyFixtures>({
  authenticatedPage: async ({ page }: any, use: (arg0: any) => any, testInfo: { project: { name: any; }; }) => {
    const currentProject = testInfo.project.name; 
    
    let username = '';
    let password = '';
    let otpSecret = '';

    if (currentProject === 'QA') {
      username = process.env.QA_USERNAME || '';
      password = process.env.QA_PASSWORD || '';
      otpSecret = process.env.QA_OTP_SECRET || '';
    } else if (currentProject === 'UAT') {
      username = process.env.UAT_USERNAME || '';
      password = process.env.UAT_PASSWORD || '';
      otpSecret = process.env.UAT_OTP_SECRET || '';
    }

    const baseUrl = process.env.BASE_URL || 'https://test.salesforce.com/';

    // Step 1: Submit Credentials
    await page.goto(baseUrl);
    await page.locator('#username').fill(username);
    await page.locator('#password').fill(password);
    await page.locator('#Login').click();

    // Step 2: Handle Verification Page Intercept
    try {
      // Look for the verification code input field or the "Connect" button from your screenshot
      const verificationInput = page.locator('input#tc, input[name="code"], input#emc');
      const connectButton = page.locator('input#save, input[value="Connect"], input[type="submit"]');

      // Wait up to 7 seconds to see if Salesforce prompts for MFA
      await verificationInput.waitFor({ state: 'visible', timeout: 7000 });
      console.log(`MFA challenges detected for ${currentProject}. Generating token...`);

      if (!otpSecret) {
        throw new Error(`MFA Token Secret is missing in your .env file for project: ${currentProject}`);
      }

      // Programmatically calculate the 6-digit rolling OTP token
      const token = authenticator.generate(otpSecret);
      
      // Input token and submit
      await verificationInput.fill(token);
      await connectButton.click();
      console.log('Verification code successfully submitted by automation suite.');
    } catch (error) {
      // If the field isn't present, Salesforce trusts the browser session and proceeds directly
      console.log('No authentication challenge intercepted or session already established.');
    }

    // Step 3: Wait for Salesforce app layout to finish loading
    await page.waitForURL(/.*lightning.*/, { timeout: 30000 });

    // Step 4: Pass the ready authenticated page context down to your execution blocks
    await use(page);
  },
});

export { expect };