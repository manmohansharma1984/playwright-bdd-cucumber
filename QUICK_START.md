# Quick Start Guide

Get up and running with the AI-Powered Playwright Test Automation Framework, focusing on LLM-powered self-healing for login tests.

## 🚀 **Setup (2 minutes)**

### 1. Clone the Repository (if you haven't already)
```bash
git clone https://github.com/manmohansharma1984/LLM-implimentation.git
cd LLM-implimentation
```

### 2. Install Dependencies
```bash
npm install
npx playwright install
```
(This will install Playwright's default browsers, typically Chromium, Firefox, and WebKit. Chromium is used for the example tests.)

---

## 🧪 **Run Login Tests (3 minutes)**

The `tests/login.spec.ts` file contains the AI-powered login test scenarios. The `SelfHealingLocator` is integrated to automatically handle potential selector changes using a mock LLM client.

### **1. Run All Login Tests**
```bash
npm test
```
This command runs all the tests defined in `tests/login.spec.ts` in headless mode.

### **2. Run Tests in Debug Mode (Recommended for Observing AI)**
To actively observe the self-healing process and the LLM orchestration logs, run tests in debug mode. This will open the Playwright UI Inspector.

```bash
PWDEBUG=1 npx playwright test --project=chromium tests/login.spec.ts
```

**How to Observe AI in Debug Mode:**
*   When the Playwright UI Inspector opens, use the "Step Over" button to advance through the test.
*   Keep an eye on your terminal. When a locator is intentionally broken (as currently configured in `pages/login-page.ts`), you will see `[WARN]` messages indicating a selector failure and `[DEBUG]` messages from `healing/self-healing-locator.ts` and `ai/orchestrator.ts` showing:
    *   The prompt being sent to the mock LLM.
    *   The mock LLM's response (suggested new selector and confidence score).
    *   The outcome of the healing attempt.

### **3. View Test Reports**
```bash
npm run report
```
This command will open an HTML report of your test runs in your browser.

---

## 📖 **Key Files to Review**

### **For Architecture Understanding:**
1.  `core/playwright-base.ts` - Core Playwright browser and context management.
2.  `pages/base-page.ts` - Base Page Object with integrated `SelfHealingLocator`.
3.  `pages/login-page.ts` - Demonstrates how page objects use the self-healing mechanism.

### **For AI Features (Self-Healing & Orchestration):**
1.  `healing/self-healing-locator.ts` - The heart of the AI-powered self-healing logic.
2.  `ai/orchestrator.ts` - Manages all AI calls, including prompting the LLM and governance.
3.  `ai/llm-client.ts` - Defines the abstract LLM interface and contains the `MockLLMClient` implementation.
4.  `ai/prompt-templates.ts` - Stores structured prompts for LLM interactions.
5.  `governance/ai-governance.ts` - Manages AI usage policies (e.g., confidence thresholds, logging).

### **For Example Test Scenarios:**
1.  `tests/login.spec.ts` - The primary test file demonstrating AI-powered login scenarios.

### **For Interview Preparation:**
1.  `INTERVIEW_EXPLANATION.md` - Step-by-step explanation for interviews.
2.  `JD_SHOWCASE.md` - Maps framework features to Job Description requirements.
3.  `FRAMEWORK_SUMMARY.md` - Overview of the framework's capabilities.
4.  `AI_INTEGRATION_README.md` - Detailed guide on the AI integration.

---

## 🎯 **Interview Preparation Checklist**

-   [ ] Read `FRAMEWORK_SUMMARY.md` - Understand overall framework design.
-   [ ] Review `JD_SHOWCASE.md` - Map framework features to job requirements.
-   [ ] Study `INTERVIEW_EXPLANATION.md` - Prepare for code walkthroughs and explanations.
-   [ ] **Run tests in debug mode** (`PWDEBUG=1...`) - Practice demonstrating AI self-healing and observing logs.
-   [ ] Understand the core components (`SelfHealingLocator`, `AIOrchestrator`, `LLMClient`).
-   [ ] Be ready to explain the benefits of AI self-healing for flakiness reduction.

---

## ✅ **You're Ready!**

This framework is designed to quickly showcase your expertise in AI-powered test automation with Playwright.

**Good luck with your interview!** 🚀
