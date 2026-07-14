



import { test, expect, Page } from '@playwright/test';
import fs from 'fs';
import { parse } from 'csv-parse/sync'; 

import { DataProvider } from '../utils/dataproviders';
import { EventPage } from '../pages/EventPage';
import path from 'path';
//import { test, expect, Page } from '@playwright/test';
import { loginWithSession } from '../pages/Loginsessionpage';
import { HomePage } from '../pages/HomePage'; 
import { LeadPage } from '../pages/LeadPage';
import { TicketPage } from '../pages/TicketPage';
import { LeadDetailsPage } from '../pages/LeadDetailsPage';
import { DealDetailsPage } from '../pages/DealDetailsPage';

//const jsonfilepath = "testdata/eventdata.json";// path of json file-> used mostly for api calls
//const eventTestData:any = JSON.parse(fs.readFileSync(jsonfilepath, 'utf-8'));






test.describe('Salesforce Session Tests1', () => {
    // 1. Declare 'page' here so it is accessible to all hooks and tests below
    let page: Page;
    let homePage: HomePage;
    let leadPage: LeadPage;
    let ticketPage: TicketPage;
    let leaddetailspage: LeadDetailsPage;
    let dealDetailsPage : DealDetailsPage;
    const testPhone = '1234567890'; 
    const Leadfirstnamevalue = 'Nikhi'; 
    const LeadStatusText= 'New';
    

    

    test.beforeEach(async ({ browser }) => {
        // 2. Assign the page from your session helper to the outer 'page' variable
        const session = await loginWithSession(browser);
        page = session.page;
        homePage = new HomePage(page);
      

        const targetUrl = 'https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/o/Lead/list?filterName=__Recent';
        await page.waitForURL(targetUrl, { timeout: 60000 });
        expect(page.url()).toContain(targetUrl);

        homePage = new HomePage(page); 
        
        
        await homePage.ClickLeadObject();
         
         

                
    });

    const jsonfilepath = "testdata/eventdata.json";// path of json file-> used mostly for api calls
const eventTestData:any = JSON.parse(fs.readFileSync(jsonfilepath, 'utf-8'));


for (const { leadEventName } of eventTestData) 
{

    test(`Login Test with JSON Data: ${leadEventName} @datadriven`, async () =>{
          leaddetailspage= new LeadDetailsPage(page);
           
        
                await leaddetailspage.searchByLeadStatus(LeadStatusText);
                
                leadPage = new LeadPage(page); 
                await leadPage.clickFirstRecord();
                //await leaddetailspage.LeadEvetsObject.click();
                await leaddetailspage.clickleadeventobject1(leadEventName);
        

    });
}


const csvPath = 'testdata/eventdata.csv'; 
const fileContent = fs.readFileSync(csvPath, 'utf-8'); 
const eventTestDataRecords : any = parse(fileContent, { columns: true, skip_empty_lines: true, });

for (const data6 of eventTestDataRecords) 
{

    test.only(`evet Test with JSON Data: ${data6.LeadEventName}and ${data6.EventType}`, async () =>{
          leaddetailspage= new LeadDetailsPage(page);
           
        
                await leaddetailspage.searchByLeadStatus(LeadStatusText);
                
                leadPage = new LeadPage(page); 
                await leadPage.clickFirstRecord();
                //await leaddetailspage.LeadEvetsObject.click();
                await leaddetailspage.clickleadeventobject2(data6.LeadEventName, data6.EventType);
        

    });
}

});

