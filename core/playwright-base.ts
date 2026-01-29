/**
 * Core Playwright Base Setup
 * Handles browser and context lifecycle management
 */

import { Browser, BrowserContext, Page, chromium, firefox, webkit } from 'playwright';
import { PlaywrightTestOptions } from '@playwright/test';

export interface BrowserConfig {
  browser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  viewport?: { width: number; height: number };
  timeout?: number;
  slowMo?: number;
}

export class PlaywrightBase {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private page: Page | null = null;
  private config: BrowserConfig;

  constructor(config: BrowserConfig) {
    this.config = {
      viewport: { width: 1280, height: 720 },
      timeout: 30000,
      ...config,
    };
  }

  async initialize(): Promise<Page> {
    // Launch browser
    const browserType = this.getBrowserType();
    this.browser = await browserType.launch({
      headless: this.config.headless,
      slowMo: this.config.slowMo,
    });

    // Create context
    this.context = await this.browser.newContext({
      viewport: this.config.viewport,
      ignoreHTTPSErrors: true,
    });

    // Create page
    this.page = await this.context.newPage();
    this.page.setDefaultTimeout(this.config.timeout || 30000);

    return this.page;
  }

  private getBrowserType() {
    switch (this.config.browser) {
      case 'firefox':
        return firefox;
      case 'webkit':
        return webkit;
      default:
        return chromium;
    }
  }

  async navigate(url: string): Promise<void> {
    if (!this.page) {
      throw new Error('Page not initialized. Call initialize() first.');
    }
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  getPage(): Page {
    if (!this.page) {
      throw new Error('Page not initialized. Call initialize() first.');
    }
    return this.page;
  }

  getContext(): BrowserContext {
    if (!this.context) {
      throw new Error('Context not initialized. Call initialize() first.');
    }
    return this.context;
  }

  async close(): Promise<void> {
    if (this.page) {
      await this.page.close();
      this.page = null;
    }
    if (this.context) {
      await this.context.close();
      this.context = null;
    }
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  async takeScreenshot(path: string): Promise<void> {
    if (!this.page) {
      throw new Error('Page not initialized.');
    }
    await this.page.screenshot({ path, fullPage: true });
  }
}