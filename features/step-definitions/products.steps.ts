/**
 * Products Step Definitions
 * Maps Gherkin steps for product-related scenarios
 */

import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ProductsPage } from '../../pages/products-page';
import { CartPage } from '../../pages/cart-page';

When('I add {string} to the cart', async function (this: any, productName: string) {
  const page = this.page;
  const productsPage = new ProductsPage(page);
  await productsPage.addToCart(productName);
});

Then('I should see multiple products displayed', async function (this: any) {
  const page = this.page;
  const productsPage = new ProductsPage(page);
  const productCount = await productsPage.getProductCount();
  expect(productCount).toBeGreaterThan(0);
});

Then('the cart badge should show {string} item', async function (this: any, expectedCount: string) {
  const page = this.page;
  const cartBadge = page.locator('.shopping_cart_badge');
  const badgeText = await cartBadge.textContent();
  expect(badgeText).toBe(expectedCount);
});

Then('I should see the products page title', async function (this: any) {
  const page = this.page;
  const productsPage = new ProductsPage(page);
  const isDisplayed = await productsPage.isDisplayed();
  expect(isDisplayed).toBe(true);
});
