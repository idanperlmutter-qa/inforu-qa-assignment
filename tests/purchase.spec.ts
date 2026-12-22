import { test, expect } from '@playwright/test';
import { standardUser, password } from '../config/test-data';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

test('Purchase the two lowest-priced products', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.enterCredentials(standardUser, password);
  await login.clickLogin();
  await expect(inventory.heading).toBeVisible();
  await expect(inventory.heading).toHaveText('Products');

  await inventory.sortByPriceLowToHigh();
  const prices = await inventory.getProductPrices();
  expect(prices.length).toBeGreaterThanOrEqual(2);

  const sortedPrices = prices.slice();
  sortedPrices.sort((a, b) => a - b);
  expect(prices).toEqual(sortedPrices);

  const names = await inventory.getProductNames();
  const selectedProducts = names.slice(0, 2);
  for (const name of selectedProducts) {
    await inventory.addProductToCart(name);
  }

  await expect(inventory.cartBadge).toHaveText('2');
  await inventory.goToCart();
  await expect(cart.itemNames).toHaveCount(2);
  await expect(cart.itemNames).toHaveText(selectedProducts);

  await cart.clickCheckout();
  await checkout.enterCustomerDetails('Alex', 'Taylor', '10001');
  await checkout.clickContinue();
  await checkout.clickFinish();
  await expect(checkout.confirmationMessage).toHaveText('Thank you for your order!');
});
