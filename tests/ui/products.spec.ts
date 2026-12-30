import { catalog } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';
import type { SortOption } from '../../src/pages/inventory.page';
import { formatPrice } from '../../src/utils/money';

const names = catalog.map((p) => p.name);
const prices = catalog.map((p) => p.price);

test.describe('Products', () => {
  test('TC-PROD-01 lists all products', { tag: '@high' }, async ({ shop }) => {
    await expect(shop.names).toHaveText(names);
    await expect(shop.prices).toHaveText(prices.map(formatPrice));
    await expect(shop.descriptions).toHaveText(names.map(() => /\S/));
  });

  for (const product of catalog) {
    test(`TC-PROD-02 opens the matching detail page: ${product.name}`, { tag: '@medium' }, async ({ page, shop, productPage }) => {
      await shop.openProduct(product.name);
      await expect(page).toHaveURL(/inventory-item\.html\?id=\d+$/);
      await expect(productPage.name).toHaveText(product.name);
      await expect(productPage.price).toHaveText(formatPrice(product.price));
      await productPage.back.click();
      await expect(page).toHaveURL('/inventory.html');
    });
  }

  test('TC-PROD-03 each product has its own loaded image', { tag: '@medium' }, async ({ shop }) => {
    await expect(shop.images).toHaveCount(catalog.length);
    for (const [i, name] of names.entries()) {
      await expect(shop.images.nth(i)).toHaveAttribute('alt', name);
      await expect(shop.images.nth(i)).not.toHaveJSProperty('naturalWidth', 0);
    }
    const sources = await shop.images.evaluateAll((imgs) => imgs.map((img) => img.getAttribute('src')));
    expect(new Set(sources).size).toBe(catalog.length);
  });
});

test.describe('Sorting', { tag: '@medium' }, () => {
  test('TC-SORT-01 defaults to Name (A to Z)', async ({ shop }) => {
    await expect(shop.sort).toHaveValue('az');
    await expect(shop.names).toHaveText(names);
  });

  test('TC-SORT-02 sorts by Name (Z to A)', async ({ shop }) => {
    await shop.sortBy('Name (Z to A)');
    await expect(shop.names).toHaveText(names.toReversed());
  });

  const byPrice: { id: string; option: SortOption; expected: number[] }[] = [
    { id: '03', option: 'Price (low to high)', expected: prices.toSorted((a, b) => a - b) },
    { id: '04', option: 'Price (high to low)', expected: prices.toSorted((a, b) => b - a) },
  ];
  for (const { id, option, expected } of byPrice) {
    test(`TC-SORT-${id} sorts by ${option}`, async ({ shop }) => {
      await shop.sortBy(option);
      await expect(shop.prices).toHaveText(expected.map(formatPrice));
    });
  }
});
