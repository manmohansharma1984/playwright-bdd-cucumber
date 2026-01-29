/**
 * Cucumber HTML Report Generator
 * Generates a formatted HTML report from Cucumber JSON output
 */

const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const options = {
  theme: 'bootstrap',
  jsonFile: path.join(__dirname, '../../reports/cucumber-report.json'),
  output: path.join(__dirname, '../../reports/cucumber-report.html'),
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: false,
  metadata: {
    'App Version': '1.0.0',
    'Test Environment': 'SauceDemo',
    'Browser': 'Chromium',
    'Platform': process.platform,
    'Executed': new Date().toISOString(),
  },
};

// Ensure reports directory exists
const reportsDir = path.join(__dirname, '../../reports');
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

// Generate report
try {
  reporter.generate(options);
  console.log('Cucumber HTML report generated successfully at:', options.output);
} catch (error) {
  console.error('Error generating Cucumber HTML report:', error);
  process.exit(1);
}
