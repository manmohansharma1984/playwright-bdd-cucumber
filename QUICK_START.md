# Quick Start Guide

Get up and running with the AI-Powered Test Automation Framework in 5 minutes.

## 🚀 **Setup (2 minutes)**

### 1. Install Dependencies
```bash
npm install
npx playwright install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
```env
OPENAI_API_KEY=sk-your-key-here
# Optional: Add Azure OpenAI if you have it
AZURE_OPENAI_API_KEY=your-azure-key
```

---

## 🧪 **Run Examples (3 minutes)**

### **1. Run Playwright Tests with AI**
```bash
npm test
```

This runs the AI-powered Playwright tests in `tests/playwright/ai-e2e-example.spec.ts`

### **2. Run Selenium Tests**
```bash
npm run test:selenium
```

### **3. Generate Tests with AI**
```bash
npm run test:generate
```

This uses the AI test generator to create tests from `config/test-generation.yaml`

### **4. View Test Reports**
```bash
npm run report
```

---

## 📖 **Key Files to Review**

### **For Architecture Understanding:**
1. `src/framework/base-framework.ts` - Base framework interface
2. `src/adapters/playwright-adapter.ts` - Playwright implementation
3. `src/adapters/selenium-adapter.ts` - Selenium implementation

### **For AI Features:**
1. `src/ai/llm-orchestrator.ts` - LLM integration
2. `src/ai/self-healing.ts` - Self-healing mechanism
3. `src/ai/test-generator.ts` - Test generation

### **For Enterprise Features:**
1. `src/data/test-data-manager.ts` - Test data management
2. `src/governance/ai-governance.ts` - AI governance
3. `pipelines/github-actions.yml` - CI/CD pipeline

### **For Examples:**
1. `tests/playwright/ai-e2e-example.spec.ts` - Playwright examples
2. `tests/selenium/ai-selenium-example.spec.ts` - Selenium examples

---

## 🎯 **Interview Preparation Checklist**

- [ ] Read `README.md` - Understand overall framework
- [ ] Review `JD_SHOWCASE.md` - Map requirements to code
- [ ] Study `INTERVIEW_EXPLANATION.md` - Code walkthrough
- [ ] Run example tests - See it in action
- [ ] Practice explaining architecture - Use talking points
- [ ] Review AI features - Understand LLM integration
- [ ] Check CI/CD pipeline - Understand execution flow

---

## 💡 **Quick Code Examples**

### **Generate Test with AI:**
```typescript
import { IntelligentTestGenerator } from './src/ai/test-generator';

const generator = new IntelligentTestGenerator();
await generator.generateAndSave({
  feature: 'User Login',
  description: 'Test login flow',
  tool: 'playwright',
  testType: 'e2e',
  scenarios: ['User enters credentials', 'User clicks login']
}, './tests/generated');
```

### **Use Self-Healing:**
```typescript
import { SelfHealingPage } from './src/ai/self-healing';

const selfHealingPage = new SelfHealingPage(page);
await selfHealingPage.click('#broken-selector'); // Auto-heals!
```

### **Use LLM Orchestrator:**
```typescript
import { LLMFactory } from './src/ai/llm-orchestrator';

const llm = LLMFactory.createOpenAI();
const response = await llm.generate('Generate test data');
```

### **Manage Test Data:**
```typescript
import { TestDataManager } from './src/data/test-data-manager';

const dataManager = new TestDataManager();
const userData = dataManager.generateUserData();
```

---

## 🎓 **Interview Talking Points**

### **Architecture:**
> "I designed a multi-tool framework using the Adapter pattern. The base interface allows the same test logic to run across Playwright, Selenium, and other tools."

### **AI Integration:**
> "I built a unified LLM orchestrator supporting OpenAI, Azure OpenAI, and LangChain. The self-healing system uses multiple strategies including AI-powered element location."

### **Enterprise Features:**
> "I implemented AI governance with cost control, usage tracking, and audit logging. The test data manager handles static and dynamic data with masking capabilities."

---

## ✅ **You're Ready!**

This framework demonstrates:
- ✅ Production-ready code
- ✅ Enterprise architecture
- ✅ AI/GenAI expertise
- ✅ Multi-tool support
- ✅ Complete documentation

**Good luck with your interview!** 🚀