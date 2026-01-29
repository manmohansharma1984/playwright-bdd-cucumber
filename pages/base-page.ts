/**
 * Base Page Object
 * Provides common functionality for all page objects
 */

import { Page, Locator } from 'playwright';
import { SelfHealingLocator } from '../healing/self-healing-locator';
import { Logger } from '../utils/logger';

export class BasePage {
  protected page: Page;
  protected healingLocator: SelfHealingLocator;
  protected logger: Logger;
  protected baseURL: string;

  constructor(page: Page, healingLocator: SelfHealingLocator, logger?: Logger) {
    this.page = page;
    this.healingLocator = healingLocator;
    this.logger = logger || new Logger();
    this.baseURL = process.env.BASE_URL || 'https://www.saucedemo.com';
  }

  /**
   * Navigate to page
   */
  async navigate(path: string = ''): Promise<void> {
    const url = `${this.baseURL}${path}`;
    await this.page.goto(url, { waitUntil: 'networkidle' });
    this.logger.info(`Navigated to: ${url}`);
  }

  /**
   * Get locator with self-healing capability
   */
  protected async getLocator(selector: string, intent: string = 'interact'): Promise<Locator> {
    try {
      return await this.healingLocator.getLocator(this.page, selector, intent);
    } catch (error) {
      this.logger.error(`Failed to get locator: ${selector}`, { error });
      throw error;
    }
  }

  /**
   * Wait for element to be visible
   */
  protected async waitForVisible(selector: string, timeout: number = 10000): Promise<void> {
    const locator = await this.getLocator(selector);
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(path: string): Promise<void> {
    await this.page.screenshot({ path, fullPage: true });
  }
}