import { expect, type Locator, type Page } from '@playwright/test';

/** Header and side menu, present on every signed-in page. */
export class Header {
  readonly title: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly allItems: Locator;
  readonly about: Locator;
  readonly logoutLink: Locator;
  readonly resetLink: Locator;

  constructor(page: Page) {
    this.title = page.getByTestId('title');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.allItems = page.getByRole('button', { name: 'All Items' });
    this.about = page.getByRole('link', { name: 'About' });
    this.logoutLink = page.getByRole('button', { name: 'Logout' });
    this.resetLink = page.getByRole('button', { name: 'Reset App State' });
  }

  async openCart() {
    await this.cartLink.click();
  }

  /**
   * Opens the menu and chooses an item, as one repeatable action. In WebKit the menu sometimes
   * stays closed, or opens and shuts again by itself (OBS-11), so checking that it is open
   * before clicking is not enough. A menu that never works still fails after 15 seconds.
   */
  private async choose(item: Locator) {
    await expect(async () => {
      if (!(await item.isVisible())) await this.menuButton.click();
      // Long enough for the menu to finish sliding open and for the next page to start loading.
      await item.click({ timeout: 3_000 });
    }).toPass({ timeout: 15_000 });
  }

  async goToAllItems() {
    await this.choose(this.allItems);
  }

  async openAbout() {
    await this.choose(this.about);
  }

  async logout() {
    await this.choose(this.logoutLink);
  }

  async resetAppState() {
    await this.choose(this.resetLink);
  }
}
