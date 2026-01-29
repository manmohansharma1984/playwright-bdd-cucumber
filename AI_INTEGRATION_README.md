# AI Integration Guide for Playwright Tests

This project showcases a focused AI integration to enhance your Playwright testing capabilities, specifically through **LLM-powered Self-Healing Locators** for improved test stability and reduced flakiness.

## 🚀 AI Feature Available: LLM-Powered Self-Healing Locators

The primary AI feature in this framework is the **Self-Healing Locator**. It's designed to automatically recover from broken UI element selectors, a common cause of test flakiness.

### How it Works:

1.  **Initial Locator Failure:** When a test attempts to interact with an element using its primary selector (e.g., an ID), and that selector fails to find the element, the self-healing process is triggered.
2.  **DOM Context Capture:** The framework captures a snapshot of the surrounding Document Object Model (DOM) elements and relevant attributes at the point of failure.
3.  **LLM Invocation (via `AIOrchestrator`):** This DOM context, along with the original failed selector and the intended user action, is sent as a structured prompt to a Large Language Model (LLM).
4.  **Alternative Selector Generation:** The LLM analyzes the provided context and suggests one or more alternative, more robust selectors that might identify the element.
5.  **Retry with Healed Selector:** The `SelfHealingLocator` then attempts to use these AI-suggested alternative selectors to find and interact with the element.
6.  **Audit Logging:** All steps of the healing process, including the LLM's prompt and response, are meticulously logged for auditability and debugging.

## 📁 Project Structure

```
├── ai-config.ts              # Main AI configuration (e.g., AIContext)
├── ai/
│   ├── llm-client.ts               # Abstract LLM client interface & mock implementation
│   ├── orchestrator.ts             # AI orchestration logic (handles LLM calls)
│   └── prompt-templates.ts         # Centralized templates for LLM prompts
├── healing/
│   └── self-healing-locator.ts     # Core self-healing mechanism
├── governance/
│   └── ai-governance.ts            # AI usage governance (e.g., confidence thresholds)
├── pages/
│   ├── base-page.ts                # Base Page Object with self-healing integration
│   ├── login-page.ts               # Page Object for login scenarios
│   └── products-page.ts            # Page Object for products page
├── tests/
│   └── login.spec.ts               # Playwright tests for login functionality
├── utils/
│   ├── dom-capture.ts              # Utility for capturing DOM snapshots
│   └── logger.ts                   # Structured logging utility
├── package.json              # Project dependencies and scripts
├── playwright.config.ts      # Playwright configuration
└── AI_INTEGRATION_README.md  # This guide
```

## 🛠️ Getting Started

### Prerequisites
-   Node.js 16+
-   npm or yarn
-   Playwright browsers installed (Chromium recommended for this showcase)

### Installation
```bash
npm install
npx playwright install
```

### Running AI-Powered Tests (Login Scenarios)

The `login.spec.ts` file contains tests that utilize the self-healing capabilities.

```bash
# Run all login tests
npm test

# Run tests in debug mode to observe self-healing and LLM logs
# This will open the Playwright UI Inspector, allowing you to step through
# and see detailed [DEBUG] messages in your terminal when LLM is invoked.
PWDEBUG=1 npx playwright test --project=chromium tests/login.spec.ts
```

## 🤖 Using AI Features

### Self-Healing Locators in Page Objects

The `SelfHealingLocator` is automatically integrated into our Page Object Model through the `BasePage`. This means any element interaction performed via `LoginPage` methods (e.g., `loginPage.enterUsername()`) will automatically attempt self-healing if the initial selector fails.

**Example (from `pages/login-page.ts`):**
```typescript
// pages/login-page.ts
// ...
async enterUsername(username: string): Promise<void> {
  // This call leverages the BasePage's getLocator, which uses SelfHealingLocator
  const locator = await this.getLocator(this.usernameInput, 'enter username');
  await locator.fill(username);
}
// ...
```

### Observing LLM Orchestration

When running tests in `PWDEBUG=1` mode, you can observe the detailed logging from `healing/self-healing-locator.ts` and `ai/orchestrator.ts` in your terminal. Look for `[DEBUG]` messages indicating:

*   When a selector fails and healing is attempted.
*   The prompt being constructed and sent to the LLM.
*   The response received from the LLM (including suggested new selectors and confidence scores).
*   The use of fallback strategies if AI healing is unsuccessful.

## 🔧 Advanced AI Integrations

### LLM Client Abstraction

The framework uses an abstract `LLMClient` interface (`ai/llm-client.ts`). Currently, a `MockLLMClient` is used for demonstration. To integrate with a real LLM service (e.g., Azure OpenAI, OpenAI):

1.  Implement a new class (e.g., `AzureOpenAIClient`) that adheres to the `LLMClient` interface.
2.  Update `LLMClientFactory.create` in `ai/llm-client.ts` to instantiate your new client based on configuration.

## 📊 AI Governance

The `governance/ai-governance.ts` file provides mechanisms for controlling and monitoring AI usage, including:

*   **Confidence Thresholds:** Ensures that LLM-generated suggestions are only used if they meet a minimum confidence level.
*   **Audit Logging:** Tracks all AI invocations and outcomes for review and compliance.
*   **Feature Flags:** The `AI_ENABLED` environment variable (or `LLMClientFactory` config) can control AI activation.

## 🚀 Future Enhancements

Potential future enhancements include:

*   **Integration with Actual LLM APIs:** Replacing the mock client with real services for dynamic and more sophisticated self-healing.
*   **LLM-Assisted Flakiness Analysis:** Leveraging LLMs for deeper root cause analysis of persistent test failures beyond locator issues.
*   **Feedback Loop for Healing:** Implementing a mechanism where human corrections to healed locators can improve the AI's future suggestions.
*   **Test Data Generation:** Integrating AI for dynamic and realistic test data creation.

## 📞 Support

For questions about this AI integration:

1.  Review this README.
2.  Explore the `tests/login.spec.ts` for example usage.
3.  Examine `healing/self-healing-locator.ts` and `ai/orchestrator.ts` for the core AI logic.
4.  Consult `INTERVIEW_EXPLANATION.md` for a step-by-step interview walkthrough.

The AI features are designed to enhance, not replace, good testing practices. Always combine AI insights with human expertise for the best results.
