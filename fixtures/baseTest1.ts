import { test as base, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LeadPage } from '../pages/LeadPage';
import { TicketPage } from '../pages/TicketPage';
import { LeadDetailsPage } from '../pages/LeadDetailsPage';
import { DealDetailsPage } from '../pages/DealDetailsPage';

// 1. Define types. Notice we added 'globalSetup' to the types
type MyFixtures = {
    globalSetup: void; // Declared as void because auto-fixtures just prepare the environment
    authenticatedPage: Page; 
    homePage: HomePage;
    leadPage: LeadPage;
    ticketPage: TicketPage;
    leadDetailsPage: LeadDetailsPage;
    dealDetailsPage: DealDetailsPage;
};

// 2. Extend the base test
export const test = base.extend<MyFixtures>({

    // ==========================================
    // NEW: GLOBAL BEFORE/AFTER HOOK (AUTO FIXTURE)
    // ==========================================
    globalSetup: [async ({ authenticatedPage, homePage }, use) => {
        // --- EVERYTHING HERE RUNS BEFORE EVERY TEST ---
        
        // 1. By listing 'authenticatedPage' as a dependency above, Playwright automatically
        //    spins up the browser context, injects geolocation, and navigates to the Salesforce landing URL.
        
        // 2. By listing 'homePage' as a dependency, it automatically instantiates the HomePage
        //    and executes the ClickLeadObject() action.
        console.log('🔄 Global Hook: Context ready. Preparing Salesforce Page & Navigating to Leads...');

        // --- RUN THE ACTUAL TEST ---
        await use();

        // --- EVERYTHING HERE RUNS AFTER EVERY TEST ---
        console.log('🧹 Global Hook: Test finished. Tearing down browser instances...');
        
    }, { auto: true }], // <-- Crucial: This enforces it globally without declaring it in individual tests

    // ==========================================
    // INDIVIDUAL FIXTURES (Cleaned up and reused)
    // ==========================================
    
    // Handles session creation, viewport settings, and navigation
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext({
            permissions: ['geolocation'],
            geolocation: { latitude: 37.7749, longitude: -122.4194 }
        });

        const page = await context.newPage();
        await page.setViewportSize({ width: 1920, height: 1080 });

        const targetUrl = 'https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/page/home';
        await page.goto(targetUrl, { timeout: 60000 });

        await use(page);

        // Teardown occurs automatically after the global hook releases control
        await page.close();
        await context.close();
    },

    // Instantiates HomePage and clicks the Lead object globally via dependency chaining
    homePage: async ({ authenticatedPage }, use) => {
        const homePage = new HomePage(authenticatedPage);
        await homePage.ClickLeadObject(); 
        await use(homePage);
    },

    // Fixture for LeadPage
    leadPage: async ({ authenticatedPage }, use) => {
        await use(new LeadPage(authenticatedPage));
    },

    // Fixture for LeadDetailsPage
    leadDetailsPage: async ({ authenticatedPage }, use) => {
        await use(new LeadDetailsPage(authenticatedPage));
    },

    // Fixture for TicketPage
    ticketPage: async ({ authenticatedPage }, use) => {
        await use(new TicketPage(authenticatedPage));
    },

    // Fixture for DealDetailsPage
    dealDetailsPage: async ({ authenticatedPage }, use) => {
        await use(new DealDetailsPage(authenticatedPage));
    }
});

export { expect } from '@playwright/test';