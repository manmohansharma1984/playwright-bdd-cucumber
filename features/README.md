# BDD Framework Documentation

This project uses **Cucumber** for Behavior-Driven Development (BDD) to create clear, business-readable test scenarios.

## 📁 Structure

```
features/
├── login.feature              # Login scenarios in Gherkin
├── products.feature           # Product management scenarios
├── step-definitions/
│   ├── login.steps.ts        # Login step definitions
│   ├── products.steps.ts     # Products step definitions
│   └── common.steps.ts       # Reusable common steps
└── support/
    ├── hooks.ts              # Global setup/teardown
    └── generate-report.js    # HTML report generator
```

## 🎯 Key Features

### 1. **Business-Readable Scenarios**
Feature files use Gherkin syntax that stakeholders can understand:

```gherkin
Feature: User Login
  As a user
  I want to login to SauceDemo
  So that I can access the products page

  Scenario: Successful login with valid credentials
    Given I am on the SauceDemo login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the products page
```

### 2. **Modular Step Definitions**
- **Login Steps**: `features/step-definitions/login.steps.ts`
- **Products Steps**: `features/step-definitions/products.steps.ts`
- **Common Steps**: `features/step-definitions/common.steps.ts` (reusable across features)

### 3. **Reusable Steps**
Common steps can be shared across multiple features:
- Navigation steps
- Wait steps
- Verification steps

### 4. **Tag-Based Execution**
Run specific scenarios using tags:

```bash
# Run only smoke tests
npm run test:bdd:smoke

# Run only login tests
npm run test:bdd:login
```

## 🚀 Running BDD Tests

### Run all BDD tests
```bash
npm run test:bdd
```

### Run in headed mode (see browser)
```bash
npm run test:bdd:headed
```

### Run specific tags
```bash
# Smoke tests only
npm run test:bdd:smoke

# Login tests only
npm run test:bdd:login
```

### Generate HTML report
```bash
npm run test:bdd
npm run report:bdd
```

## 📝 Writing New Scenarios

### 1. Create Feature File
Create a new `.feature` file in `features/`:

```gherkin
Feature: Cart Management
  As a user
  I want to manage my cart
  So that I can checkout items

  @cart @smoke
  Scenario: Add item to cart
    Given I am logged in as "standard_user"
    When I add "Sauce Labs Backpack" to the cart
    Then the cart should contain "1" item
```

### 2. Create Step Definitions
Create corresponding step definitions in `features/step-definitions/`:

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('I am logged in as {string}', async function (this: any, username: string) {
  // Implementation using Page Objects
});
```

### 3. Use Page Objects
Step definitions use the existing Page Object Model for maintainability:

```typescript
const loginPage = new LoginPage(this.page);
await loginPage.login(username, password);
```

## 🏷️ Tags

Use tags to organize and filter scenarios:

- `@smoke` - Critical smoke tests
- `@login` - Login-related scenarios
- `@products` - Product-related scenarios
- `@negative` - Negative test cases
- `@cart` - Cart-related scenarios

## 🔧 Configuration

Cucumber configuration is in `cucumber.config.js`:
- TypeScript support via `ts-node`
- JSON and HTML report generation
- Custom World for state management

## 📊 Reports

Reports are generated in `reports/`:
- `cucumber-report.json` - JSON format
- `cucumber-report.html` - HTML format (after running `npm run report:bdd`)

## ✅ Best Practices

1. **Keep scenarios focused**: One scenario = one behavior
2. **Use Background**: Common setup steps
3. **Reuse steps**: Create common steps for repeated actions
4. **Use tags**: Organize scenarios for easy filtering
5. **Page Objects**: Always use POM in step definitions
6. **Clear naming**: Use descriptive Given/When/Then steps

## 🎓 Example: Scenario Outline

For data-driven testing:

```gherkin
Scenario Outline: Login with different users
  Given I am on the SauceDemo login page
  When I login with username "<username>" and password "<password>"
  Then I should see "<expected_result>"

  Examples:
    | username          | password      | expected_result           |
    | standard_user     | secret_sauce  | products page            |
    | invalid_user      | wrong_pass    | error message            |
    | locked_out_user   | secret_sauce  | locked out error         |
```
