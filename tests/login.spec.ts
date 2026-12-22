import { test, expect } from '@playwright/test';
import { loginFailures, password, standardUser } from '../config/test-data';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

test.describe.configure({ mode: 'parallel' });

test('Valid login displays the Products heading', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);

  await login.goto();
  await login.enterCredentials(standardUser, password);
  await login.clickLogin();

  await expect(inventory.heading).toBeVisible();
  await expect(inventory.heading).toHaveText('Products');
});

for (const loginCase of loginFailures) {
  test(loginCase.title, async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.enterCredentials(loginCase.username, password);
    await login.clickLogin();

    await expect(login.errorMessage).toBeVisible();
    await expect(login.errorMessage).toHaveText(loginCase.expectedError);
  });
}
