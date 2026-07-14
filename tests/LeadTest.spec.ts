import { test, expect, Page } from '@playwright/test';
import { loginWithSession } from '../pages/Loginsessionpage';
import { HomePage } from '../pages/HomePage'; 
import { LeadPage } from '../pages/LeadPage';
import { TicketPage } from '../pages/TicketPage';
import { LeadDetailsPage } from '../pages/LeadDetailsPage';
import { DealDetailsPage } from '../pages/DealDetailsPage';




test.describe('Group1', () => {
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
        
        
        await homePage.ClickLeadObject();
         

        //initialize page objects
        leadPage = new LeadPage(page);
        leaddetailspage = new LeadDetailsPage(page); 

                
    });
    test.afterEach(async () => {
        // Safe check to ensure 'page' exists before attempting to close it
        if (page) {
            await page.close();
        }
    });

    test(' User is able to vallidate error msgs on new Lead page', { tag: ['@smoke', '@regression'] }, async () => {

        
           await leadPage.clickNewButton();
           await leadPage.validateNewLeadModalVisible();
           await leadPage.triggerAndValidateErrors();
           
        });

        test('User is able to create new Lead page with default value & mandatory fields', async () => {

        
         
          await leadPage.clickNewButton();
           await leadPage.validateNewLeadModalVisible();
           await leadPage.verifyDefaultLeadStatus();
           
           await leadPage.fillLeadDetailsAndSave('nikhi', testPhone,'test_nikhi@gmail.com','Nikhi27873');

                      
        });
        test(' @smoke User is able to search Lead & open record & check 4 fields are encrypted', async () => {
          
           //homePage = new HomePage(page); 
        
        
        //await homePage.ClickLeadObject();
        leadPage = new LeadPage(page); 

                // 1. Click on Recently Viewed menu and 2. Select All Open Leads
            await leadPage.selectAllOpenLeads();

            // 3. Click on search, fill phone value, and click enter
            //const testPhone = '1234567890'; 
            await leadPage.searchByPhone(testPhone);

            // Assertion: Verify that the search result table contains the expected phone number
            const resultRow = page.locator('table.slds-table');
            await expect(resultRow).toContainText(testPhone);
            await leadPage.clickFirstRecord();
            leaddetailspage = new LeadDetailsPage(page); 
            //await leaddetailspage.getAndVerifyEncryption();
            await leaddetailspage.gettextofencryptedvalues();
        });

        test('User is able to see all optios uder Lead status', async () => {
          
           //homePage = new HomePage(page); 
        
        
        //await homePage.ClickLeadObject();
        leadPage = new LeadPage(page); 

                // 1. Click on Recently Viewed menu and 2. Select All Open Leads
            await leadPage.selectAllOpenLeads();

            // 3. Click on search, fill phone value, and click enter
            //const testPhone = '1234567890'; 
            await leadPage.searchByPhone(LeadStatusText);

            // Assertion: Verify that the search result table contains the expected phone number
            const resultRow = page.locator('table.slds-table');
            await expect(resultRow).toContainText(LeadStatusText);
            await leadPage.clickFirstRecord();
            leaddetailspage = new LeadDetailsPage(page); 
            await leaddetailspage.clickOnEditButton();
            await leaddetailspage.leadStatusOptios();
            
        });
        
        test('User is able to edit lead record page & enter values', async () => {
          
           //homePage = new HomePage(page); 
        
        
        //await homePage.ClickLeadObject();
        leadPage = new LeadPage(page); 

                // 1. Click on Recently Viewed menu and 2. Select All Open Leads
            await leadPage.selectAllOpenLeads();

            // 3. Click on search, fill phone value, and click enter
            //const testPhone = '1234567890'; 
            await leadPage.searchByPhone(testPhone);

            // Assertion: Verify that the search result table contains the expected phone number
            const resultRow = page.locator('table.slds-table');
            await expect(resultRow).toContainText(testPhone);
            await leadPage.clickFirstRecord();
            leaddetailspage= new LeadDetailsPage(page);
            await leaddetailspage.clickOnEditButton();
            
            await leaddetailspage.updateLeaddetails(Leadfirstnamevalue);
            
        });
        
     test('should verify forward flow and backward validation error', async () => {

                  

                  
          
        
     const stageMapping = [
        { dropdown: 'New', chevron: 'New' },
        { dropdown: 'Discovery call done', chevron: 'Discovery call done' },
        { dropdown: 'Interested-Ready to enroll', chevron: 'Ready to Enroll' },
        { dropdown: 'Enrolled', chevron: 'Enrolled' }
    ];
          leaddetailspage= new LeadDetailsPage(page);
        await leaddetailspage.searchByLeadStatus(LeadStatusText);
        //const firstrecord=page.getByRole('columnheader', { name: /Row Number/i });
        //await firstrecord.click();
        leadPage = new LeadPage(page); 
        await leadPage.clickFirstRecord();
         await leaddetailspage.clickOnEditButton();
         await leaddetailspage.ReasonforStatusChangetext.click();
           await leaddetailspage.ReasonforStatusChangetext.clear();
          await leaddetailspage.ReasonforStatusChangetext.fill("yes");
              await leaddetailspage.saveButton.click();


        

        // 1. Forward Flow
      

for (const stage of stageMapping) {
    await leaddetailspage.updateStatus(stage.dropdown);
    await leaddetailspage.verifyChevronText(stage.chevron);
}

        // 2. Backward Flow
        await leaddetailspage.clickOnEditButton();
       await leaddetailspage.cleartext();

        await leaddetailspage.updateStatus('New');
        await leaddetailspage.verifyBackwardError();
        
        // 3. Cleanup
        await leaddetailspage.clickCancel();
    });

     test('should verify lead history', async () => {     
          leaddetailspage= new LeadDetailsPage(page);
   

        await leaddetailspage.searchByLeadStatus(LeadStatusText);
        //const firstrecord=page.getByRole('columnheader', { name: /Row Number/i });
        //await firstrecord.click();
        leadPage = new LeadPage(page); 
        await leadPage.clickFirstRecord();
        await leaddetailspage.clickOnEditButton();
        await leaddetailspage.ReasonforStatusChangetext.click();
        await leaddetailspage.ReasonforStatusChangetext.fill("yes");
        await leaddetailspage.saveButton.click();
        await leaddetailspage.clickOnEditButton();
        await leaddetailspage.leadstatusdropdow();
       
        const originalStatus1 = await page.locator('lightning-base-combobox-item').filter({ hasText: 'New' }).first();
        await originalStatus1.click();
        const originalStatus =  await originalStatus1.innerText();
        await leaddetailspage.saveButton.click();
        await leaddetailspage.clickOnEditButton();
        await leaddetailspage.leadstatusdropdow();
        
        const newStatus1 = await page.locator('lightning-base-combobox-item').filter({ hasText: 'Enrolled' }).first();
        await newStatus1.click();
        const newStatus = await newStatus1.innerText();
         await leaddetailspage.saveButton.click();
        //await leaddetailspage.verifyLeadHistory1(originalStatus,newStatus);
               await leaddetailspage.sidebar3.waitFor({ state: 'visible', timeout: 15000 });

        
            const objectCard = leaddetailspage.sidebar3.getByText("Lead History").first();
            // 2. Wait for the element to exist in the DOM
                await objectCard.waitFor({ state: 'attached', timeout: 10000 });

                // 3. Scroll to the element to trigger Salesforce lazy-loading
                await objectCard.scrollIntoViewIfNeeded();

                // 4. Brief wait to allow Salesforce to render the internal text/count
                //await this.page.waitForTimeout(300);

                // 5. Assert visibility
                await expect(objectCard).toBeVisible();
   await leaddetailspage.clickonsection31LeadHistory();
   //await leaddetailspage.LeadHistorypage1();
   const historyData = await leaddetailspage.LeadHistorypage1();
   expect(historyData.OriginalValueLatest).toBe(originalStatus);
   expect(historyData.NewValueLatest).toBe(newStatus);

     });

    

test('Validate Right Sidebar Objects', async () => {
    leaddetailspage= new LeadDetailsPage(page);
   

        await leaddetailspage.searchByLeadStatus(testPhone);
                leadPage = new LeadPage(page); 
        await leadPage.clickFirstRecord();
    await leaddetailspage.validateSidebarObjects();
});




 test("Verify the user is able to create a 'Lead Event' record", async () => {     
          leaddetailspage= new LeadDetailsPage(page);
   

        await leaddetailspage.searchByLeadStatus(testPhone);
        //const firstrecord=page.getByRole('columnheader', { name: /Row Number/i });
        //await firstrecord.click();
        leadPage = new LeadPage(page); 
        await leadPage.clickFirstRecord();
        await leaddetailspage.clickleadeventobject();
        await leaddetailspage.leadevetfirstrecord();
        //await leaddetailspage.leadevetrecordpage();
        

     });

     test("Verify the user is able to see and select any one of the record type from the 'Event Category' picklist field.", async () => {     
          leaddetailspage= new LeadDetailsPage(page);
   

        await leaddetailspage.searchByLeadStatus(LeadStatusText);
        
        leadPage = new LeadPage(page); 
        await leadPage.clickFirstRecord();
        await leaddetailspage.LeadEvetsObject.click();
        
        await leaddetailspage.leadevetfirstrecord();
        await leaddetailspage.leadevetrecordpage();
        

     });


    
    

});