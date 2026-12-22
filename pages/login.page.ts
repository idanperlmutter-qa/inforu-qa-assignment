import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async enterCredentials(username: string, password: string): Promise<void> {
    await this.page.getByPlaceholder('Username', { exact: true }).fill(username);
    await this.page.getByPlaceholder('Password', { exact: true }).fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
  }
}
