import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Cart and checkout', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('add a product to the cart', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addFirstProductToCart();
    await expect(inventory.cartButton).toHaveAccessibleName('Cart, 1 items');
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
  });

  test('complete a checkout', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const checkout = new CheckoutPage(page);
    await inventory.addFirstProductToCart();
    await inventory.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    await checkout.checkoutButton.click();
    await checkout.fillDetails('Test', 'User', '110001');
    await expect(page.getByText('Total: $32.39', { exact: true })).toBeVisible();
    await checkout.finishButton.click();
    await expect(checkout.successHeading).toBeVisible();
  });
});