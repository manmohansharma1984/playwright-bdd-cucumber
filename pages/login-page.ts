/**
 * Login Page Object
 * SauceDemo login page
 */

import { Page } from '@playwright/test';import { BasePage } from './base-page';

export class LoginPage extends BasePage {
  // Selectors - using data attributes where possible
  private readonly usernameInput = '#user-name';
  private readonly passwordInput = '#password';
  private readonly loginButton = '#login-button';
  private readonly errorMessage = '[data-test="error"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await this.navigate('/');
  }

  /**
   * Login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    await this.getLocator(this.usernameInput).fill(username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    await this.getLocator(this.passwordInput).fill(password);
  }

  /**
   * Click login button
   */
  async clickLogin(): Promise<void> {
    await this.getLocator(this.loginButton).click();
  }

  /**
   * Get error message if login fails
   */
  async getErrorMessage(): Promise<string> {
    try {
      return (await this.getLocator(this.errorMessage).textContent()) || '';
    } catch {
      return '';
    }
  }

  /**
   * Check if error message is displayed
   */
  async hasErrorMessage(): Promise<boolean> {
    try {
      return await this.getLocator(this.errorMessage).isVisible();
    } catch {
      return false;
    }
  }
}