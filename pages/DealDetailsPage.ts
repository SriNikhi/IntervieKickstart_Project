import { th } from '@faker-js/faker';
import { Page, Locator, expect } from '@playwright/test';

export class DealDetailsPage{
    readonly page: Page;
    readonly leadnamefield: Locator;
    readonly dealfirstrecord: Locator;
    
    constructor(page: Page) {
        this.page = page;
        // Salesforce specific selector for navigation items
        this.leadnamefield = page.locator(`//flexipage-field[@data-field-id='RecordLead_cField']//a[@id='window']`);
        //this.dealfirstrecord = page.locator("//tbody//tr[1]//th[@data-label='Deal Name']");
        this.dealfirstrecord = page.locator(`//tbody//tr[1]//th[@data-label="Deal Name"]//a`)

    }


async dealdetailspagefields(){

    await this.leadnamefield.click();

}

async clickdealfirstrecord(){

    await this.dealfirstrecord.click();

}

async validateDealPageLayout() {
    // 1. Validate Left Column (Deal Information)
    const dealInfo = this.page.locator(`//button//span[@title="Deal Information"]`);
    await expect(dealInfo).toBeVisible();

    // 2. Validate Middle Column (Activity)
    const activityTab = this.page.getByRole('tab', { name: 'Activity' });
    await expect(activityTab).toBeVisible();

    // 3. Validate Right Column (Related Lists / Stage History)
    const stageHistory = this.page.locator(`//div[@class="container forceRelatedListSingleContainer"]//article`).filter({ hasText: 'Stage History' });
    await expect(stageHistory).toBeVisible();

    console.log("✅ Verified: Page contains all 3 primary layout regions.");
}

async getActualStages(): Promise<string[]> {
    // Force a wait for the specific title class
    const locator = this.page.locator('.slds-path__title');
    await locator.first().waitFor({ state: 'visible' }); 
    
    return await locator.allInnerTexts();
}


async updateStageViaChevron(stageName: string) {
   
    // 1. Locate the specific stage in the Chevron/Path bar
    // Salesforce uses 'slds-path__item' for these segments
    const stageChevron = this.page.locator(`//ul[@class="slds-path__nav"]//a`)
        .filter({ hasText: stageName }).first();

    // 2. Click the stage to select it (this doesn't save it yet)
    await stageChevron.click();

    // 3. Click the "Mark Stage as Complete" button
    // Note: If the stage is already selected, the button might say "Mark as Current Stage"
    const actionButton = this.page.getByRole('button', { name: /Mark Deal Stage as Complete/i });

    await actionButton.waitFor({ state: 'visible' });
    await actionButton.click();

    // 4. Verify the stage actually changed (the segment becomes 'is-active')
    //const activeStage = this.page.locator('.slds-path__item.slds-is-active');
    //await expect(activeStage).toContainText(stageName);
}

async handleClosedStageModal(stageName: string) {
    const stageChevronclosed = this.page.locator(`//ul[@class="slds-path__nav"]//a`)
        .filter({ hasText: stageName }).first();

    // 2. Click the stage to select it (this doesn't save it yet)
    await stageChevronclosed.click();
    // 1. Wait for the modal to appear
    const modalHeader = this.page.locator('span').filter({ hasText: 'Select Closed Deal Stage' }).last();
    await expect(modalHeader).toBeVisible();
    await modalHeader.click();

    // 2. Click the 'Stage' dropdown inside the modal
    // Salesforce typically uses a combobox role here
    await this.page.locator(`//div//select[@class="stepAction required-field select"]`).click();
    const stageDropdown = this.page.locator('select.stepAction');
    // 3. Select the specific closed value (e.g., 'Closed Won' or 'Closed Lost')
    await stageDropdown.selectOption({ label: 'Closed Won' });
    
    // 4. Click Save inside the modal
    await this.page.getByRole('button', { name: 'Save', exact: true }).click();
    
    // Wait for modal to disappear
    await modalHeader.waitFor({ state: 'hidden' });
}



}