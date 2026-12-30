import { readFile } from 'node:fs/promises';
import { validCustomer } from '../../src/data/checkout';
import { catalog, products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

const { backpack, bikeLight } = products;

test.describe('Checkout', { tag: '@high' }, () => {
  const requiredFields = [
    { id: '01', field: 'firstName', label: 'First Name' },
    { id: '02', field: 'lastName', label: 'Last Name' },
    { id: '03', field: 'postalCode', label: 'Postal Code' },
  ] as const;
  for (const { id, field, label } of requiredFields) {
    test(`TC-CHK-${id} requires ${label}`, async ({ page, startCheckout, checkoutInfo }) => {
      await startCheckout(backpack);
      await checkoutInfo.submit({ ...validCustomer, [field]: '' });
      await expect(checkoutInfo.error).toHaveText(`Error: ${label} is required`);
      await expect(page).toHaveURL('/checkout-step-one.html');
    });
  }

  // Expected totals are written out, not calculated, so a wrong formula cannot hide a bug.
  const totals = [
    { id: '04', title: 'one product', items: [backpack], subtotal: '$29.99', tax: '$2.40', total: '$32.39' },
    { id: '05', title: 'all products', items: catalog, subtotal: '$129.94', tax: '$10.40', total: '$140.34' },
  ];
  for (const { id, title, items, subtotal, tax, total } of totals) {
    test(`TC-CHK-${id} shows correct totals for ${title}`, async ({ startCheckout, header, checkoutInfo, checkoutOverview }) => {
      await startCheckout(...items);
      await expect(header.cartBadge).toHaveText(String(items.length));
      await checkoutInfo.submit(validCustomer);
      await expect(checkoutOverview.subtotal).toHaveText(`Item total: ${subtotal}`);
      await expect(checkoutOverview.tax).toHaveText(`Tax: ${tax}`);
      await expect(checkoutOverview.total).toHaveText(`Total: ${total}`);
    });
  }

  test('TC-CHK-06 completes an order and empties the cart', async ({ page, startCheckout, header, checkoutInfo, checkoutOverview, checkoutComplete }) => {
    await startCheckout(backpack, bikeLight);
    await checkoutInfo.submit(validCustomer);
    await checkoutOverview.finish.click();
    await expect(page).toHaveURL('/checkout-complete.html');
    await expect(checkoutComplete.heading).toBeVisible();
    await expect(header.cartBadge).toBeHidden();
    await checkoutComplete.backHome.click();
    await expect(page).toHaveURL('/inventory.html');
  });
});

test.describe('Checkout options', { tag: '@medium' }, () => {
  test('TC-CHK-07 cancel on information returns to the cart', async ({ page, startCheckout, header, checkoutInfo }) => {
    await startCheckout(backpack);
    await checkoutInfo.cancel.click();
    await expect(page).toHaveURL('/cart.html');
    await expect(header.cartBadge).toHaveText('1');
  });

  test('TC-CHK-08 cancel on overview returns to products', async ({ page, startCheckout, header, checkoutInfo, checkoutOverview }) => {
    await startCheckout(backpack);
    await checkoutInfo.submit(validCustomer);
    await expect(checkoutOverview.total).toBeVisible();
    await checkoutOverview.cancel.click();
    await expect(page).toHaveURL('/inventory.html');
    await expect(header.cartBadge).toHaveText('1');
  });

  // Checks that a real PDF arrives. Its text is still checked manually (TC-CHK-09).
  test('TC-CHK-09 downloads a PDF receipt', async ({ page, startCheckout, checkoutInfo, checkoutOverview, checkoutComplete }) => {
    await startCheckout(backpack, bikeLight);
    await checkoutInfo.submit(validCustomer);
    await checkoutOverview.finish.click();
    const downloadPromise = page.waitForEvent('download');
    await checkoutComplete.generatePdf.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^swag-labs-order-.+\.pdf$/);
    const file = await readFile(await download.path());
    expect(file.subarray(0, 5).toString()).toBe('%PDF-');
  });
});
