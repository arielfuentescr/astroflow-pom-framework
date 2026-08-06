import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RequestQuotePage } from '../pages/RequestQuotePage';
import { validQuoteRequest } from '../test-data/quoteFormData';
import { uniqueEmail } from '../utils/testHelpers';

test.describe('AstroFlow - Request a Quote', () => {
  test('submits the quote form with all required fields and shows a success confirmation @smoke', async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const quotePage = new RequestQuotePage(page);

    // 1. Go to https://astroflow.wingflows.com/
    await test.step('Navigate to the homepage', async () => {
      await homePage.open();
      await expect(page).toHaveURL('https://astroflow.wingflows.com/');
    });

    // 2. Go to "Request a Quote"
    await test.step('Navigate to Request a Quote', async () => {
      await homePage.goToRequestQuote();
      await expect(page).toHaveURL(/\/rfq$/);
    });

    // 3. Complete the form, required fields
    await test.step('Fill out the required fields', async () => {
      await quotePage.fillRequiredFields({
        ...validQuoteRequest,
        email: uniqueEmail(),
      });
    });

    await test.step('Submit and validate the confirmation dialog', async () => {
      const dialogMessage = await quotePage.submitAndCaptureDialog();
      expect(dialogMessage).toMatch(/thank you for your request/i);
      expect(dialogMessage).toMatch(/24 hours/i);
    });
  });

  test('does not submit when required fields are left blank', async ({ page }) => {
    const quotePage = new RequestQuotePage(page);

    await quotePage.open();
    await quotePage.submitButton.click();


    const dialog = await quotePage.waitForOptionalDialog();
    expect(dialog).toBeNull();


    await expect(quotePage.firstNameInput).toBeFocused();
  });
});