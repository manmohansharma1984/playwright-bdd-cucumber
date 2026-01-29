# User Guide: AI-Powered Playwright Automation Framework

## Table of Contents

1. [Overview](#overview)
2. [Project Structure](#project-structure)
3. [Architecture Principles](#architecture-principles)
4. [AI/GenAI Integration](#aigenai-integration)
5. [Self-Healing Mechanism](#self-healing-mechanism)
6. [Prompt-Based Automation](#prompt-based-automation)
7. [LLM Orchestration](#llm-orchestration)
8. [AI Governance](#ai-governance)
9. [Usage Examples](#usage-examples)
10. [Extending the Framework](#extending-the-framework)
11. [Enterprise QA Alignment](#enterprise-qa-alignment)

---

## Overview

This framework is a **production-grade Playwright automation framework** that demonstrates practical application of AI/GenAI concepts in QA automation. It is designed for the SauceDemo application (https://www.saucedemo.com/) but follows architecture principles that make it adaptable to any domain.

### Key Features

- ✅ **Clean Architecture**: Separation of concerns with clear boundaries
- ✅ **Self-Healing Locators**: AI-powered automatic selector recovery
- ✅ **Prompt-Based Automation**: Externalized prompts for maintainability
- ✅ **LLM Orchestration**: Vendor-agnostic AI integration
- ✅ **AI Governance**: Enterprise-ready cost control and monitoring
- ✅ **Page Object Model**: Intent-based actions, not UI-step-heavy
- ✅ **Business-Flow Tests**: Focus on user journeys, not implementation details

### Design Philosophy

**AI is a tool, not a replacement.** This framework uses AI strategically:
- AI is invoked **only when needed** (e.g., locator healing)
- Traditional Playwright logic is the **default and primary** approach
- AI operations are **governed, logged, and auditable**
- Framework remains **deterministic by default**

---

## Project Structure

```
.
├── core/                    # Core Playwright setup
│   └── playwright-base.ts   # Browser & context lifecycle
│
├── pages/                   # Page Object Model
│   ├── base-page.ts        # Base page with common functionality
│   ├── login-page.ts       # Login page object
│   ├── products-page.ts    # Products page object
│   ├── cart-page.ts        # Cart page object
│   └── checkout-page.ts    # Checkout page object
│
├── tests/                   # Test scenarios
│   ├── login.spec.ts        # Login tests
│   └── checkout.spec.ts     # Checkout flow tests
│
├── ai/                      # AI/GenAI Integration
│   ├── llm-client.ts        # LLM client abstraction
│   ├── prompt-templates.ts  # Externalized prompts
│   └── orchestrator.ts     # AI orchestration logic
│
├── healing/                 # Self-healing mechanism
│   └── self-healing-locator.ts
│
├── utils/                   # Utilities
│   ├── dom-capture.ts      # DOM snapshot capture
│   └── logger.ts           # Structured logging
│
├── governance/              # AI governance
│   └── ai-governance.ts    # Cost control & monitoring
│
└── docs/                    # Documentation
    └── USER_GUIDE.md        # This file
```

---

## Architecture Principles

### 1. Separation of Concerns

Each layer has a single responsibility:

- **Core**: Browser lifecycle management
- **Pages**: UI interaction abstraction (Page Object Model)
- **Tests**: Business flow validation
- **AI**: AI/GenAI operations
- **Healing**: Self-healing logic
- **Governance**: AI usage control

### 2. Dependency Inversion

High-level modules (tests, pages) depend on abstractions (interfaces), not concrete implementations:

```typescript
// Tests depend on SelfHealingLocator interface, not concrete implementation
const healingLocator = new SelfHealingLocator(orchestrator);
const loginPage = new LoginPage(page, healingLocator);
```

### 3. Open/Closed Principle

Framework is open for extension (new pages, new AI providers) but closed for modification (core logic remains stable).

### 4. Intent-Based Actions

Page objects expose **intent-based methods**, not low-level UI operations:

```typescript
// ✅ Good: Intent-based
await loginPage.login('username', 'password');

// ❌ Bad: UI-step-heavy
await page.fill('#user-name', 'username');
await page.fill('#password', 'password');
await page.click('#login-button');
```

---

## AI/GenAI Integration

### When AI is Used

AI is invoked in **three specific scenarios**:

1. **Self-Healing Locators**: When a selector fails, AI suggests alternatives
2. **Test Generation**: Generate test skeletons from business flow descriptions
3. **Selector Analysis**: Analyze selector reliability and suggest improvements

### When AI is NOT Used

AI is **not used** for:
- Normal test execution (uses traditional Playwright)
- Element location (uses standard selectors first)
- Assertions (uses standard Playwright assertions)
- Test data (uses traditional data management)

**Rationale**: Automation must remain deterministic. AI is a fallback mechanism, not the primary approach.

---

## Self-Healing Mechanism

### How It Works

The self-healing mechanism follows this flow:

```
1. Test attempts to use a selector
   ↓
2. Selector fails (element not found, timeout, etc.)
   ↓
3. Self-healing is triggered
   ↓
4. DOM snapshot is captured around the failed selector
   ↓
5. Context is built: failed selector, user intent, element type
   ↓
6. Prompt is constructed using PromptTemplates
   ↓
7. AI Orchestrator validates governance (cost, limits)
   ↓
8. LLM is invoked with structured prompt
   ↓
9. AI response is parsed (alternative selector + confidence)
   ↓
10. If confidence > threshold, new selector is validated
    ↓
11. If valid, test retries with new selector
    ↓
12. Result is cached for future use
    ↓
13. All actions are logged for auditability
```

### Code Example

```typescript
// In a page object
async clickLogin(): Promise<void> {
  // This will automatically heal if selector fails
  const locator = await this.getLocator(this.loginButton, 'click login');
  await locator.click();
}

// Behind the scenes in BasePage
protected async getLocator(selector: string, intent: string): Promise<Locator> {
  try {
    // First attempt: standard Playwright
    return await this.healingLocator.getLocator(this.page, selector, intent);
  } catch (error) {
    // If fails, self-healing is automatically triggered
    // AI analyzes DOM and suggests alternative selector
    // Test retries with new selector
  }
}
```

### Healing Strategies

The framework uses multiple strategies (in order):

1. **Text Content Matching**: Find element by visible text
2. **ARIA Labels**: Use accessibility attributes
3. **AI-Powered Location**: LLM analyzes DOM and suggests selector
4. **Partial Attribute Matching**: Match partial IDs, classes, etc.

### Confidence Threshold

Healing only proceeds if AI confidence > threshold (default: 0.75). This ensures:
- Low-confidence suggestions are rejected
- Framework falls back to traditional error handling
- False positives are minimized

---

## Prompt-Based Automation

### Prompt Templates

Prompts are **externalized** in `ai/prompt-templates.ts` for:

1. **Maintainability**: Update prompts without changing code
2. **Consistency**: Same prompts used across framework
3. **Version Control**: Track prompt changes in git
4. **A/B Testing**: Test different prompt variations

### Example Prompt Template

```typescript
static selfHealingLocator(context: PromptContext): string {
  return `You are a test automation expert. A Playwright locator has failed.

Failed Selector: ${context.failedSelector}
User Intent: ${context.intent}
Element Type: ${context.elementType}

DOM Snapshot:
${context.domSnapshot}

Task: Generate an alternative Playwright selector...
`;
}
```

### Using Prompts

```typescript
// In orchestrator
const prompt = PromptTemplates.selfHealingLocator({
  failedSelector: '#old-button',
  intent: 'click login',
  elementType: 'button',
  domSnapshot: '<button data-testid="login">Login</button>'
});

const response = await llmClient.sendPrompt({ prompt });
```

---

## LLM Orchestration

### Vendor-Agnostic Design

The framework uses an **abstraction layer** (`LLMClient` interface) that supports:

- **OpenAI**: GPT-4, GPT-3.5
- **Azure OpenAI**: Azure-hosted models
- **Vertex AI**: Google Cloud models
- **LangChain**: LangChain-wrapped models
- **Mock Client**: For testing without API keys

### Switching Providers

```typescript
// Current: Mock client (no API key required)
const llmClient = LLMClientFactory.create({ enabled: true });

// Production: Azure OpenAI
// const llmClient = new AzureOpenAIClient({ apiKey, endpoint });

// Production: Vertex AI
// const llmClient = new VertexAIClient({ projectId, location });
```

### Orchestration Flow

```
Test/Page Object
    ↓
SelfHealingLocator
    ↓
AIOrchestrator (validates governance)
    ↓
LLMClient (abstracted)
    ↓
Actual Provider (OpenAI/Azure/Vertex)
    ↓
Response (parsed and validated)
    ↓
Back to Test/Page Object
```

### Error Handling

- **Timeout**: AI requests timeout after 10 seconds (configurable)
- **Retries**: Configurable retry logic (default: 1 retry)
- **Fallback**: If AI fails, framework falls back to traditional error handling
- **Logging**: All AI operations are logged for auditability

---

## AI Governance

### Why Governance Matters

AI usage in production requires:
- **Cost Control**: Prevent runaway API costs
- **Rate Limiting**: Avoid API throttling
- **Audit Trail**: Track all AI operations
- **Confidence Thresholds**: Reject low-confidence suggestions

### Governance Features

1. **Cost Limits**: Maximum cost per day (default: $50)
2. **Request Limits**: Maximum requests per day (default: 1000)
3. **Confidence Thresholds**: Minimum confidence for AI suggestions (default: 0.75)
4. **Operation Whitelist**: Only allowed operations can use AI
5. **Audit Logging**: All AI operations are logged with context

### Example Usage

```typescript
const governance = new AIGovernance({
  enabled: true,
  maxCostPerDay: 50,
  maxRequestsPerDay: 1000,
  confidenceThreshold: 0.75,
  allowedOperations: ['locator-healing', 'test-generation']
});

// Before invoking AI
if (governance.canInvokeAI('locator-healing')) {
  // Proceed with AI
  governance.recordUsage('locator-healing', { tokensUsed: 200, success: true });
}
```

### Monitoring

```typescript
const stats = governance.getUsageStats();
console.log(`Total requests: ${stats.totalRequests}`);
console.log(`Total cost: $${stats.totalCost}`);
console.log(`Daily requests: ${stats.dailyRequests}`);
```

---

## Usage Examples

### Running Tests

```bash
# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/login.spec.ts

# Run with UI mode
npx playwright test --ui

# Run in headed mode
npx playwright test --headed
```

### Enabling AI

```bash
# Enable AI (uses mock client by default)
AI_ENABLED=true npx playwright test

# Or set in .env file
echo "AI_ENABLED=true" >> .env
```

### Writing a New Test

```typescript
import { test, expect } from '@playwright/test';
import { PlaywrightBase } from '../core/playwright-base';
import { LoginPage } from '../pages/login-page';
import { SelfHealingLocator } from '../healing/self-healing-locator';
// ... other imports

test('my new test', async () => {
  // Initialize
  const base = new PlaywrightBase({ browser: 'chromium', headless: true });
  await base.initialize();
  const page = base.getPage();

  // Setup AI components (if needed)
  const healingLocator = new SelfHealingLocator(orchestrator);

  // Use page objects
  const loginPage = new LoginPage(page, healingLocator);
  await loginPage.goto();
  await loginPage.login('user', 'pass');

  // Assertions
  expect(await loginPage.hasErrorMessage()).toBe(false);

  // Cleanup
  await base.close();
});
```

### Creating a New Page Object

```typescript
import { Page } from 'playwright';
import { BasePage } from './base-page';
import { SelfHealingLocator } from '../healing/self-healing-locator';

export class MyPage extends BasePage {
  private readonly myButton = '#my-button';

  constructor(page: Page, healingLocator: SelfHealingLocator) {
    super(page, healingLocator);
  }

  async clickMyButton(): Promise<void> {
    // Uses self-healing automatically
    const locator = await this.getLocator(this.myButton, 'click my button');
    await locator.click();
  }
}
```

---

## Extending the Framework

### Adding a New LLM Provider

1. Implement `LLMClient` interface:

```typescript
export class MyLLMClient implements LLMClient {
  async sendPrompt(request: LLMRequest): Promise<LLMResponse> {
    // Your implementation
  }
  
  isAvailable(): boolean {
    return true;
  }
}
```

2. Update `LLMClientFactory`:

```typescript
static create(config?: { provider?: string }): LLMClient {
  if (config?.provider === 'my-provider') {
    return new MyLLMClient();
  }
  // ... existing providers
}
```

### Adding a New Page

1. Extend `BasePage`:

```typescript
export class NewPage extends BasePage {
  // Define selectors
  // Implement intent-based methods
}
```

2. Use in tests:

```typescript
const newPage = new NewPage(page, healingLocator);
await newPage.someIntent();
```

### Adding a New Healing Strategy

1. Extend `SelfHealingLocator`:

```typescript
private async myCustomHealingStrategy(
  page: Page,
  selector: string
): Promise<Locator | null> {
  // Your custom logic
}
```

2. Add to healing flow in `heal()` method.

---

## Enterprise QA Alignment

### How This Framework Aligns with Enterprise QA

1. **Governance**: Cost control, audit logging, rate limiting
2. **Maintainability**: Clean architecture, separation of concerns
3. **Scalability**: Extensible design, vendor-agnostic AI
4. **Reliability**: Deterministic by default, AI as fallback
5. **Observability**: Structured logging, usage metrics
6. **Security**: No hardcoded credentials, environment-based config

### AI Governance Best Practices

- ✅ **Feature Flags**: Enable/disable AI per environment
- ✅ **Cost Monitoring**: Track and alert on usage
- ✅ **Confidence Thresholds**: Reject low-confidence suggestions
- ✅ **Audit Logging**: Log all AI operations
- ✅ **Fallback Strategies**: Always have non-AI fallback

### Production Readiness Checklist

- [ ] Replace mock LLM client with actual provider
- [ ] Configure API keys via secure environment variables
- [ ] Set appropriate cost and request limits
- [ ] Enable audit logging
- [ ] Set confidence thresholds based on testing
- [ ] Document AI usage patterns
- [ ] Set up monitoring and alerts

---

## Summary

This framework demonstrates:

1. **Clean Architecture**: Separation of concerns, dependency inversion
2. **AI Integration**: Strategic use of AI where it adds value
3. **Self-Healing**: Automatic selector recovery with confidence thresholds
4. **Governance**: Enterprise-ready cost control and monitoring
5. **Maintainability**: Externalized prompts, intent-based actions
6. **Extensibility**: Easy to add new pages, providers, strategies

**Key Takeaway**: AI is a powerful tool when used strategically. This framework shows how to integrate AI responsibly while maintaining deterministic, maintainable automation.

---

## Questions?

This guide is designed to be comprehensive. If you have questions:

1. Review the code examples in each section
2. Check the test files for usage patterns
3. Review the source code for implementation details
4. Consult the architecture diagrams (if available)

**This framework is production-ready and demonstrates enterprise-grade AI integration in QA automation.**