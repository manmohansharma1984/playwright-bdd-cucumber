/**
 * Cucumber Hooks
 * Global setup and teardown for BDD tests
 */

import { BeforeAll, AfterAll, setDefaultTimeout } from '@cucumber/cucumber';

// Set default timeout to 60 seconds for all steps
setDefaultTimeout(60 * 1000);

BeforeAll(async function () {
  // Global setup before all scenarios
  console.log('Starting BDD test execution...');
});

AfterAll(async function () {
  // Global teardown after all scenarios
  console.log('BDD test execution completed.');
});
