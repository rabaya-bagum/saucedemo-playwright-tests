import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';
import { env } from '../../src/utils/env';

const noMatch = 'Epic sadface: Username and password do not match any user in this service';

test.describe('Login', { tag: '@high' }, () => {
  test('TC-LOGIN-01 valid user signs in with the button', async ({ page, loginPage, header }) => {
    await loginPage.goto();
    await loginPage.login(users.standard, env.password);
    await expect(page).toHaveURL('/inventory.html');
    await expect(header.title).toHaveText('Products');
  });

  test('TC-LOGIN-02 valid user signs in with Enter', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.username.fill(users.standard);
    await loginPage.password.fill(env.password);
    await loginPage.password.press('Enter');
    await expect(page).toHaveURL('/inventory.html');
  });

  const rejected = [
    { id: '03', title: 'locked-out user', username: users.lockedOut, error: 'Epic sadface: Sorry, this user has been locked out.' },
    { id: '06', title: 'empty username', username: '', error: 'Epic sadface: Username is required' },
    { id: '07', title: 'empty password', username: users.standard, password: '', error: 'Epic sadface: Password is required' },
    { id: '08', title: 'wrong password', username: users.standard, password: 'wrong', error: noMatch },
    { id: '09', title: 'username in capitals', username: users.standard.toUpperCase(), error: noMatch },
    { id: '10', title: 'username with spaces around it', username: ` ${users.standard} `, error: noMatch },
  ];
  for (const { id, title, username, password, error } of rejected) {
    test(`TC-LOGIN-${id} rejects ${title}`, async ({ page, loginPage }) => {
      await loginPage.goto();
      await loginPage.login(username, password ?? env.password);
      await expect(loginPage.error).toHaveText(error);
      await expect(page).toHaveURL('/');
    });
  }

  for (const path of [
    '/inventory.html',
    '/cart.html',
    '/checkout-step-one.html',
    '/checkout-step-two.html',
    '/checkout-complete.html',
    '/inventory-item.html',
  ]) {
    test(`TC-LOGIN-04 signed-out visitor cannot open ${path}`, async ({ page, loginPage }) => {
      await page.goto(path);
      await expect(loginPage.error).toHaveText(
        `Epic sadface: You can only access '${path}' when you are logged in.`,
      );
      await expect(page).toHaveURL('/');
    });
  }

  test('TC-LOGIN-05 logout ends the session', async ({ page, shop, header, loginPage }) => {
    await expect(shop.items).toHaveCount(6);
    await header.logout();
    await expect(loginPage.submit).toBeVisible();
    await page.goto('/inventory.html');
    await expect(loginPage.error).toContainText("You can only access '/inventory.html'");
  });

  test('TC-LOGIN-12 password is masked', async ({ loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.password).toHaveAttribute('type', 'password');
  });
});
