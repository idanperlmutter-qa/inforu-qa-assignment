import type { Locator, Page } from '@playwright/test';

export class CartPage {
  private readonly page: Page;
  readonly itemNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
  }

  async clickCheckout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Checkout', exact: true }).click();
  }
}
