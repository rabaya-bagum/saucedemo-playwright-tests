import type { Locator, Page } from '@playwright/test';
import { ProductList } from './product-list.component';

export class CartPage extends ProductList {
  readonly checkout: Locator;
  readonly continueShopping: Locator;

  constructor(page: Page) {
    super(page);
    this.checkout = page.getByRole('button', { name: 'Checkout' });
    this.continueShopping = page.getByRole('button', { name: 'Continue Shopping' });
  }
}
