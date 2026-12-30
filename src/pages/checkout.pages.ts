import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../data/checkout';
import { fillFields } from '../utils/form';

export class CheckoutInfoPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly cancel: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancel = page.getByTestId('cancel');
    this.error = page.getByTestId('error');
  }

  async submit(customer: Customer) {
    await fillFields(
      [this.firstName, customer.firstName],
      [this.lastName, customer.lastName],
      [this.postalCode, customer.postalCode],
    );
    await this.continueButton.click();
  }
}

export class CheckoutOverviewPage {
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finish: Locator;
  readonly cancel: Locator;

  constructor(page: Page) {
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finish = page.getByRole('button', { name: 'Finish' });
    this.cancel = page.getByTestId('cancel');
  }
}

export class CheckoutCompletePage {
  readonly heading: Locator;
  readonly backHome: Locator;
  readonly generatePdf: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.backHome = page.getByTestId('back-to-products');
    this.generatePdf = page.getByRole('button', { name: 'Generate PDF order' });
  }
}
