import { type Page, type Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly addToCartButtons: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByText('Products', { exact: true });
    this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }

  async openCart() {
    await this.cartButton.click();
  }
}