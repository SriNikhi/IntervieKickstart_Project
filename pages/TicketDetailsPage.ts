import { Page, Locator } from '@playwright/test';

export class TicketPage {
    readonly page: Page;
    readonly ticketInfoSection: Locator;

    constructor(page: Page) {
        this.page = page;
        // This is the main container for the left-side properties
        this.ticketInfoSection = page.locator("//flexipage-component2[@data-component-id='flexipage_fieldSection']");
    }

    /**
     * Finds the container for a specific field based on its label
     * @param label The exact text of the field label (e.g., 'SLA status')
     */
    getFieldContainer(label: string): Locator {
        return this.page.locator('div[data-selenium-test="property-list-item"]', { hasText: label });
    }

    /**
     * Gets the value text for a specific field
     */
    getFieldValue(label: string): Locator {
        return this.getFieldContainer(label).locator('[data-selenium-test="property-input"]');
    }

    /**
     * Gets the edit (pencil) icon for a specific field
     */
    getFieldEditButton(label: string): Locator {
        return this.getFieldContainer(label).locator('button[aria-label*="Edit"]');
    }
}