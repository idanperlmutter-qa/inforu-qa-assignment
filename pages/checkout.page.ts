import type { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly confirmationMessage: Locator;

  constructor(private readonly page: Page) {
    this.confirmationMessage = page.locator('[data-test="complete-header"]');
  }

  async enterCustomerDetails(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.page.getByPlaceholder('First Name', { exact: true }).fill(firstName);
    await this.page.getByPlaceholder('Last Name', { exact: true }).fill(lastName);
    await this.page.getByPlaceholder('Zip/Postal Code', { exact: true }).fill(postalCode);
  }

  async clickContinue(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
  }

  async clickFinish(): Promise<void> {
    await this.page.getByRole('button', { name: 'Finish', exact: true }).click();
  }
}
