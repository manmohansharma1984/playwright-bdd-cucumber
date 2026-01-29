# Playwright POM Framework with BDD (TypeScript)

A production-ready Playwright + TypeScript test automation framework for SauceDemo using:
- **Page Object Model (POM)** for maintainable test code
- **BDD (Cucumber)** for business-readable test scenarios

## 🏗️ Project Structure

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
│   └── support/              # Hooks and utilities
└── cucumber.config.js
```

## 🚀 Quick Start

### Installation

```bash
npm install
npx playwright install
```

## 🧪 Running Tests

### BDD Tests (Cucumber)

```bash
npm run test:bdd           # Run all BDD scenarios
npm run test:bdd:headed    # Run with browser visible
npm run test:bdd:smoke     # Run only @smoke tagged scenarios
npm run test:bdd:login     # Run only @login tagged scenarios
npm run report:bdd         # Generate HTML report
```

## 🔄 CI/CD Pipeline (GitHub Actions)

This project includes a GitHub Actions workflow to automate testing and reporting on every push and pull request to the `main` branch. The pipeline will:

1.  **Checkout code**.
2.  **Set up Node.js**.
3.  **Install dependencies** (`npm ci`).
4.  **Install Playwright browsers** (`npx playwright install --with-deps`).
5.  **Run Cucumber BDD tests** (`npm run test:bdd`).
6.  **Generate Cucumber HTML report** (`npm run report:bdd`).
7.  **Upload the HTML report as an artifact** for easy access and review (available for 5 days).

The workflow configuration can be found at `/.github/workflows/cucumber-ci.yml`.

## 📚 Documentation

- **[BDD Framework Guide](./features/README.md)** - Complete guide for writing BDD scenarios
- **[Framework Summary](./FRAMEWORK_SUMMARY.md)** - Framework overview

## ✨ Key Features

### 1. **Page Object Model (POM)**
- Modular, reusable page objects
- Separation of concerns
- Easy maintenance and updates

### 2. **BDD with Cucumber**
- Business-readable Gherkin scenarios
- Clear stakeholder communication
- Tag-based test execution
- Modular step definitions

### 3. **Modular & Reusable**
- Common steps shared across features
- Page objects reused across BDD tests
- Easy to extend with new scenarios

## 📝 Example: BDD Scenario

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

## 🎯 Test Coverage

- ✅ Login scenarios (valid, invalid, locked out)
- ✅ Product viewing and management
- ✅ Cart operations
- ✅ Error handling

## 🔧 Configuration

- **Playwright**: `playwright.config.ts`
- **Cucumber**: `cucumber.config.js`
- **TypeScript**: `tsconfig.json`

## 📊 Reports

- Playwright HTML reports: `npm run report`
- Cucumber HTML reports: `npm run report:bdd`