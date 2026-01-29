/**
 * Login Test Scenarios
 * Tests login functionality with valid and invalid credentials
 */

import { test, expect } from '@playwright/test';
import { PlaywrightBase } from '../core/playwright-base';
import { LoginPage } from '../pages/login-page';
import { ProductsPage } from '../pages/products-page';
import { SelfHealingLocator } from '../healing/self-healing-locator'; // Manages dynamic locator strategies and self-healing
import { AIOrchestrator } from '../ai/orchestrator'; // Orchestrates AI interactions, including failure analysis
import { LLMClientFactory } from '../ai/llm-client'; // Factory for creating LLM clients (mock or real)
import { AIGovernance } from '../governance/ai-governance'; // Applies governance policies to AI usage
import { Logger } from '../utils/logger'; // Centralized logging utility for actions and AI decisions

test.describe('SauceDemo Login', () => {
  let playwrightBase: PlaywrightBase;
  let healingLocator: SelfHealingLocator;
  let logger: Logger;

  test.beforeAll(async () => {
    // Initialize AI components for self-healing and potential future flakiness analysis.
    // By enabling the LLM client, we allow the SelfHealingLocator to use AI for dynamic element detection.
    const llmClient = LLMClientFactory.create({ enabled: true }); // Enable LLM client for AI capabilities
    const governance = new AIGovernance(); // Initialize AI governance for controlled AI usage
    const orchestrator = new AIOrchestrator(llmClient, governance, logger); // Orchestrate AI calls
    healingLocator = new SelfHealingLocator(orchestrator); // Instantiate self-healing locator with AI orchestration
    logger = new Logger(); // Initialize logger for tracing test execution and AI decisions
  });

  test.beforeEach(async () => {
    playwrightBase = new PlaywrightBase({
      browser: 'chromium',
      headless: true,
    });
    await playwrightBase.initialize();
  });

  test.afterEach(async () => {
    if (playwrightBase) {
      await playwrightBase.close();
    }
  });

  test('should login successfully with valid credentials', async () => {
    const page = playwrightBase.getPage();
    const loginPage = new LoginPage(page, healingLocator, logger);

    // Navigate and login using Page Object Model, leveraging self-healing locators.
    // In case of minor UI changes, the SelfHealingLocator will attempt to find elements dynamically.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify successful login - should be on products page
    const productsPage = new ProductsPage(page, healingLocator, logger);
    const isOnProductsPage = await productsPage.isDisplayed();

    expect(isOnProductsPage).toBe(true);
  });

  test('should display error message with invalid credentials', async () => {
    const page = playwrightBase.getPage();
    const loginPage = new LoginPage(page, healingLocator, logger);

    // Navigate and attempt login with invalid credentials.
    // The self-healing mechanism ensures robustness even if element selectors slightly change.
    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong_password');

    // Verify error message is displayed
    const hasError = await loginPage.hasErrorMessage();
    expect(hasError).toBe(true);

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Username and password do not match');
  });

  test('should display error message with locked out user', async () => {
    const page = playwrightBase.getPage();
    const loginPage = new LoginPage(page, healingLocator, logger);

    // Navigate and attempt login with a locked-out user.
    // Self-healing capabilities maintain test stability against minor UI alterations.
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');

    // Verify error message
    const hasError = await loginPage.hasErrorMessage();
    expect(hasError).toBe(true);

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('locked out');
  });
});