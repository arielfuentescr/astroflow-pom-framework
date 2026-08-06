import { Page, Locator, Dialog, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export interface QuoteFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  industry: string;         
  services: string[];      
  timeline: string;         
  monthlyVolume?: string;    
  projectDetails: string;
}

/**
 * RequestQuotePage
 * https://astroflow.wingflows.com/rfq
 */
export class RequestQuotePage extends BasePage {
  // Contact Information
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;

  // Company Information
  readonly companyNameInput: Locator;
  readonly industrySelect: Locator;

  // Service Requirements
  readonly timelineSelect: Locator;
  readonly monthlyVolumeInput: Locator;
  readonly projectDetailsTextarea: Locator;

  // Actions
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);

    this.firstNameInput = page.getByLabel(/First Name/i);
    this.lastNameInput = page.getByLabel(/Last Name/i);
    this.emailInput = page.getByLabel(/Email Address/i);
    this.phoneInput = page.getByLabel(/Phone Number/i);

    this.companyNameInput = page.getByLabel(/Company Name/i);
    this.industrySelect = page.getByLabel(/^Industry/i);

    this.timelineSelect = page.getByLabel(/^Timeline/i);
    this.monthlyVolumeInput = page.getByLabel(/Estimated Monthly Volume/i);
    this.projectDetailsTextarea = page.getByLabel(/Project Details/i);

    this.submitButton = page.getByRole('button', { name: /Submit Request/i });
  }

  async open(): Promise<void> {
    await this.goto('/rfq');
    await this.waitForPageLoad();
    await this.page.waitForLoadState('networkidle');
  }

  /** Ticks one or more "Services Needed" checkboxes by their visible label */
  private checkboxFor(label: string): Locator {
    return this.page.getByRole('checkbox', { name: new RegExp(label, 'i') });
  }

  
  async selectServices(services: string[]): Promise<void> {
    for (const service of services) {
      const checkbox = this.checkboxFor(service);
      await checkbox.scrollIntoViewIfNeeded();

      await expect(async () => {
        const isChecked = (await checkbox.getAttribute('aria-checked')) === 'true';
        if (!isChecked) {
          await checkbox.click();
        }
        await expect(checkbox).toHaveAttribute('aria-checked', 'true', { timeout: 1_000 });
      }).toPass({ timeout: 10_000 });
    }
  }

 async fillRequiredFields(data: QuoteFormData): Promise<void> {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);
    await this.phoneInput.fill(data.phone);

    await this.companyNameInput.fill(data.companyName);
    await this.industrySelect.selectOption({ label: data.industry });

    await this.selectServices(data.services);
    await this.timelineSelect.selectOption({ label: data.timeline });

    if (data.monthlyVolume) {
      await this.monthlyVolumeInput.fill(data.monthlyVolume);
    }

    await this.projectDetailsTextarea.fill(data.projectDetails);
  }


  async submitAndCaptureDialog(timeoutMs = 10_000): Promise<string> {
    const dialogCaptured = new Promise<string>((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error(`No confirmation dialog appeared within ${timeoutMs}ms`)),
        timeoutMs,
      );

      this.page.once('dialog', async (dialog) => {
        clearTimeout(timer);
        const message = dialog.message();
        await dialog.accept(); // accepting here is what unblocks click() below
        resolve(message);
      });
    });

    await this.submitButton.click();
    return dialogCaptured;
  }


  async waitForOptionalDialog(timeoutMs = 1_500): Promise<Dialog | null> {
    return this.page.waitForEvent('dialog', { timeout: timeoutMs }).catch(() => null);
  }
}