import { Page, Locator } from '@playwright/test';

export class EventPage {
    readonly page: Page;
    readonly leadEventNameInput: Locator;
    readonly eventTypeDropdown: Locator;
    readonly eventDayDropdown: Locator;
    readonly eventCategoryInput: Locator;
    readonly eventDurationInput: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        this.page = page;
        // Adjust these selectors to match your actual HTML elements
        this.leadEventNameInput = page.locator('#lead-event-name');
        this.eventTypeDropdown = page.locator('select#event-type');
        this.eventDayDropdown = page.locator('select#event-day');
        this.eventCategoryInput = page.locator('#event-category');
        this.eventDurationInput = page.locator('#event-duration');
        this.submitButton = page.locator('button[type="submit"]');
    }

    async navigateTo() {
        await this.page.goto('/events'); // Update with your actual URL
    }

    async fillEventDetails(eventData: {
        LeadEventName: string;
        EventType: string;
        EventDay: string;
        EventCategory: string;
        EventDuration: string | number;
    }) {
        await this.leadEventNameInput.fill(eventData.LeadEventName);
        await this.eventTypeDropdown.selectOption({ label: eventData.EventType });
        await this.eventDayDropdown.selectOption({ label: eventData.EventDay });
        await this.eventCategoryInput.fill(eventData.EventCategory);
        await this.eventDurationInput.fill(eventData.EventDuration.toString());
    }

    async submitForm() {
        await this.submitButton.click();
    }
}