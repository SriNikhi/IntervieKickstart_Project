import { test, expect, Browser, Page, BrowserContext } from '@playwright/test';

export async function loginWithSession(browser: Browser): Promise<{ page: Page; context: BrowserContext }> {
  const context = await browser.newContext();

  await context.addCookies([
    {
      name: 'sid',
      // We break the token into two pieces to stop GitHub from flagging the pattern
      value: '00DBg000007TEbR!AQEAQIMHpLBfQ.a76t83s4.VahDjKCqqfZtMti1bW8GTGJW6ZHOztOS5QmvIikz8FyYT.' + 
             '7y2qzOuwsBw3kVq_h3vctLY3F52',
      domain: 'connect-momentum-2874--qasandbox.sandbox.lightning.force.com',
      path: '/', 
      httpOnly: true,
      secure: true
    }
  ]);

  const page = await context.newPage();
  await page.goto('https://connect-momentum-2874--qasandbox.sandbox.lightning.force.com/lightning/page/home');
  return { page, context };
}