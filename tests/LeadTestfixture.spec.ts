// tests/leadTests.spec.ts
import { test, expect } from '../fixtures/baseTest'; // Import custom test runner

test.describe('Group1', () => {
    // Shared constants
    const testPhone = '1234567890'; 
    const leadFirstNameValue = 'nikhi'; 
    const leadStatusText = 'New';

    test('User is able to validate error msgs on new Lead page', { tag: ['@smoke', '@regression'] }, async ({ authenticatedPage,homePage,leadPage }) => {
        await homePage.ClickLeadObject();
        await leadPage.clickNewButton();
        await leadPage.validateNewLeadModalVisible();
        await leadPage.triggerAndValidateErrors();
    });

    test('User is able to create new Lead page with default value & mandatory fields', async ({ authenticatedPage,homePage,leadPage }) => {
        await homePage.ClickLeadObject();
        await leadPage.clickNewButton();
        await leadPage.validateNewLeadModalVisible();
        await leadPage.verifyDefaultLeadStatus();
        await leadPage.fillLeadDetailsAndSave('nikhi', testPhone, 'test_nikhi@gmail.com', 'Nikhi27873');
    });

    test('@smoke User is able to search Lead & open record & check 4 fields are encrypted', async ({ homePage,authenticatedPage, leadPage, leadDetailsPage }) => {
        await homePage.ClickLeadObject();
        await leadPage.selectAllOpenLeads();
        await leadPage.searchByPhone(testPhone);

        const resultRow = authenticatedPage.locator('table.slds-table');
        await expect(resultRow).toContainText(testPhone);
        
        await leadPage.clickFirstRecord();
        await leadDetailsPage.gettextofencryptedvalues();
    });

    test('User is able to see all options under Lead status', async ({ homePage,authenticatedPage, leadPage, leadDetailsPage }) => {
        await homePage.ClickLeadObject();
        await leadPage.selectAllOpenLeads();
        await leadPage.searchByPhone(leadStatusText);

        const resultRow = authenticatedPage.locator('table.slds-table');
        await expect(resultRow).toContainText(leadStatusText);
        
        await leadPage.clickFirstRecord();
        await leadDetailsPage.clickOnEditButton();
        await leadDetailsPage.leadStatusOptios();
    });
    
    test('User is able to edit lead record page & enter values', async ({homePage, authenticatedPage, leadPage, leadDetailsPage }) => {
        await homePage.ClickLeadObject();
        await leadPage.selectAllOpenLeads();
        await leadPage.searchByPhone(testPhone);

        const resultRow = authenticatedPage.locator('table.slds-table');
        await expect(resultRow).toContainText(testPhone);
        
        await leadPage.clickFirstRecord();
        await leadDetailsPage.clickOnEditButton();
        await leadDetailsPage.updateLeaddetails(leadFirstNameValue);
    });
    
    test('should verify forward flow and backward validation error', async ({ homePage,leadPage, leadDetailsPage }) => {
        const stageMapping = [
            { dropdown: 'New', chevron: 'New' },
            { dropdown: 'Discovery call done', chevron: 'Discovery call done' },
            { dropdown: 'Interested-Ready to enroll', chevron: 'Ready to Enroll' },
            { dropdown: 'Enrolled', chevron: 'Enrolled' }
        ];
        await homePage.ClickLeadObject();
        await leadDetailsPage.searchByLeadStatus(leadStatusText);
        await leadPage.clickFirstRecord();
        await leadDetailsPage.clickOnEditButton();
        await leadDetailsPage.ReasonforStatusChangetext.click();
        await leadDetailsPage.ReasonforStatusChangetext.clear();
        await leadDetailsPage.ReasonforStatusChangetext.fill("yes");
        await leadDetailsPage.saveButton.click();

        // 1. Forward Flow
        for (const stage of stageMapping) {
            await leadDetailsPage.updateStatus(stage.dropdown);
            await leadDetailsPage.verifyChevronText(stage.chevron);
        }

        // 2. Backward Flow
        await leadDetailsPage.clickOnEditButton();
        await leadDetailsPage.cleartext();
        await leadDetailsPage.updateStatus('New');
        await leadDetailsPage.verifyBackwardError();
        
        // 3. Cleanup
        await leadDetailsPage.clickCancel();
    });

    test('should verify lead history', async ({ authenticatedPage, homePage,leadPage, leadDetailsPage }) => {     
       await homePage.ClickLeadObject();
        await leadDetailsPage.searchByLeadStatus(leadStatusText);
        await leadPage.clickFirstRecord();
        await leadDetailsPage.clickOnEditButton();
        await leadDetailsPage.ReasonforStatusChangetext.click();
        await leadDetailsPage.ReasonforStatusChangetext.fill("yes");
        await leadDetailsPage.saveButton.click();
        await leadDetailsPage.clickOnEditButton();
        await leadDetailsPage.leadstatusdropdow();
       
        const originalStatus1 = await authenticatedPage.locator('lightning-base-combobox-item').filter({ hasText: 'New' }).first();
        await originalStatus1.click();
        const originalStatus = await originalStatus1.innerText();
        await leadDetailsPage.saveButton.click();
        await leadDetailsPage.clickOnEditButton();
        await leadDetailsPage.leadstatusdropdow();
        
        const newStatus1 = await authenticatedPage.locator('lightning-base-combobox-item').filter({ hasText: 'Enrolled' }).first();
        await newStatus1.click();
        const newStatus = await newStatus1.innerText();
        await leadDetailsPage.saveButton.click();

        await leadDetailsPage.sidebar3.waitFor({ state: 'visible', timeout: 15000 });
        const objectCard = leadDetailsPage.sidebar3.getByText("Lead History").first();
        await objectCard.waitFor({ state: 'attached', timeout: 10000 });
        await objectCard.scrollIntoViewIfNeeded();

        await expect(objectCard).toBeVisible();
        await leadDetailsPage.clickonsection31LeadHistory();

        const historyData = await leadDetailsPage.LeadHistorypage1();
        expect(historyData.OriginalValueLatest).toBe(originalStatus);
        expect(historyData.NewValueLatest).toBe(newStatus);
    });

    test('Validate Right Sidebar Objects', async ({ homePage,leadPage, leadDetailsPage }) => {
        await homePage.ClickLeadObject();
        await leadDetailsPage.searchByLeadStatus(testPhone);
        await leadPage.clickFirstRecord();
        await leadDetailsPage.validateSidebarObjects();
    });

    test("Verify the user is able to create a 'Lead Event' record", async ({ homePage,leadPage, leadDetailsPage }) => {     
       await homePage.ClickLeadObject();
        await leadDetailsPage.searchByLeadStatus(testPhone);
        await leadPage.clickFirstRecord();
        await leadDetailsPage.clickleadeventobject();
        await leadDetailsPage.leadevetfirstrecord();
    });

    test("Verify the user is able to see and select any one of the record type from the 'Event Category' picklist field.", async ({ homePage,leadPage, leadDetailsPage }) => {     
       await homePage.ClickLeadObject();
        await leadDetailsPage.searchByLeadStatus(leadStatusText);
        await leadPage.clickFirstRecord();
        await leadDetailsPage.LeadEvetsObject.click();
        await leadDetailsPage.leadevetfirstrecord();
        await leadDetailsPage.leadevetrecordpage();
    });
});