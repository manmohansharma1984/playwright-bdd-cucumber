/**
 * Login Page Object
 * SauceDemo login page with intent-based actions
 */

import { Page, Locator } from 'playwright';
import { BasePage } from './base-page';
import { SelfHealingLocator } from '../healing/self-healing-locator';
import { Logger } from '../utils/logger';

export class LoginPage extends BasePage {
  // Selectors - using data attributes where possible
  private readonly usernameInput = '#non-existent-username-field';
  private readonly passwordInput = '#password';
  private readonly loginButton = '#login-button';
  private readonly errorMessage = '[data-test="error"]';

  constructor(page: Page, healingLocator: SelfHealingLocator, logger?: Logger) {
    super(page, healingLocator, logger);
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await this.navigate('/');
  }

  /**
   * Intent: Login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    this.logger.info(`Logging in as: ${username}`);
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Intent: Enter username
   */
  async enterUsername(username: string): Promise<void> {
    const locator = await this.getLocator(this.usernameInput, 'enter username');
    await locator.fill(username);
  }

  /**
   * Intent: Enter password
   */
  async enterPassword(password: string): Promise<void> {
    const locator = await this.getLocator(this.passwordInput, 'enter password');
    await locator.fill(password);
  }

  /**
   * Intent: Click login button
   */
  async clickLogin(): Promise<void> {
    const locator = await this.getLocator(this.loginButton, 'click login');
    await locator.click();
  }

  /**
   * Intent: Get error message if login fails
   */
  async getErrorMessage(): Promise<string> {
    try {
      const locator = await this.getLocator(this.errorMessage, 'read error message');
      return await locator.textContent() || '';
    } catch {
      return '';
    }
  }

  /**
   * Intent: Check if error message is displayed
   */
  async hasErrorMessage(): Promise<boolean> {
    try {
      const locator = await this.getLocator(this.errorMessage, 'check error message');
      return await locator.isVisible();
    } catch {
      return false;
    }
  }
}