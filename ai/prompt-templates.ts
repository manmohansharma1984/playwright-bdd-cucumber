/**
 * Prompt Templates for AI/GenAI Operations
 * Externalized prompts for maintainability and consistency
 */

export interface PromptContext {
  intent?: string;
  failedSelector?: string;
  domSnapshot?: string;
  elementType?: string;
  businessFlow?: string;
  expectedOutcomes?: string;
  testSteps?: string[];
}

export class PromptTemplates {
  /**
   * Template for self-healing locator requests
   */
  static selfHealingLocator(context: PromptContext): string {
    return `You are a test automation expert. A Playwright locator has failed.

Failed Selector: ${context.failedSelector || 'N/A'}
User Intent: ${context.intent || 'interact with element'}
Element Type: ${context.elementType || 'unknown'}

DOM Snapshot (relevant section):
${context.domSnapshot || 'N/A'}

Task: Generate an alternative Playwright selector that will reliably locate this element.

Requirements:
1. Prefer data-testid attributes
2. Use semantic selectors (aria-label, role)
3. Avoid brittle selectors (IDs, classes that change)
4. Return ONLY the selector string, no explanation

Alternative Selector:`;
  }

  /**
   * Template for test generation requests
   */
  static testGeneration(context: PromptContext): string {
    return `You are a test automation architect. Generate a Playwright test using Page Object Model.

Business Flow: ${context.businessFlow || 'N/A'}
Expected Outcomes: ${context.expectedOutcomes || 'N/A'}

Requirements:
1. Use Page Object Model pattern
2. Include proper waits and error handling
3. Add meaningful assertions
4. Follow TypeScript best practices
5. Use descriptive test names
6. Include proper imports

Generate the complete test code:`;
  }

  /**
   * Template for selector analysis
   */
  static selectorAnalysis(context: PromptContext): string {
    return `Analyze this Playwright selector and suggest improvements:

Current Selector: ${context.failedSelector || 'N/A'}
DOM Context: ${context.domSnapshot || 'N/A'}

Provide:
1. Reliability score (1-10)
2. Suggested improvements
3. Alternative selector if current one is brittle

Analysis:`;
  }

  /**
   * Template for test data generation
   */
  static testDataGeneration(context: PromptContext): string {
    return `Generate realistic test data for:

Element Type: ${context.elementType || 'N/A'}
Context: ${context.intent || 'N/A'}

Requirements:
1. Data must be realistic and valid
2. Format as JSON
3. Include all required fields

Test Data:`;
  }
}