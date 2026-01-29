/**
 * Cart Page Object
 * SauceDemo shopping cart page
 */

import { Page } from 'playwright';
import { BasePage } from './base-page';
import { SelfHealingLocator } from '../healing/self-healing-locator';
import { Logger } from '../utils/logger';

export class CartPage extends BasePage {
  private readonly pageTitle = '.title';
  private readonly checkoutButton = '[data-test="checkout"]';
  private readonly continueShoppingButton = '[data-test="continue-shopping"]';
  private readonly cartItem = '.cart_item';
  private readonly removeButton = (productName: string) => 
    `button[data-test="remove-${productName.toLowerCase().replace(/\s+/g, '-')}"]`;

  constructor(page: Page, healingLocator: SelfHealingLocator, logger?: Logger) {
    super(page, healingLocator, logger);
  }

  /**
   * Intent: Verify user is on cart page
   */
  async isDisplayed(): Promise<boolean> {
    try {
      const locator = await this.getLocator(this.pageTitle, 'verify cart page');
      const text = await locator.textContent();
      return text?.includes('Your Cart') || false;
    } catch {
      return false;
    }
  }

  /**
   * Intent: Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    const locator = await this.getLocator(this.checkoutButton, 'proceed to checkout');
    await locator.click();
  }

  /**
   * Intent: Get number of items in cart
   */
  async getItemCount(): Promise<number> {
    // Wait for at least one cart item to be visible before counting
    try {
      const initialLocator = this.page.locator(this.cartItem);
      await initialLocator.first().waitFor({ state: 'visible', timeout: 5000 });
    } catch (error) {
      this.logger.warn(`No cart items found or visible: ${error}`);
      return 0;
    }
    const locator = await this.getLocator(this.cartItem, 'count cart items');
    return await locator.count();
  }

  /**
   * Intent: Remove item from cart
   */
  async removeItem(productName: string): Promise<void> {
    const selector = this.removeButton(productName);
    const locator = await this.getLocator(selector, `remove ${productName} from cart`);
    await locator.click();
  }
}