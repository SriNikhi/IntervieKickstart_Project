import { test, expect, Page } from '@playwright/test';
import { loginWithSession } from '../../pages/Loginsessionpage';
import { HomePage } from '../../pages/HomePage';
import { LeadPage } from '../../pages/LeadPage';
import { TicketPage } from '../../pages/TicketPage';
import { LeadDetailsPage } from '../../pages/LeadDetailsPage';
import { DealDetailsPage } from '../../pages/DealDetailsPage';

test.describe('visual', () => {
    // 1. Declared 'page' correctly so it is shared with hooks and tests below
    let page: Page;
    let homePage: HomePage;
    let leadPage: LeadPage;
    let ticketPage: TicketPage;
    let leaddetailspage: LeadDetailsPage;
    let dealDetailsPage : DealDetailsPage;
    
    const testPhone = '1234567890'; 
    const Leadfirstnamevalue = 'nikhi'; 
    const LeadStatusText= 'New';

    test.beforeEach(async ({ browser }) => {
        // 2. Assign the page from your session helper to the outer scope 'page' variable
        const session = await loginWithSession(browser);
        page = session.page;
        homePage = new HomePage(page);
      
        const targetUrl = 'https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/page/home';
        await page.waitForURL(targetUrl, { timeout: 100000 });
        expect(page.url()).toContain(targetUrl);

        // Initialize page objects
        leadPage = new LeadPage(page);
        leaddetailspage = new LeadDetailsPage(page); 
    });

    test('verify screenshot of the Home page webpage.', async () => {
        console.log("home");
        
        // ─── FIXES THE TIMEOUT ───
        // Instead of waiting for the network to freeze indefinitely, 
        // we wait for a persistent Salesforce global container element to be visible.
        const salesforceMainBody = page.locator('.oneLightning');
        await salesforceMainBody.waitFor({ state: 'visible', timeout: 30000 });
        
        // Option 1: Compare screenshot with baseline image named 'homepage.png'
        const buffer1 = await page.screenshot({ fullPage: false });
        await expect(buffer1).toMatchSnapshot('homepage.png', {
            maxDiffPixels: 200 // Account for minor Salesforce dynamic layout shifts
        });
    });

    // scenario2 : verify screenshot of the specific element.
    test.only('verify screenshot of the specific element.', async () => {
        // Fix: Removed the internal ({ page }) declaration from the arguments 
        // so it safely references the outer shared 'page' variable initialized in beforeEach
        await homePage.ClickLeadObject();

        const logoimg = page.locator("//img[@title='Leads']");
        await expect(logoimg).toHaveScreenshot();
        
        const text1 = await page.locator('h1').filter({ hasText: 'Leads' }).last().textContent();
        expect(text1).toBe("LeadsRecently Viewed");
    });
});