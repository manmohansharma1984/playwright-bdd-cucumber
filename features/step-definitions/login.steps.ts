/**
 * Login Step Definitions
 * Maps Gherkin steps to Playwright actions using Page Object Model
 */

import { Given, When, Then, Before, After, setWorldConstructor } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from 'playwright';
import { expect } from '@playwright/test';
import { LoginPage } from '../../pages/login-page';
import { ProductsPage } from '../../pages/products-page';

// Custom World to share state between steps
class CustomWorld {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  loginPage?: LoginPage;
  productsPage?: ProductsPage;
}

setWorldConstructor(CustomWorld);

Before(async function (this: CustomWorld) {
  // Launch browser before each scenario
  const headless = process.env.HEADLESS !== 'false';
  this.browser = await chromium.launch({ headless });
  this.context = await this.browser.newContext({
    viewport: { width: 1280, height: 720 },
  });
  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(60000); // Increased timeout for performance scenarios
});

After(async function (this: CustomWorld) {
  // Clean up after each scenario
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
});

// Background step
Given('I am on the SauceDemo login page', async function (this: CustomWorld) {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.goto();
});

// Login action steps
When(
  'I login with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.login(username, password);
  }
);

// Verification steps
Then('I should be redirected to the products page', async function (this: CustomWorld) {
  this.productsPage = new ProductsPage(this.page);
  const isOnProductsPage = await this.productsPage.isDisplayed();
  expect(isOnProductsPage).toBe(true);
});

Then('I should see an error message', async function (this: CustomWorld) {
  this.loginPage = new LoginPage(this.page);
  const hasError = await this.loginPage.hasErrorMessage();
  expect(hasError).toBe(true);
});

Then(
  'the error message should contain {string}',
  async function (this: CustomWorld, expectedText: string) {
    this.loginPage = new LoginPage(this.page);
    const errorMessage = await this.loginPage.getErrorMessage();
    expect(errorMessage.toLowerCase()).toContain(expectedText.toLowerCase());
  }
);

// Data-driven step for Scenario Outline
Then('I should see {string}', async function (this: CustomWorld, expectedResult: string) {
  if (expectedResult.toLowerCase().includes('products page')) {
    this.productsPage = new ProductsPage(this.page);
    const isOnProductsPage = await this.productsPage.isDisplayed();
    expect(isOnProductsPage).toBe(true);
  } else if (expectedResult.toLowerCase().includes('error')) {
    this.loginPage = new LoginPage(this.page);
    const hasError = await this.loginPage.hasErrorMessage();
    expect(hasError).toBe(true);
    
    if (expectedResult.toLowerCase().includes('locked out')) {
      const errorMessage = await this.loginPage.getErrorMessage();
      expect(errorMessage.toLowerCase()).toContain('locked out');
    }
  }
});
