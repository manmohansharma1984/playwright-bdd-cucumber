# AI-Powered Playwright Automation Framework

**Production-grade Playwright automation framework with AI/GenAI integration for SauceDemo**

## 🎯 Overview

This framework demonstrates practical application of AI/GenAI concepts in QA automation:

- ✅ **Self-Healing Locators**: AI-powered automatic selector recovery
- ✅ **Prompt-Based Automation**: Externalized prompts for maintainability
- ✅ **LLM Orchestration**: Vendor-agnostic AI integration (OpenAI, Azure, Vertex AI)
- ✅ **AI Governance**: Enterprise-ready cost control and monitoring
- ✅ **Clean Architecture**: Separation of concerns, intent-based actions

## 🏗️ Architecture

```
core/           # Playwright base setup & lifecycle
pages/          # Page Object Model (intent-based)
tests/          # Business-flow-focused tests
ai/             # LLM client abstraction & orchestration
healing/        # Self-healing locator mechanism
utils/          # DOM capture, logging
governance/     # AI usage control & monitoring
docs/           # Comprehensive documentation
```

## 🚀 Quick Start

### Installation

```bash
npm install
npx playwright install
```

### Run Tests

```bash
# Run all tests
npm test

# Run with UI mode
npm run test:ui

# Run in headed mode
npm run test:headed
```

### Enable AI (Optional)

```bash
# Enable AI features (uses mock client by default)
AI_ENABLED=true npm test
```

## 📚 Documentation

**Comprehensive guide**: See [docs/USER_GUIDE.md](./docs/USER_GUIDE.md)

The guide covers:
- Architecture principles
- Self-healing mechanism (step-by-step)
- Prompt-based automation
- LLM orchestration
- AI governance
- Usage examples
- Extending the framework

## 🎓 Key Features

### Self-Healing Locators

When a selector fails, the framework:
1. Captures DOM snapshot
2. Sends context to AI
3. Receives alternative selector + confidence
4. Retries only if confidence > threshold
5. Logs all actions for auditability

### AI Governance

- Cost limits per day
- Request throttling
- Confidence thresholds
- Audit logging
- Operation whitelisting

### Clean Architecture

- **Intent-based actions**: `loginPage.login()` not `page.fill('#user-name')`
- **Separation of concerns**: Each layer has single responsibility
- **Vendor-agnostic**: Easy to switch AI providers

## 📝 Test Examples

```typescript
// Login test
test('should login successfully', async () => {
  const loginPage = new LoginPage(page, healingLocator);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  
  const productsPage = new ProductsPage(page, healingLocator);
  expect(await productsPage.isDisplayed()).toBe(true);
});
```

## 🔧 Configuration

### Environment Variables

```env
BASE_URL=https://www.saucedemo.com
AI_ENABLED=true
```

### Playwright Config

See `playwright.config.ts` for browser configuration and test settings.

## 🏢 Enterprise Ready

- ✅ Cost control and monitoring
- ✅ Audit logging
- ✅ Confidence thresholds
- ✅ Feature flags
- ✅ Structured logging
- ✅ Error handling and fallbacks

## 📖 Learn More

- [User Guide](./docs/USER_GUIDE.md) - Comprehensive framework documentation
- [Test Examples](./tests/) - See tests in action
- [Page Objects](./pages/) - Intent-based page objects

## 🎯 Design Philosophy

**AI is a tool, not a replacement.**

- Traditional Playwright is the **default and primary** approach
- AI is invoked **only when needed** (e.g., locator healing)
- Framework remains **deterministic by default**
- All AI operations are **governed, logged, and auditable**

---

**This framework demonstrates production-ready AI integration in QA automation.**