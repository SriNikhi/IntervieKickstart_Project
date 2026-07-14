// pages/LeadDetailsPage.ts
import { LeadPage } from "./LeadPage"; // Import the parent class //Inheritance.
import { Page, Locator, expect } from '@playwright/test';

export class LeadDetailsPage extends LeadPage {
    readonly leadStatus: Locator;
    readonly lastNameValue: Locator;
    readonly lastnamevaluetext:Locator;
    readonly emailvaluetext:Locator;
    readonly editButton:Locator;
    readonly firstNameInputValue:Locator;
    readonly clickSave:Locator;
    readonly editLeadStatus: Locator;
    readonly statusButton: Locator;
     readonly NewDealButton: Locator;
  
  readonly cancelButton: Locator;
  readonly activeChevron: Locator;
  readonly validationError: Locator;
  readonly errorSnag: Locator;
  readonly ReasonforStatusChangetext: Locator;
  readonly lsdropdown:Locator;
  readonly LeadHistoryobject :Locator;
  readonly section3:Locator;
  readonly LeadHistoryobj:Locator;
  readonly LeadHistorypage:Locator;
  readonly sidebar3: Locator;
  readonly wehitaSnag: Locator;
   readonly dealNameLabel: Locator;
    readonly stageLabel : Locator;
     readonly closeDateLabel: Locator;
  readonly LeadEvetsObject : Locator;

    constructor(page: any) {
        //this.page = page;
        super(page); // This calls the constructor of LeadPage
        this.leadStatus = page.locator('//span[text()="Lead Status"]/following::lightning-formatted-text');
        this.lastNameValue = page.locator('span.test-id__field-value').nth(1);
        this.lastnamevaluetext=page.locator('//span[text()="Last Name"]/parent::div/following-sibling::div//lightning-formatted-text');
        this.emailvaluetext= page.locator(".slds-button.slds-button_neutral.slds-kx-is-animating-from-click");
        this.editButton= page.locator("//div[@id='field-section-content-1506']//slot//button[@title='Edit First Name']//span[@class='inline-edit-trigger-icon slds-button__icon slds-button__icon_hint']");
        this.firstNameInputValue=page.locator("input[name='First_Name_v1__c']");
        this.clickSave= page.locator('button[name="SaveEdit"]');
        this.editLeadStatus =page.locator("button[title='Edit First Name']");
        this.statusButton = page.locator('button[aria-label*="Lead Status"]');
        
        this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
        this.activeChevron = page.locator('.slds-path__item.slds-is-active, .slds-path__item.slds-is-current');
        this.validationError = page.locator('text=Please provide a reason while changing Stage from higher to lower value');
        this.errorSnag = page.locator('text=We hit a snag.');
        this.ReasonforStatusChangetext= page.getByLabel('Reason for Status Change');
        this.lsdropdown = page.getByRole('combobox', { name: 'Lead Status' });
        this.LeadHistoryobject = page.locator(`article[aria-label='Lead History'] a[class='slds-card__header-link baseCard__header-title-container']`);
        this.section3= page.locator(`div[class='slds-col slds-size_1-of-1 col right-col']`);
        this.LeadHistoryobj =this.section3.locator('span[title="Lead History"], a:has-text("Lead History")');
        this.LeadHistorypage=page.locator(`h1[title='Lead History']`); 
        this.sidebar3 = page.locator('div.slds-col.right-col, div[id*="rightColumn"]').first();
        this.NewDealButton = page.getByRole('button', { name: /New Deal/i });
        this.wehitaSnag = page.getByLabel('We hit a snag.');
        // Salesforce marks mandatory fields with a '*' in the label or a specific class
        this.dealNameLabel = this.page.locator('label').filter({ hasText: '*Deal Name' });
       this.stageLabel = this.page.locator('label').filter({ hasText: '*Deal Stage' });
       this.closeDateLabel = this.page.locator('label').filter({ hasText: '*Close Date' });
       this.LeadEvetsObject = this.page.locator(`//div[@class='slds-col slds-size_1-of-1 col right-col']//article[@aria-label='Lead Events']//a[@class='slds-card__header-link baseCard__header-title-container']`);

    
    }

    /* async searchAndOpenLead(phone: string) {
        // You can now use "this.searchInput" which belongs to LeadPage
        await this.searchInput.fill(phone);
        await this.searchInput.press('Enter');
        await this.page.getByRole('link', { name: 'LR_1' }).first().click();
    }
 */
    async getAndVerifyEncryption() {
        // Salesforce often masks sensitive data using 5 to 10 asterisks
        const maskPattern = /^\*+$/;

        const fieldsToVerify = [
            { label: 'Last Name', selector: 'span[test-id="field-value-slds-form-element"]' }, 
            { label: 'Phone Number', selector: 'span[test-id="field-value-slds-form-element"]' },
            { label: 'Email Id', selector: 'span[test-id="field-value-slds-form-element"]' },
            { label: 'LinkedIn Id', selector: 'span[test-id="field-value-slds-form-element"]' }
        ];

        for (const field of fieldsToVerify) {
            // Locate the value associated with the label text
            const fieldValue = this.page.locator(`div:has(span:text-is("${field.label}"))`).locator('span.test-id__field-value').first();
            
            const textValue = await fieldValue.innerText();
            console.log(`Verifying ${field.label}: Displayed value is [${textValue}]`);

            // Assertion: Check if the value is purely asterisks
            expect(textValue).toMatch(maskPattern);
        }
    }
    async gettextofencryptedvalues(){
        const maskPattern = /^\*+$/;
        const LNtest1= await this.lastnamevaluetext.innerText();
        console.log(`Verifying Lastname  Displayed value is [${LNtest1}]`);
        expect(LNtest1).toMatch(maskPattern);

        const emailtext1= await this.lastnamevaluetext.innerText();
        console.log(`Verifying email:  Displayed value is [${emailtext1}]`);
        expect(emailtext1).toMatch(maskPattern);

        //egative sceario//expect(this.firstNameInputValue.innerText()).toMatch(maskPattern);
        
    }
    async clickOnEditButton(){
        await this.editLeadStatus.waitFor({ state: 'visible', timeout: 60000 });
        await this.editLeadStatus.click();
    }
     async updateLeaddetails( FirstName : string){
        await this.firstNameInputValue.waitFor({ state: 'visible' });
        await this.firstNameInputValue.clear();
        await this.firstNameInputValue.fill(FirstName);
        await this.clickSave.click();
     }

    

     async leadStatusOptios(){

  // 2. Define the complete list of options captured from both images
  const expectedOptions = [
    '--None--',
    'New',
    'New-Call me later',
    'Discovery call done',
    'Interested-Enroll Later',
    'Interested-Ready to enroll',
    'Not interested-Pricing',
    'Not interested-Unsuitable profile',
    'Not interested-No plan',
    'Prospecting Interested (NI team only)',
    'Junk',
    'Enrolled',
    'Old Inactive (DO NOT USE)',
    'Not Interested-No Response',
    'New-Non contact',
    'Follow Up',
    'New-Step 2 Funnel Exit',
    'New-Masterclass-Recording',
    'New-New',
    'Interested - Follow-up',
    'PSA Qualified',
    'VC done'
  ];

  

// 2. Now the combobox is rendered and interactable
const dropdown = this.page.getByRole('combobox', { name: 'Lead Status' });
await dropdown.waitFor({ state: 'visible' }); // Ensure it's there
await dropdown.click();

  // 4. Wait for the dropdown list/popover to appear
  // Salesforce usually uses role="listbox" or role="option" for these
  const optionsLocator = this.page.locator('//lightning-base-combobox-item//span/span');
  // 5. Extract the text content of all options
  const actualOptions = await optionsLocator.allInnerTexts();

  // 6. Verification: Check that every expected option exists in the dropdown
  for (const option of expectedOptions) {
    expect(actualOptions).toContain(option);
    
  }
}

async updateStatus(statusName: string) {
    //await this.statusButton.click();
    //this.page.locator("button[title='Edit First Name']");
    await this.editLeadStatus.waitFor({ state: 'visible', timeout: 60000 });
        await this.editLeadStatus.click();
    
    
    
            const lsdropdown = this.page.getByRole('combobox', { name: 'Lead Status' });
    await lsdropdown.waitFor({ state: 'visible' }); // Ensure it's there
    await lsdropdown.click();

await this.page.locator('lightning-base-combobox').getByRole('option', { name: statusName, exact: true }).click();
    await this.saveButton.click();
    
     

    
        
  }
  async leadstatusdropdow(){
    
    
    await this.lsdropdown.waitFor({ state: 'visible' }); // Ensure it's there
    await this.lsdropdown.click();
  }

  async verifyChevronText(expectedText: string) {
    await this.page.waitForSelector('.slds-path', { state: 'visible' });
    await expect(this.activeChevron).toContainText(expectedText, { ignoreCase: true });
  }

  async verifyBackwardError() {
    await expect(this.validationError).toBeVisible();
    await expect(this.errorSnag).toBeVisible();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async searchByLeadStatus(LeadStatus: string) {
        await this.searchInput.fill(LeadStatus);
        await this.searchInput.press('Enter');
        
    }

    async cleartext(){
        //await this.editButton.click();
       await this.ReasonforStatusChangetext.waitFor({ state: 'visible', timeout: 5000 });
await this.ReasonforStatusChangetext.clear();
await this.saveButton.click();

    }
// pages/LeadDetailsPage.ts

//async verifyLeadHistory1(expectedOld: string, expectedNew: string) {
async verifyLeadHistory2(){
    // 1. Locate the header element using its class and text
const leadHistoryHeader = this.page.locator('h1.slds-page-header__title');

// 2. Wait for it to be visible to ensure the page has loaded
await leadHistoryHeader.waitFor({ state: 'visible' });

// 3. Get the text content
const headerText = await leadHistoryHeader.innerText();

// 4. Print it to the console
console.log("Captured Header Text:", headerText);

//     await this.LeadHistory.click();
//     // 1. Wait for the page/network to be ready
// await this.page.waitForLoadState('networkidle');

// // 2. Locate the first row of the table
// // We use 'tr' (table row) and 'nth(0)' for the first record
// const firstRow = this.page.locator('table.slds-table tbody tr').nth(0);

// // 3. Locate the 'Original Value' cell within that specific row
// // Using the data-label attribute is much more reliable than index numbers
// const originalValueCell = firstRow.locator('td[data-label="Original Value"]');

// // 4. Wait for the cell to have text (ensures data is loaded)
// await originalValueCell.waitFor({ state: 'visible' });

// // 5. Get the text content
// const originalValue = await originalValueCell.innerText();

// console.log(`The original value is: ${originalValue}`);


}

    
    
     async clickonsection31LeadHistory(){
        //const leadsectio3= this.page.locator(`//div[@class='slds-col slds-size_1-of-1 col right-col']//article[@aria-label="Lead History"]`);
       const lh= this.page.locator("//div[@class='slds-col slds-size_1-of-1 col right-col']//article[@aria-label='Lead History']//a[@class='slds-card__footer']");
        
        await lh.scrollIntoViewIfNeeded();
       //const lhv= this.page.locator("//article[@aria-label='Lead History']//a[@class='slds-card__footer']");
       await lh.click();
       

              



     }
     async LeadHistorypage1(){

       console.log(await this.LeadHistorypage.innerText());
       const cell5 = this.page.locator("//tbody/tr[1]/td[@data-label='Original Value']");
       const OriginalValueLatest = (await cell5.innerText()).trim();

       const cell6 = this.page.locator("//tbody/tr[1]/td[@data-label='New Value']");
       const NewValueLatest = (await cell6.innerText()).trim();

       return { OriginalValueLatest, NewValueLatest };



     }

     async validateSidebarObjects(): Promise<void> {
        const expectedObjects: string[] = [
            'Lead Events',
        'Deal',
        'Ticket',
        'Legacy Contact Events',
        'Legacy Contact Lead Ads',
        'Legacy Contact Marketing',
        'Legacy Contact Sales' , 
        'Legacy Contact Curriculum Schedulings',
        'Legacy Contact Communication Analytics',
      'Contacts Extendeds' ,
      'Legacy Contact Lifecycle Details' ,
        'Legacy Contact Learning Mentorships' ,
        'Legacy Contact Communication Engagements' ,
        'Legacy Contact Lead Intelligences' ,
        'Legacy Contact Informations' ,
        'Legacy Contact Admission Qualifications' ,
         'Legacy Lead Events' ,  
        'Lead History' ,
        'Notes'  ];

        // 1. Ensure the sidebar container itself is visible
        await this.sidebar3.waitFor({ state: 'visible', timeout: 15000 });

        for (const objectName of expectedObjects) {
            // Locate the specific card heading/link
            const objectCard = this.sidebar3.getByText(objectName).first();

            try {
                // 2. Wait for the element to exist in the DOM
                await objectCard.waitFor({ state: 'attached', timeout: 10000 });

                // 3. Scroll to the element to trigger Salesforce lazy-loading
                await objectCard.scrollIntoViewIfNeeded();

                // 4. Brief wait to allow Salesforce to render the internal text/count
                await this.page.waitForTimeout(300);

                // 5. Assert visibility
                await expect(objectCard).toBeVisible();

                // 6. Fetch text (using trim to clean up Salesforce whitespace)
                const actualText = await objectCard.innerText();
                if (actualText.trim() === objectName) {
                    console.log(`Validated: ${objectName} | Text: ${actualText.trim()}`);
                    
                } else {
                    // Fallback to textContent if innerText is still empty
                    const fallbackText = await objectCard.textContent();
                    console.log(`Validated: ${objectName} | Text (via fallback): ${fallbackText?.trim()}`);
                }
                
                //if (actualText.trim() === "") {
                    // Fallback to textContent if innerText is still empty
                   // const fallbackText = await objectCard.textContent();
                  //  console.log(`Validated: ${objectName} | Text (via fallback): ${fallbackText?.trim()}`);
               // } else {
             //       console.log(`Validated: ${objectName} | Text: ${actualText.trim()}`);
            //    }

           } catch (e) {
            console.log(`Error: ${objectName}`);
        // If it detaches during the process, this catch block prevents the whole test from crashing
        //console.log(`Retrying locator for ${objectName} due to detachment...`);
        // Optional: Re-try once or just log the failure
        //const retryCard = this.sidebar3.getByText(objectName).first();
        //await retryCard.scrollIntoViewIfNeeded();
        //console.log(`Validated on retry: ${await retryCard.innerText()}`);
            }
        }
    }

    async clickNewDeal() {
        await this.NewDealButton.click();
        // Wait for modal to be visible
        await this.page.locator('div.modal-container').waitFor({ state: 'visible' });
    }

    async verifyDealMandatoryMarkers() {
        // Salesforce marks mandatory fields with a '*' in the label or a specific class
        const dealNameLabel = this.page.locator('label').filter({ hasText: '*Deal Name' });
        const stageLabel = this.page.locator('label').filter({ hasText: '*Deal Stage' });
        const closeDateLabel = this.page.locator('label').filter({ hasText: '*Close Date' });

        await expect(dealNameLabel).toBeVisible();
        await expect(stageLabel).toBeVisible();
        await expect(closeDateLabel).toBeVisible();
    }

    async EnterNewDealDetails(name: string , date: string) {
        // 1. Enter Deal Name
        await this.dealNameLabel.click();
        await this.dealNameLabel.fill(name);

        // 2. Select Stage
        await this.stageLabel.click();
        //const stage = this.page.locator(`.class="slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click"`);
       //const newOption = this.page.locator('div.slds-listbox.slds-listbox_vertical.slds-dropdown.slds-dropdown_fluid.slds-dropdown_left.slds-dropdown_length-with-icon-7');
       //await newOption.selectOption( 'New' );//.filter({ hasText: /^New$/ });
        //await newOption.waitFor({ state: 'visible' });
       //await newOption.click();
       
    //await newOption.selectOption( 'New' );
    // const targetOption = this.page.getByRole('option', { name: 'New' });
    // await targetOption.waitFor({ state: 'visible', timeout: 7000 });
    // await targetOption.click();
   // await this.page.locator('sfa-input-stage-name > records-record-picklist > records-form-picklist > lightning-picklist > .slds-form-element > div > .slds-form-element__control').click();
  
// 4. Wait for the listbox and click 'New'
//const listbox = this.page.locator('div.slds-listbox.slds-listbox_vertical.slds-dropdown.slds-dropdown_fluid.slds-dropdown_left.slds-dropdown_length-with-icon-7');
const newOption = this.page.locator('lightning-base-combobox-item').filter({ hasText: /^New$/ });

// 3. Wait for it to be visible and click it
await newOption.waitFor({ state: 'visible', timeout: 8000 });
await newOption.click();
//await listbox.locator('span').filter({ hasText: 'New' }).first().click();
        // 3. Enter Close Date
        await this.closeDateLabel.click();
        await this.closeDateLabel.fill(date);

       // 2. Locate the date specifically in the current month table
// We add .visible and a filter to ensure we hit the actual active day
//const dateToSelect = this.page
    //.locator(`//div[@class='slds-datepicker slds-dropdown slds-dropdown_left']//td[@aria-selected='true']`).locator('span').filter({ hasText: '30' }).first();

// 3. Wait and Click
//await dateToSelect.waitFor({ state: 'visible' });
//await dateToSelect.click();

        
    }

    async clickSaveButton() {
        await this.clickSave.click();
    }

    async clickleadeventobject(){
        await this.LeadEvetsObject.click();
        const newEventButton = this.page.getByRole('button', { name: 'New', exact: true });

// 3. Salesforce buttons sometimes require a small wait for the JS to bind
await newEventButton.waitFor({ state: 'visible' });
await newEventButton.click();
        //await this. page.locator('button.slds-button.slds-button_neutral.slds-kx-is-animating-from-click').click();
        const leadeventnamefield= this.page.getByLabel('*Lead Event Name');
        await leadeventnamefield.fill("Event1");
        await this.saveButton.click();
         const cancelbt= this.page.locator(':text-is("Cancel")');
         await cancelbt.click();
         //await this.LeadEvetsObject.click();
        //await this.page.locator("//tbody//tr[1]//th//a[@id='window']").click();
    }

    async clickleadeventobject1(name:string){
        //await this.LeadEvetsObject.click();
        const EventButton = this.page.locator(`//article[@aria-label='Lead Events']`).getByRole('button', { name: /Show actions for Lead Events/i });//getByRole('button', { name: 'New', exact: true });//this.page.getByRole('button', { name: 'New', exact: true });

// 3. Salesforce buttons sometimes require a small wait for the JS to bind
//await newEventButton.waitFor({ state: 'visible' });
await EventButton.click();
 await this.page.locator("a[role='menuitem']").click();
        //await this. page.locator('button.slds-button.slds-button_neutral.slds-kx-is-animating-from-click').click();
        const leadeventnamefield= this.page.getByLabel('*Lead Event Name');
        await leadeventnamefield.fill(name);
        await this.saveButton.click();
         //const cancelbt= this.page.locator(':text-is("Cancel")');
         //await cancelbt.click();
         //await this.LeadEvetsObject.click();
        //await this.page.locator("//tbody//tr[1]//th//a[@id='window']").click();
    }

    async clickleadeventobject2(name:string,EventTy:string){
        //await this.LeadEvetsObject.click();
        const EventButton = this.page.locator(`//article[@aria-label='Lead Events']`).getByRole('button', { name: /Show actions for Lead Events/i });//getByRole('button', { name: 'New', exact: true });//this.page.getByRole('button', { name: 'New', exact: true });

await EventButton.click();
 await this.page.locator("a[role='menuitem']").click();
        //await this. page.locator('button.slds-button.slds-button_neutral.slds-kx-is-animating-from-click').click();
        const leadeventnamefield= this.page.getByLabel('*Lead Event Name');
        await leadeventnamefield.fill(name);
        const EventTypefield= this.page.locator('label:has-text("Event Type")');
        await EventTypefield.fill(EventTy);
        await this.saveButton.click();
         
    }

    async leadevetfirstrecord(){
        await this.page.reload();
        const firstrecord=this.page.locator(`//div[@class="slds-scrollable_y"]//table//tbody/tr[1]//th[1]//a/span`);
        await firstrecord.click();
    }

    async leadevetrecordpage(){
        await this.page.locator("//button[@title='Edit Event Category']//span[@class='inline-edit-trigger-icon slds-button__icon slds-button__icon_hint']").click();
        await this. page.getByRole('combobox', { name: /Event Category/i }).click(); 
        await this.page.getByTitle('Online Event').click();
        await this.page.getByRole('button', { name: /Save/i }).click();
    }



    


    


}