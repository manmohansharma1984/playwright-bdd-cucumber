/**
 * Cucumber Configuration
 * Configures Cucumber to work with Playwright and TypeScript
 */

module.exports = {
  default: {
    require: [
      'features/step-definitions/**/*.ts',
      'features/support/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      '@cucumber/pretty-formatter',
      'json:reports/cucumber-report.json',
    ],
    formatOptions: {
      snippetInterface: 'async-await',
    },
    publishQuiet: true,
    timeout: 60000, // 60 seconds timeout for steps (handles performance_glitch_user)
    worldParameters: {
      baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    },
  },
};
