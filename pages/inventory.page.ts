import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  private readonly page: Page;
  readonly heading: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async sortByPriceLowToHigh(): Promise<void> {
    await this.page
      .locator('[data-test="product-sort-container"]')
      .selectOption({ label: 'Price (low to high)' });
  }

  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.page
      .locator('[data-test="inventory-item-price"]')
      .allInnerTexts();
    const prices: number[] = [];

    for (const priceText of priceTexts) {
      const amount = priceText.replace('$', '');
      const price = Number(amount);
      prices.push(price);
    }

    return prices;
  }

  async getProductNames(): Promise<string[]> {
    return this.page.locator('[data-test="inventory-item-name"]').allInnerTexts();
  }

  async addProductToCart(name: string): Promise<void> {
    const product = this.page.locator('[data-test="inventory-item"]').filter({
      has: this.page.getByText(name, { exact: true }),
    });
    await product.getByRole('button', { name: 'Add to cart', exact: true }).click();
  }

  async goToCart(): Promise<void> {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }
}
