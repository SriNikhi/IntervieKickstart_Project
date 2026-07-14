import { test, expect, Page } from '@playwright/test';
import { loginWithSession } from '../../pages/Loginsessionpage';
import { HomePage } from '../../pages/HomePage';
import { LeadPage } from '../../pages/LeadPage';
import { TicketPage } from '../../pages/TicketPage';
import { LeadDetailsPage } from '../../pages/LeadDetailsPage';
import { DealDetailsPage } from '../../pages/DealDetailsPage';


test.describe('visual', () => {
    // 1. Declare 'page' here so it is accessible to all hooks and tests below
    let page: Page;
    // declare shared variables
    let homePage: HomePage;
    let leadPage: LeadPage;
    let ticketPage: TicketPage;
    let leaddetailspage: LeadDetailsPage;
    let dealDetailsPage : DealDetailsPage;
    const testPhone = '1234567890'; 
    const Leadfirstnamevalue = 'nikhi'; 
    const LeadStatusText= 'New';
    //const Leadrecord = 'new one **';
    

    

    test.beforeEach(async ({ browser }) => {
        // 2. Assign the page from your session helper to the outer 'page' variable
        const session = await loginWithSession(browser);
        page = session.page;
        homePage = new HomePage(page);
      

        const targetUrl = 'https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/page/home';//'https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/o/Lead/list?filterName=__Recent';
        await page.waitForURL(targetUrl, { timeout: 60000 });
        expect(page.url()).toContain(targetUrl);

        //homePage = new HomePage(page); 
        
        
        
         

        //initialize page objects
        leadPage = new LeadPage(page);
        leaddetailspage = new LeadDetailsPage(page); 

                
    });
   /* test.afterEach(async () => {
        // Safe check to ensure 'page' exists before attempting to close it
        if (page) {
            await page.close();
        }
    });*/
test('verify screenshot of the Home page webpage.', async () => {
  console.log("home");
  await page.waitForLoadState('networkidle');
  //await homePage.ClickLeadObject();
  // Option 1: Compare screenshot with baseline image named 'homepage.png'
  const buffer1 = await page.screenshot();
  await expect(buffer1).toMatchSnapshot('homepage.png');

  // Option 2: Automatically compare current screenshot with stored snapshot
  //await expect(page).toHaveScreenshot();
});

// Note:runtimme : npx playwright test VSTesting1.spec.ts --headed     -> for 1st time it will show ->A snapshot doesn't exist at C:\Users\madduluri.srinikhi_f\Deskto

// after this run 2nd time-> it will compare.
// the screenshot is creates below its file itself.


//scenario2 : verify screenshot of the specific element.

test.skip('verify screenshot of the specific element.', async ({ page }) => {
  await homePage.ClickLeadObject();

  const logoimg=page.locator("//img[@title='Leads']");
  await expect(logoimg).toHaveScreenshot();
  const text1= page.locator('h1').filter({ hasText: 'Leads' }).last().textContent();
  
  expect(text1).toBe("Leads");

});

});