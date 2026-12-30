import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';
import { formatPrice } from '../../src/utils/money';

const { backpack, bikeLight } = products;

test.describe('Cart', { tag: '@high' }, () => {
  test('TC-CART-01 adding products updates badge and button', async ({ shop, header }) => {
    await shop.add(backpack.name);
    await expect(header.cartBadge).toHaveText('1');
    await expect(shop.removeButton(backpack.name)).toBeVisible();
    await shop.add(bikeLight.name);
    await expect(header.cartBadge).toHaveText('2');
  });

  test('TC-CART-02 adds from the detail page', async ({ shop, productPage, header, cartPage }) => {
    await shop.openProduct(backpack.name);
    await productPage.addToCart.click();
    await expect(header.cartBadge).toHaveText('1');
    await header.openCart();
    await expect(cartPage.names).toHaveText([backpack.name]);
  });

  test('TC-CART-03 removes on the products page', async ({ shop, header }) => {
    await shop.add(backpack.name);
    await shop.add(bikeLight.name);
    await shop.remove(backpack.name);
    await expect(header.cartBadge).toHaveText('1');
    await expect(shop.addButton(backpack.name)).toBeVisible();
  });

  test('TC-CART-04 removes on the cart page', async ({ shop, header, cartPage }) => {
    await shop.add(backpack.name);
    await shop.add(bikeLight.name);
    await header.openCart();
    await cartPage.remove(bikeLight.name);
    await expect(header.cartBadge).toHaveText('1');
    await expect(cartPage.names).toHaveText([backpack.name]);
  });

  test('TC-CART-05 lists added products', async ({ shop, header, cartPage }) => {
    await shop.add(backpack.name);
    await shop.add(bikeLight.name);
    await header.openCart();
    await expect(cartPage.names).toHaveText([backpack.name, bikeLight.name]);
    await expect(cartPage.prices).toHaveText([formatPrice(backpack.price), formatPrice(bikeLight.price)]);
    await expect(cartPage.quantities).toHaveText(['1', '1']);
  });
});

test.describe('Cart state', { tag: '@medium' }, () => {
  test('TC-CART-06 survives a reload', async ({ page, shop, header, cartPage }) => {
    await shop.add(backpack.name);
    await page.reload();
    await expect(header.cartBadge).toHaveText('1');
    await header.openCart();
    await expect(cartPage.names).toHaveText([backpack.name]);
  });

  test('TC-CART-07 is kept by Continue Shopping', async ({ page, shop, header, cartPage }) => {
    await shop.add(backpack.name);
    await header.openCart();
    await cartPage.continueShopping.click();
    await expect(page).toHaveURL('/inventory.html');
    await expect(header.cartBadge).toHaveText('1');
  });

  test('TC-CART-08 hides the badge when empty', async ({ shop, header }) => {
    await expect(shop.addButton(backpack.name)).toBeVisible();
    await expect(header.cartBadge).toBeHidden();
    await shop.add(backpack.name);
    await expect(header.cartBadge).toBeVisible();
    await shop.remove(backpack.name);
    await expect(header.cartBadge).toBeHidden();
  });
});
