import { test as base } from '@playwright/test';
import type { Product } from '../data/products';
import { users } from '../data/users';
import { CartPage } from '../pages/cart.page';
import {
  CheckoutCompletePage,
  CheckoutInfoPage,
  CheckoutOverviewPage,
} from '../pages/checkout.pages';
import { Header } from '../pages/header.component';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';
import { ProductDetailPage } from '../pages/product-detail.page';
import { env } from '../utils/env';

interface Fixtures {
  loginPage: LoginPage;
  header: Header;
  inventoryPage: InventoryPage;
  productPage: ProductDetailPage;
  cartPage: CartPage;
  checkoutInfo: CheckoutInfoPage;
  checkoutOverview: CheckoutOverviewPage;
  checkoutComplete: CheckoutCompletePage;
  /** Products page, already signed in as the standard user with an empty cart. */
  shop: InventoryPage;
  /** Adds products and goes to the checkout information page. */
  startCheckout: (...items: Product[]) => Promise<void>;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  header: async ({ page }, use) => use(new Header(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  productPage: async ({ page }, use) => use(new ProductDetailPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutInfo: async ({ page }, use) => use(new CheckoutInfoPage(page)),
  checkoutOverview: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  checkoutComplete: async ({ page }, use) => use(new CheckoutCompletePage(page)),

  shop: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.goto();
    await loginPage.login(users.standard, env.password);
    await inventoryPage.sort.waitFor();
    await use(inventoryPage);
  },

  startCheckout: async ({ shop, header, cartPage }, use) => {
    await use(async (...items) => {
      for (const item of items) await shop.add(item.name);
      await header.openCart();
      await cartPage.checkout.click();
    });
  },
});

export { expect } from '@playwright/test';
