import { Page, Locator, expect } from '@playwright/test';
//import { text } from 'stream/consumers';

export class LeadPage {
    readonly page: Page;
    readonly newButton: Locator;
    readonly newLeadHeader: Locator;
    readonly lastNameInput: Locator;
    readonly phoneNumberInput: Locator;
    readonly saveButton: Locator;
    readonly errorSnagMessage: Locator;
    readonly listViewDropdown: Locator;
    readonly allOpenLeadsOption: Locator;
    readonly searchInput: Locator;
    readonly firstResultName: Locator;
    readonly emailField: Locator;
    readonly linkedinField: Locator;
    readonly leadStatusDropdown: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators in the constructor for reusability
        this.newButton = page.getByRole('button', { name: 'New' });
        
        // Targets the <h2> tag inside the modal specifically
        this.newLeadHeader = page.getByRole('heading', { name: /New Lead/i });
        this.lastNameInput =  page.getByLabel('*Last Name');
        this.phoneNumberInput = page.getByLabel('*Phone Number');
        
        // The Save button in the footer of the modal
        this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
        
        // The error container "We hit a snag"
        this.errorSnagMessage = page.getByText('We hit a snag.');
        // The "Recently Viewed" dropdown trigger
        this.listViewDropdown = page.getByRole('button', { name: 'Select a List View: Leads' });
        // The specific option in the dropdown
        this.allOpenLeadsOption = page.getByText('All Open Leads', { exact: true });
        // The search input field in the list view
        this.searchInput = page.getByPlaceholder('Search this list...');
        // Locates the first link in the "Name" column of the data table
        this.firstResultName = page.locator('table[role="grid"] tbody tr').first().locator('th a');
        this.emailField = page.getByLabel('Email Id');
        this.linkedinField = page.getByLabel('LinkedIn Id');
        this.leadStatusDropdown =  page.getByRole('combobox', { name: 'Lead Status' });
    }

    /**
     * Clicks the 'New' button to open the Lead creation modal
     */
    async clickNewButton() {
        await this.newButton.click();
    }

    /**
     * Validates that the New Lead modal is visible by checking the header
     */
    async validateNewLeadModalVisible() {
        // It's often safer to use a wait/assertion to ensure the modal animation finishes
        await expect(this.newLeadHeader).toBeVisible();
    }
    async triggerAndValidateErrors() {
        // 1. Click Last Name (focus it)
        await this.lastNameInput.click();
        
        // 2. Click Phone Number (focus it) - leaving both empty
        await this.phoneNumberInput.click();

        // 3. Click Save
        await this.saveButton.click();

        // 4. Validate error is thrown
        // Check for the main snag message and specific field errors
        //await expect(this.errorSnagMessage).toBeVisible();
        //await expect(this.page.getByText('Review the following fields')).toBeVisible();
        await expect(this.page.getByText('Review the following fields')).toBeVisible();

        //await expect(this.page.locator('text=Last Name').nth(1)).toBeVisible(); // Specific error link in snag box
        //await expect(this. page.locator('li:has-text("Phone Number")')).toBeVisible();
        await this.page.locator('[name="CancelEdit"]').click();
    }
     async fillLeadDetailsAndSave(lastName: string, phone: string,email: string, linkedin: string) {
        // 1. Click and Enter Last Name
        await this.lastNameInput.click();
        await this.lastNameInput.fill(lastName);

        // 2. Click and Enter Phone Number
        await this.phoneNumberInput.click();
        await this.phoneNumberInput.fill(phone);
        
        // Step 3: Click edit icons if necessary, fill and save
        await this.emailField.click();
        await this.emailField.fill(email);
        await this.linkedinField.click();
        await this.linkedinField.fill(linkedin);
        

        // 3. Click Save
        await this.saveButton.click();
    }


    async verifyDefaultLeadStatus()  {
    // 1. Click the Lead Status dropdown to open the list
    await this.leadStatusDropdown.click();

    // 2. Check if 'New' is the selected option
    // In Salesforce, the selected option usually has 'aria-checked="true"' or 'aria-selected="true"'
    const isNewSelected = this. page.locator('lightning-base-combobox-item[data-value="New"][aria-checked="true"]');
    
    // Check for the 'checked' state (Salesforce standard)
    await expect(isNewSelected).toHaveAttribute('aria-checked', 'true');

    // 3. Optional: Click it again or press Escape to close the dropdown 
    // so you can continue filling the form
    await this.page.keyboard.press('Escape');
    
    console.log("Verified: 'New' is selected in the Lead Status picklist.");
}

    async selectAllOpenLeads() {
        await this.listViewDropdown.click();
        await this.allOpenLeadsOption.click();
        // Verify the view has changed
        await expect(this.page.getByText('All Open Leads')).toBeVisible();
    }

    async searchByPhone(phoneNumber: string) {
        await this.searchInput.fill(phoneNumber);
        await this.searchInput.press('Enter');
        
    }
    async searchBytest(text: string) {
        
        await this.searchInput.press('Enter');
        await this.searchInput.fill(text);
        await this.searchInput.press('Enter');

        
    }
    async clickFirstRecord() {
        await this.firstResultName.click();
        
    }


}