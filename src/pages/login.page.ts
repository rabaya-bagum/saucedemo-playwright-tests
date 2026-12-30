import type { Locator, Page } from '@playwright/test';
import { fillFields } from '../utils/form';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByRole('textbox', { name: 'Username' });
    // Password inputs have no ARIA role, so the label is the closest user-facing locator.
    this.password = page.getByLabel('Password');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await fillFields([this.username, username], [this.password, password]);
    await this.submit.click();
  }
}
