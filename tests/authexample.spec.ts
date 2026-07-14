import { test, expect } from '@playwright/test';

test('Verify Salesforce landing dashboard elements', async ({ page }) => {
  // Navigation defaults directly to the baseUrl configured in the selected project project
  await page.goto('/'); 
  
  // Storage state handles the rest! The browser bypasses login and goes straight to the home URL.
  await expect(page).toHaveURL(/.*lightning.*/);
  
  // Assert an element on the home page dashboard is present
  const globalSearchButton = page.locator('button:has-text("Search...")');
  await expect(globalSearchButton).toBeVisible();
});