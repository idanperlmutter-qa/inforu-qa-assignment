import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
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
