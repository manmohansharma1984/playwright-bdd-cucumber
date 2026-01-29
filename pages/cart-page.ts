/**
 * Cart Page Object
 * SauceDemo shopping cart page
 */

import { Page } from '@playwright/test';import { BasePage } from './base-page';

export class CartPage extends BasePage {
  private readonly pageTitle = '.title';
  private readonly checkoutButton = '[data-test="checkout"]';
  private readonly continueShoppingButton = '[data-test="continue-shopping"]';
  private readonly cartItem = '.cart_item';
  private readonly removeButton = (productName: string) => 
    `button[data-test="remove-${productName.toLowerCase().replace(/\s+/g, '-')}"]`;

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify user is on cart page
   */
  async isDisplayed(): Promise<boolean> {
    try {
      const text = await this.getLocator(this.pageTitle).textContent();
      return text?.includes('Your Cart') || false;
    } catch {
      return false;
    }
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    await this.getLocator(this.checkoutButton).click();
  }

  /**
   * Get number of items in cart
   */
  async getItemCount(): Promise<number> {
    try {
      const initialLocator = this.page.locator(this.cartItem);
      await initialLocator.first().waitFor({ state: 'visible', timeout: 5000 });
    } catch (error) {
      return 0;
    }
    return await this.getLocator(this.cartItem).count();
  }

  /**
   * Remove item from cart
   */
  async removeItem(productName: string): Promise<void> {
    const selector = this.removeButton(productName);
    await this.getLocator(selector).click();
  }
}
