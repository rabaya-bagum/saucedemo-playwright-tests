import type { Locator, Page } from '@playwright/test';

export class ProductDetailPage {
  readonly name: Locator;
  readonly price: Locator;
  readonly addToCart: Locator;
  readonly back: Locator;

  constructor(private readonly page: Page) {
    // The products page uses the same test IDs for name and price. Only the detail page has a
    // button whose ID is exactly "add-to-cart" or "remove", so use it to identify this page.
    const details = page
      .getByTestId('inventory-item')
      .filter({ has: page.getByTestId(/^(add-to-cart|remove)$/) });
    this.name = details.getByTestId('inventory-item-name');
    this.price = details.getByTestId('inventory-item-price');
    this.addToCart = page.getByTestId('add-to-cart');
    this.back = page.getByTestId('back-to-products');
  }

  async goto(id: number) {
    await this.page.goto(`/inventory-item.html?id=${id}`);
  }
}
