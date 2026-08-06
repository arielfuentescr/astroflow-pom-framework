import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HomePage
 * https://astroflow.wingflows.com/
 */
export class HomePage extends BasePage {
  // Header nav link (there is also a hero "Request a Quote" CTA - both route to /rfq)
  readonly requestQuoteNavLink: Locator;
  readonly requestQuoteHeroButton: Locator;

  constructor(page: Page) {
    super(page);
    this.requestQuoteNavLink = page.getByRole('link', { name: 'Request Quote', exact: true });
    this.requestQuoteHeroButton = page.getByRole('link', { name: 'Request a Quote', exact: true }).first();
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.waitForPageLoad();
  }

  /** Step 2 of the test case: navigate to "Request a Quote" */
  async goToRequestQuote(): Promise<void> {
    await this.requestQuoteHeroButton.click();
  }
}
