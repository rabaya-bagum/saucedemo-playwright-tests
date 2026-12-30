import type { Locator, Page } from '@playwright/test';
import { ProductList } from './product-list.component';

export type SortOption =
  | 'Name (A to Z)'
  | 'Name (Z to A)'
  | 'Price (low to high)'
  | 'Price (high to low)';

export class InventoryPage extends ProductList {
  readonly sort: Locator;
  readonly images: Locator;

  constructor(page: Page) {
    super(page);
    this.sort = page.getByRole('combobox', { name: 'Sort products' });
    this.images = this.items.locator('img');
  }

  async sortBy(option: SortOption) {
    await this.sort.selectOption({ label: option });
  }

  async openProduct(name: string) {
    await this.item(name).getByTestId('inventory-item-name').click();
  }
}
