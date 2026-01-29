/**
 * Common Step Definitions
 * Reusable steps that can be used across multiple features
 */

import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// Common navigation steps
Given('I navigate to {string}', async function (this: any, path: string) {
  const page = this.page;
  await page.goto(path, { waitUntil: 'networkidle' });
});

// Common wait steps
When('I wait for {int} seconds', async function (this: any, seconds: number) {
  const page = this.page;
  await page.waitForTimeout(seconds * 1000);
});

// Common verification steps
Then('the page title should contain {string}', async function (this: any, expectedText: string) {
  const page = this.page;
  const title = await page.title();
  expect(title.toLowerCase()).toContain(expectedText.toLowerCase());
});

Then('the URL should contain {string}', async function (this: any, expectedPath: string) {
  const page = this.page;
  const url = page.url();
  expect(url).toContain(expectedPath);
});
