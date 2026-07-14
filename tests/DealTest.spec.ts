import { test, expect, Page } from '@playwright/test';
import { loginWithSession } from '../pages/Loginsessionpage';
import { HomePage } from '../pages/HomePage'; 
import { LeadPage } from '../pages/LeadPage';
import { TicketPage } from '../pages/TicketPage';
import { LeadDetailsPage } from '../pages/LeadDetailsPage';
import { DealDetailsPage } from '../pages/DealDetailsPage';
import fs from 'fs';
import { parse } from 'csv-parse/sync';
// Import your Page Objects here...

// 1. Define the interface
interface DealRecord {
    dealName: string;
    dealDate: string;
}

// 2. Read the file correctly
//const csvData = fs.readFileSync('data/testData.csv', 'utf-8');
//const records = parse(csvData, {
  //  columns: true,
   // skip_empty_lines: true
// }) as DealRecord[]; // This tells TS exactly what the data looks like


test.describe('Salesforce Session Tests', () => {
    // 1. Declare 'page' here so it is accessible to all hooks and tests below
    let page: Page;
    let homePage1: HomePage;
    let leadPage: LeadPage;
    let ticketPage: TicketPage;
    let leaddetailspage: LeadDetailsPage;
    let dealDetailsPage : DealDetailsPage;
    const Text= 'New';

     test.beforeEach(async ({ browser }) => {
        // 2. Assign the page from your session helper to the outer 'page' variable
        const session = await loginWithSession(browser);
        page = session.page;
        homePage1 = new HomePage(page);
      

        const targetUrl = 'https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/o/Lead/list?filterName=__Recent';
        await page.waitForURL(targetUrl, { timeout: 60000 });
        expect(page.url()).toContain(targetUrl);
         //homePage1.ClickDealObject();

          

                
    });

    test('Validate Deal pagelayout', async () => {
    homePage1 = new HomePage(page);
    homePage1.ClickDealObject();
    dealDetailsPage= new DealDetailsPage(page);
    await dealDetailsPage.clickdealfirstrecord();
    await dealDetailsPage.validateDealPageLayout();
   
       
    });

    

    test('Validate NewDealPage', async () => {
         homePage1 = new HomePage(page);
         await homePage1.ClickLeadObject();
    leaddetailspage= new LeadDetailsPage(page);
   

        await leaddetailspage.searchBytest(Text);
                leadPage = new LeadPage(page); 
        await leadPage.clickFirstRecord();
    await leaddetailspage.clickNewDeal();
    await leaddetailspage.verifyDealMandatoryMarkers();
    await leaddetailspage.clickSaveButton();
    await leaddetailspage.wehitaSnag.isVisible();
    await leaddetailspage.EnterNewDealDetails('TC5 Automation Deal', '30/05/2026');
    await leaddetailspage.clickSaveButton();
    //dealDetailsPage= new DealDetailsPage(page);
    // await dealDetailsPage.dealdetailspagefields();


});
    test('should validate chevron page @master @sanity @regression', async () => {
        const Text= 'New';
    homePage1 = new HomePage(page);
    homePage1.ClickDealObject();
    dealDetailsPage= new DealDetailsPage(page);
    leadPage = new LeadPage(page); 
        await leadPage.searchBytest(Text);
     await dealDetailsPage.clickdealfirstrecord();
    const targetStage = [
        'New', 
        'Agreement Sent', 
        'Agreement Opened', 
        'Agreement Signed', 
        'Dropped', 'Closed'
    ];
    const chevronLocator = page.locator('.slds-path__title');
    await chevronLocator.first().waitFor({ state: 'visible' });

    // 3. Capture all actual stages from the UI into an array
    const actualStages = await chevronLocator.allInnerTexts();
    console.log('Actual Stages found:', actualStages);
    
    for (const stage of targetStage) {
         
        expect(actualStages).toContain(stage);
        // 1. If stage is NOT 'Closed', perform standard chevron update
    if (stage !== 'Closed') {
        await dealDetailsPage.updateStageViaChevron(stage);
    } 
    // 2. Otherwise (Stage IS 'Closed'), handle the mandatory pop-up
    else {
        // This clicks the 'Closed' chevron and then handles the modal
        //await page.locator('a').filter({ hasText: 'Closed Won' }).click();
        await dealDetailsPage.handleClosedStageModal(stage);
    }


    }
     
   
       
});



});