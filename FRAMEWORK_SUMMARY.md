# Framework Summary

A production-ready **Playwright + TypeScript** test automation framework for SauceDemo using:
- **Page Object Model (POM)** for maintainable test code
- **BDD (Cucumber)** for business-readable test scenarios

## Project Structure

```
├── pages/                    # Page Objects (POM)
│   ├── base-page.ts
│   ├── login-page.ts
│   ├── products-page.ts
│   └── cart-page.ts
├── features/                 # BDD Feature files (Cucumber)
│   ├── login.feature
│   ├── login-data-driven.feature
│   ├── products.feature
│   ├── step-definitions/     # Step definitions
│   │   ├── login.steps.ts
│   │   ├── products.steps.ts
│   │   └── common.steps.ts
│   └── support/              # Hooks and utilities
│       ├── hooks.ts
│       └── generate-report.js
└── cucumber.config.js
```

## Key Features

### 1. **Page Object Model (POM)**
- ✅ Modular, reusable page objects
- ✅ Separation of concerns
- ✅ Easy maintenance and updates
- ✅ Used in BDD tests

### 2. **BDD with Cucumber**
- ✅ Business-readable Gherkin scenarios
- ✅ Clear stakeholder communication
- ✅ Tag-based test execution
- ✅ Modular step definitions
- ✅ Data-driven testing with Scenario Outline
- ✅ Reusable common steps

### 3. **CI/CD Pipeline (GitHub Actions)**
- ✅ Automated test execution on push/pull request
- ✅ Installs dependencies and Playwright browsers
- ✅ Generates and uploads Cucumber HTML reports as artifacts
- ✅ Ensures all tests pass before successful pipeline completion

### 4. **Modular & Reusable**
- ✅ Common steps shared across features
- ✅ Page objects reused across BDD tests
- ✅ Easy to extend with new scenarios

## Test Coverage

### Login Scenarios
- ✅ Valid user login
- ✅ Invalid credentials
- ✅ Locked out user
- ✅ Data-driven login testing (5 user types)

### Product Management
- ✅ View products page
- ✅ Add products to cart
- ✅ Cart badge verification

## How to Run

### BDD Tests (Cucumber)
```bash
npm run test:bdd           # Run all BDD scenarios
npm run test:bdd:smoke     # Run only @smoke tagged scenarios
npm run test:bdd:login     # Run only @login tagged scenarios
npm run report:bdd         # Generate HTML report
```

## BDD Example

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

## Documentation

- **[README.md](./README.md)** - Main project documentation
- **[BDD Guide](./features/README.md)** - Complete BDD framework guide

