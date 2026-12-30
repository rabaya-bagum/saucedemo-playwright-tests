import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

const { backpack } = products;

test.describe('Navigation', { tag: '@medium' }, () => {
  test('TC-NAV-01 All Items returns to products', async ({ page, shop, header, cartPage }) => {
    await expect(shop.items).toHaveCount(6);
    await header.openCart();
    await expect(cartPage.checkout).toBeVisible();
    await header.goToAllItems();
    await expect(page).toHaveURL('/inventory.html');
  });

  test('TC-NAV-02 About opens saucelabs.com', async ({ page, shop, header }) => {
    // Replace the external site with a stub so its speed or downtime cannot fail this test.
    await page.route('https://saucelabs.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '<h1>stub</h1>' }));
    await expect(shop.items).toHaveCount(6);
    await header.openAbout();
    await expect(page).toHaveURL('https://saucelabs.com/');
  });

  test('TC-NAV-03 Reset App State empties the cart', async ({ page, shop, header, cartPage }) => {
    await shop.add(backpack.name);
    await expect(header.cartBadge).toHaveText('1');
    await header.resetAppState();
    await expect(header.cartBadge).toBeHidden();
    await page.goto('/cart.html');
    await expect(cartPage.checkout).toBeVisible();
    await expect(cartPage.items).toHaveCount(0);
  });
});

test.describe('Usability', { tag: '@medium' }, () => {
  test('TC-USE-01 key controls have accessible names', async ({ loginPage, shop, header }) => {
    await expect(shop.sort).toHaveAccessibleName('Sort products');
    await expect(header.cartLink).toHaveAccessibleName('Cart, empty');
    await header.logout();
    await expect(loginPage.username).toHaveAccessibleName('Username');
    await expect(loginPage.password).toHaveAccessibleName('Password');
  });

  test.describe('on a phone-sized screen', () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test('TC-USE-02 products page does not scroll sideways', async ({ page, shop }) => {
      await expect(shop.items).toHaveCount(6);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
});
