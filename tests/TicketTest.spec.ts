import { test, expect, Page } from '@playwright/test';
import { loginWithSession } from '../pages/Loginsessionpage';
import { HomePage } from '../pages/HomePage'; // Ensure this is imported
import { TicketPage } from '../pages/TicketPage';


    

    

test.describe('Salesforce Session Tests', () => {
    // 1. Declare 'page' here so it is accessible to all hooks and tests below
    let page: Page;
     let homePage: HomePage;
   
    let ticketPage: TicketPage;
    

    test.beforeEach(async ({ browser }) => {
        // 2. Assign the page from your session helper to the outer 'page' variable
        const session = await loginWithSession(browser);
        page = session.page;

        //const targetUrl = 'https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/o/Lead/list?filterName=__Recent';
        //await page.waitForURL(targetUrl, { timeout: 60000 });
        //expect(page.url()).toContain(targetUrl);
    });

    test('User is able to click on tickets object & Filter All Open Tickets and verify subject search & click record', async () => {
        // 3. Now 'page' is recognized here!
        const ticketObject = new HomePage(page);
        await ticketObject.findAndClickTicketObject();
      

        const ticketPage = new TicketPage(page);
        // Step 2: Change List View
        await ticketPage.selectAllOpenTickets();

        // Step 3 & 4: Search, Verify Subject match, and Click
        const subjectToSearch = 'Hello Tharun'; 
        await ticketPage.searchAndVerifySubject(subjectToSearch);
    });


        test('record1', async () => {
             
        await page.getByRole('button', { name: 'App Launcher' }).click();
  await page.getByRole('combobox', { name: 'Search apps and items...' }).fill('service co');
  await page.getByRole('option', { name: 'Service Console' }).click();
  await page.getByRole('link', { name: 'Tickets' }).click();

        // Locate a row that contains BOTH Ticket Number "00001033" AND Severity "Urgent"
const urgentTicketRow = page.locator('table[role="grid"] tbody tr')
    .filter({ hasText: 'Escalated' })
    .filter({ hasText: 'Urgent' });

// Assert the correct ticket link is visible and interactable
await expect(urgentTicketRow.locator('a').first()).toBeVisible();
await urgentTicketRow.locator('a').first().click();

    });

    test("verift the frames", async ({page})=>{

    
    console.log ("UrL opened");
    //total no of frames present are
    const frame=page.frames();
    console.log("no.of frames are:", frame.length);
    });
    
    test.only("verify the multiple file upload", async ({page})=>{

         //await page.locator("a[@title='Tickets']").click();
         await page.locator('a').filter({ hasText: 'Tickets' }).first().click();

        // Locate a row that contains BOTH Ticket Number "00001033" AND Severity "Urgent"
const urgentTicketRow1 = page.locator('table[role="grid"] tbody tr')
    .filter({ hasText: 'Escalated' });
    

// Assert the correct ticket link is visible and interactable
await expect(urgentTicketRow1.locator('a').first()).toBeVisible();
await urgentTicketRow1.locator('a').first().click();

    
    //setInputFiles('location of file - go to file location rightclick and select relative copy file option, working on windows use forward slah-/') - used for both single or multiplefiles.
    await page.getByText('Upload Files').setInputFiles(['C:\Users\madduluri.srinikhi_f\Desktop\Demo\\uploads\\Introduction to Javascript_Day1.docx','C:\Users\madduluri.srinikhi_f\Desktop\Demo\\uploads\\Introduction to Typescript_Day2.docx']); // attach the file
    await page.getByText('Done').click(); // to get text

    });

    
    

});