/**
 * Products Page Object
 * SauceDemo products/inventory page
 */

import { Page } from '@playwright/test';import { BasePage } from './base-page';

export class ProductsPage extends BasePage {
  private readonly pageTitle = '.title';
  private readonly addToCartButton = (productName: string) => {
    // SauceDemo uses specific format for product names
    const normalizedName = productName.toLowerCase()
      .replace(/\s+/g, '-');
    return `button[data-test="add-to-cart-${normalizedName}"]`;
  };
  private readonly cartIcon = '.shopping_cart_link';
  private readonly productItem = '.inventory_item';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify user is on products page
   */
  async isDisplayed(): Promise<boolean> {
    try {
      const text = await this.getLocator(this.pageTitle).textContent();
      return text?.includes('Products') || false;
    } catch {
      return false;
    }
  }

  /**
   * Add product to cart
   */
  async addToCart(productName: string): Promise<void> {
    const selector = this.addToCartButton(productName);
    await this.getLocator(selector).click();
  }

  /**
   * Navigate to cart
   */
  async goToCart(): Promise<void> {
    await this.getLocator(this.cartIcon).click();
  }

  /**
   * Get number of products displayed
   */
  async getProductCount(): Promise<number> {
    return await this.getLocator(this.productItem).count();
  }
}
