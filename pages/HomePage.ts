import { Page, Locator, expect } from '@playwright/test';

export class HomePage{
    readonly page: Page;
    readonly navItems: Locator;
    readonly leadObject: Locator;
     readonly dealObject: Locator;

    constructor(page: Page) {
        this.page = page;
        // Salesforce specific selector for navigation items
        this.navItems = page.locator(`one-app-nav-bar-item-root`);
        this.leadObject = page.locator('a').filter({ hasText: 'Leads' }).first();
        this.dealObject =  page.locator(`//div[@class="slds-grid slds-has-flexi-truncate navUL"]//a[@title="Deals"]`);
    }

    async ClickLeadObject(){
            await this.leadObject.click();

    }
    async ClickDealObject(){
        await this.page.waitForSelector('.slds-context-bar', { state: 'visible' });
            await this.dealObject.click();

    }

    async findAndClickTicketObject() {
        // Count total items found in the navigation bar
        const count = await this.navItems.count();
        let found = false;

        console.log(`Scanning ${count} navigation objects...`);

        for (let i = 0; i < count; i++) {
            const currentItem = this.navItems.nth(i);
            const rawText = await currentItem.innerText();
            
            // Clean the text: Salesforce often appends "List" or "Dropdown" 
            // We take only the first line and trim spaces
            const cleanedText = rawText.split('\n')[0].trim();

            console.log(`Checking object: ${cleanedText}`);

            if (cleanedText === 'Tickets') {
                console.log(`>>> Success! Found "${cleanedText}". Clicking now...`);
                
                // Ensure visibility before clicking
                await expect(currentItem).toBeVisible();
                await currentItem.click();
                
                found = true;
                break; // Exit loop once found
            }
        }

        if (!found) {
            throw new Error("ERROR: 'Tickets' object was not found in the navigation bar.");
        }
    }
}