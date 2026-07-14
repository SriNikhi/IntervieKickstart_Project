import { test, expect, Browser, Page, BrowserContext } from '@playwright/test';
import { loginWithSession } from '../pages/Loginsessionpage';
import { HomePage } from '../pages/HomePage';

test.describe('Salesforce Session Tests', () => {
  // 1. Declare 'page' here so it is accessible to all hooks and tests below
    let page: Page;
    let homePage: HomePage;
  
  test.beforeEach('User can login with session id', async ({ browser }) => {
    
      //const { page } = await loginWithSession(browser); // Example assertion to confirm login success await expect(page).toHaveURL(/.*lightning.force.com/);
  // Wait for the page to be stable
    await page.waitForLoadState('load'); 
    const session = await loginWithSession(browser);
       page = session.page;
    

    // 3. Assertion for Redirection
      // Redirection can take time; waitForURL ensures the transition is complete
       homePage = new HomePage(page);
      

        const targetUrl = 'https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/page/home';//'https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/o/Lead/list?filterName=__Recent';
        await page.waitForURL(targetUrl, { timeout: 60000 });
        expect(page.url()).toContain(targetUrl);
     
      

            
  }); 
  


    test.afterEach(async () => {
        // Safe check to ensure 'page' exists before attempting to close it
        if (page) {
            await page.close();
        }
    });

});




