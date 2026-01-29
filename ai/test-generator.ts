/**
 * Intelligent Test Generation
 * Generates Playwright test skeletons from business flow descriptions
 */

import { AIOrchestrator } from './orchestrator';
import { PromptTemplates, PromptContext } from './prompt-templates';
import { LLMClientFactory } from './llm-client';
import { AIGovernance } from '../governance/ai-governance';
import * as fs from 'fs';
import * as path from 'path';

export interface TestGenerationRequest {
  businessFlow: string;
  expectedOutcomes: string;
  testName: string;
  outputPath?: string;
}

export class IntelligentTestGenerator {
  private orchestrator: AIOrchestrator;

  constructor() {
    const llmClient = LLMClientFactory.create({ enabled: process.env.AI_ENABLED === 'true' });
    const governance = new AIGovernance();
    this.orchestrator = new AIOrchestrator(llmClient, governance);
  }

  /**
   * Generate test code from business flow description
   */
  async generateTest(request: TestGenerationRequest): Promise<string> {
    const context: PromptContext = {
      businessFlow: request.businessFlow,
      expectedOutcomes: request.expectedOutcomes,
    };

    try {
      const generatedCode = await this.orchestrator.generateTest(context);
      return this.formatGeneratedCode(generatedCode, request.testName);
    } catch (error) {
      throw new Error(`Test generation failed: ${error}`);
    }
  }

  /**
   * Generate and save test file
   */
  async generateAndSave(request: TestGenerationRequest): Promise<string> {
    const code = await this.generateTest(request);
    const outputPath = request.outputPath || path.join(process.cwd(), 'tests', 'generated');
    
    // Ensure directory exists
    if (!fs.existsSync(outputPath)) {
      fs.mkdirSync(outputPath, { recursive: true });
    }

    const fileName = `${request.testName.toLowerCase().replace(/\s+/g, '-')}.spec.ts`;
    const filePath = path.join(outputPath, fileName);

    // Add header comment
    const fileContent = `/**
 * AI-Generated Test
 * Business Flow: ${request.businessFlow}
 * Expected Outcomes: ${request.expectedOutcomes}
 * Generated: ${new Date().toISOString()}
 */

${code}
`;

    fs.writeFileSync(filePath, fileContent, 'utf-8');
    console.log(`✅ Test generated: ${filePath}`);

    return filePath;
  }

  private formatGeneratedCode(code: string, testName: string): string {
    // Extract code block if present
    const codeMatch = code.match(/```(?:typescript|ts)?\n([\s\S]*?)```/);
    const extractedCode = codeMatch ? codeMatch[1] : code;

    // Ensure proper imports
    if (!extractedCode.includes('import')) {
      return `import { test, expect } from '@playwright/test';
import { PlaywrightBase } from '../core/playwright-base';
// Add page object imports as needed

${extractedCode}
`;
    }

    return extractedCode;
  }
}

// CLI usage
if (require.main === module) {
  const generator = new IntelligentTestGenerator();
  
  const request: TestGenerationRequest = {
    businessFlow: 'User logs in and adds product to cart',
    expectedOutcomes: 'Product is added to cart successfully',
    testName: 'Add to Cart Flow',
  };

  generator.generateAndSave(request).catch(console.error);
}