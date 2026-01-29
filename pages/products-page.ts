/**
 * Products Page Object
 * SauceDemo products/inventory page
 */

import { Page } from 'playwright';
import { BasePage } from './base-page';
import { SelfHealingLocator } from '../healing/self-healing-locator';
import { Logger } from '../utils/logger';

export class ProductsPage extends BasePage {
  private readonly pageTitle = '.title';
  private readonly addToCartButton = (productName: string) => {
    // SauceDemo uses specific format for product names
    const normalizedName = productName.toLowerCase()
      .replace(/\s+/g, '-');
    return `button[data-test="add-to-cart-${normalizedName}"]`;
  };
  private readonly cartIcon = '.shopping_cart_link';
  private readonly cartBadge = '.shopping_cart_badge'; // New selector for cart item count
  private readonly productItem = '.inventory_item';

  constructor(page: Page, healingLocator: SelfHealingLocator, logger?: Logger) {
    super(page, healingLocator, logger);
  }

  /**
   * Intent: Verify user is on products page
   */
  async isDisplayed(): Promise<boolean> {
    try {
      const locator = await this.getLocator(this.pageTitle, 'verify products page');
      const text = await locator.textContent();
      return text?.includes('Products') || false;
    } catch {
      return false;
    }
  }

  /**
   * Intent: Add product to cart
   */
  async addToCart(productName: string): Promise<void> {
    this.logger.info(`Adding to cart: ${productName}`);
    const selector = this.addToCartButton(productName);
    const locator = await this.getLocator(selector, `add ${productName} to cart`);
    await locator.click();
    this.logger.info(`Successfully added ${productName} to cart`);
  }

  /**
   * Intent: Navigate to cart
   */
  async goToCart(): Promise<void> {
    const locator = await this.getLocator(this.cartIcon, 'open shopping cart');
    await locator.click();
  }

  /**
   * Intent: Get number of products displayed
   */
  async getProductCount(): Promise<number> {
    const locator = await this.getLocator(this.productItem, 'count products');
    return await locator.count();
  }
}