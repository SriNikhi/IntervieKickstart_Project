import { Page, Locator, expect } from '@playwright/test';

export class TicketPage {
    readonly page: Page;
    readonly listViewButton: Locator;
    readonly allOpenTicketsOption: Locator;
    readonly searchInput: Locator;
    readonly firstSubjectResult: Locator;
    readonly tableContainer: Locator;

    constructor(page: Page) {
        this.page = page;
        // The "Recently Viewed" dropdown button
        this.listViewButton = page.locator('button[title="Select a List View: Tickets"]');
        // The "All Open Tickets" option in the dropdown
        this.allOpenTicketsOption = page.getByText('All Open Tickets');
        // Search bar
        this.searchInput = page.getByPlaceholder('Search this list...');
        // The first subject link in the table results
        this.firstSubjectResult = page.locator('table.slds-table tbody tr').first().locator("//td[@data-label='Subject']");
        // The specific scrollable table container from your screenshot
        this.tableContainer = page.locator('div.slds-table_header-fixed_container');
    }

    async selectAllOpenTickets() {
        await this.listViewButton.click();
        await this.allOpenTicketsOption.click();
        // 1. Wait for the outer container to be visible
        await this.tableContainer.waitFor({ state: 'visible', timeout: 30000 });
    }

    async searchAndVerifySubject(subjectValue: string) {
        // 1. Enter value and press Enter
        await this.searchInput.fill(subjectValue);
        await this.page.keyboard.press('Enter');
        
        // Small delay for Salesforce search filter to settle
        await this.page.waitForTimeout(2000);

        // 2. Verify the text matches the search
        const actualSubject = await this.firstSubjectResult.innerText();
        console.log(`Verifying: Expected [${subjectValue}] vs Actual [${actualSubject}]`);
        //expect(actualSubject.trim()).toBe(subjectValue);
        expect(actualSubject).toContain(subjectValue);

        // 3. Click the record
        await this.firstSubjectResult.click();
    }
}