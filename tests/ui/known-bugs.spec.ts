import { products } from '../../src/data/products';
import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';
import { env } from '../../src/utils/env';

// These assertions are expected to fail, so waiting the full 5 seconds only slows the suite.
const expectSoon = expect.configure({ timeout: 2_000 });

/**
 * Each test states the correct behaviour and is expected to fail until the bug is fixed.
 * When a bug is fixed, Playwright reports "expected to fail, but passed": then remove test.fail().
 *
 * test.fail() is called just before the final assertion, not at the top. If the setup
 * breaks for another reason, the test fails for real instead of hiding the problem.
 */
test.describe('Known bugs', { tag: '@known-bug' }, () => {
  test('TC-EXP-05 BUG-01 a non-existent product cannot be added', async ({ shop, header, productPage }) => {
    await expect(shop.items).toHaveCount(6);
    await productPage.goto(99);
    await expect(productPage.back).toBeVisible();
    test.fail(true, 'BUG-01');
    await expectSoon(productPage.addToCart).toBeHidden();
    await expectSoon(header.cartBadge).toBeHidden();
  });

  test('TC-USE-03 BUG-02 the cart link accepts keyboard focus', async ({ shop, header }) => {
    await expect(shop.items).toHaveCount(6);
    await header.cartLink.focus();
    test.fail(true, 'BUG-02');
    await expectSoon(header.cartLink).toBeFocused();
  });

  test('TC-EXP-01 BUG-03 an empty cart cannot be checked out', async ({ shop, header, cartPage }) => {
    await expect(shop.items).toHaveCount(6);
    await header.openCart();
    await expect(cartPage.checkout).toBeVisible();
    test.fail(true, 'BUG-03');
    await expectSoon(cartPage.checkout).toBeDisabled();
  });

  test('TC-EXP-02 BUG-04 spaces do not satisfy required fields', async ({ startCheckout, checkoutInfo }) => {
    await startCheckout(products.backpack);
    await checkoutInfo.submit({ firstName: ' ', lastName: ' ', postalCode: ' ' });
    test.fail(true, 'BUG-04');
    await expectSoon(checkoutInfo.error).toHaveText('Error: First Name is required');
  });

  test('TC-EXP-08 BUG-05 the next user does not see the previous cart', async ({ shop, header, loginPage, inventoryPage }) => {
    await shop.add(products.backpack.name);
    await header.logout();
    await loginPage.login(users.visual, env.password);
    await expect(inventoryPage.items).toHaveCount(6);
    test.fail(true, 'BUG-05');
    await expectSoon(header.cartBadge).toBeHidden();
  });
});
