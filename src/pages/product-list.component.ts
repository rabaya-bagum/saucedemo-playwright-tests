import type { Locator, Page } from '@playwright/test';

/** Rows of products. The site uses the same markup for products, cart, and overview. */
export class ProductList {
  readonly items: Locator;
  readonly names: Locator;
  readonly descriptions: Locator;
  readonly prices: Locator;
  readonly quantities: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
    this.descriptions = page.getByTestId('inventory-item-desc');
    this.prices = page.getByTestId('inventory-item-price');
    this.quantities = page.getByTestId('item-quantity');
  }

  item(name: string) {
    return this.items.filter({
      has: this.names.and(this.page.getByText(name, { exact: true })),
    });
  }

  addButton(name: string) {
    return this.item(name).getByRole('button', { name: 'Add to cart' });
  }

  removeButton(name: string) {
    return this.item(name).getByRole('button', { name: 'Remove' });
  }

  async add(name: string) {
    await this.addButton(name).click();
  }

  async remove(name: string) {
    await this.removeButton(name).click();
  }
}
