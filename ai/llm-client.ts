/**
 * LLM Client Abstraction
 * Vendor-agnostic interface for AI/GenAI providers
 */

export interface LLMRequest {
  prompt: string;
  context?: Record<string, any>;
  temperature?: number;
  maxTokens?: number;
}

export interface LLMResponse {
  content: string;
  confidence?: number;
  model?: string;
  tokensUsed?: number;
  latency?: number;
}

export interface LLMClient {
  sendPrompt(request: LLMRequest): Promise<LLMResponse>;
  isAvailable(): boolean;
}

/**
 * Mock LLM Client Implementation
 * Simulates AI responses without requiring API keys
 * In production, replace with actual Azure OpenAI, Vertex AI, or OpenAI client
 */
export class MockLLMClient implements LLMClient {
  private enabled: boolean;
  private averageLatency: number = 500; // ms

  constructor(enabled: boolean = true) {
    // Enable by default if AI_ENABLED is not explicitly set to false
    this.enabled = enabled || process.env.AI_ENABLED !== 'false';
  }

  isAvailable(): boolean {
    return this.enabled;
  }

  async sendPrompt(request: LLMRequest): Promise<LLMResponse> {
    if (!this.enabled) {
      throw new Error('LLM client is disabled');
    }

    // Simulate API latency
    await this.delay(this.averageLatency + Math.random() * 200);

    // Generate mock response based on prompt intent
    const content = this.generateMockResponse(request);
    const confidence = this.calculateConfidence(request);

    return {
      content,
      confidence,
      model: 'mock-gpt-4',
      tokensUsed: Math.floor(content.length / 4), // Rough estimate
      latency: this.averageLatency,
    };
  }

  private generateMockResponse(request: LLMRequest): string {
    const prompt = request.prompt.toLowerCase();
    const context = request.context || {};

    // Self-healing locator requests
    if (prompt.includes('selector') || prompt.includes('locator')) {
      const intent = context.intent || 'click';
      const elementType = context.elementType || 'button';
      
      // Generate alternative selectors based on context
      if (context.domSnapshot) {
        return this.generateAlternativeSelector(context, intent);
      }
      return `[data-testid="${elementType}-${intent}"]`;
    }

    // Test generation requests
    if (prompt.includes('generate') && prompt.includes('test')) {
      return this.generateTestCode(request);
    }

    // Default response
    return 'AI response generated based on prompt analysis.';
  }

  private generateAlternativeSelector(
    context: any,
    intent: string
  ): string {
    const { domSnapshot, failedSelector } = context;

    // Analyze DOM and suggest better selector
    if (domSnapshot.includes('data-testid')) {
      return `[data-testid*="${intent}"]`;
    }
    if (domSnapshot.includes('aria-label')) {
      return `[aria-label*="${intent}"]`;
    }
    if (domSnapshot.includes('button')) {
      return `button:has-text("${intent}")`;
    }

    // Fallback to role-based
    return `[role="button"]:has-text("${intent}")`;
  }

  private generateTestCode(request: LLMRequest): string {
    const { businessFlow, expectedOutcomes } = request.context || {};

    return `
test('${businessFlow}', async ({ page }) => {
  // Navigate to application
  await page.goto('https://www.saucedemo.com');
  
  // ${businessFlow}
  // TODO: Implement test steps based on business flow
  
  // Verify: ${expectedOutcomes}
});
    `.trim();
  }

  private calculateConfidence(request: LLMRequest): number {
    // Higher confidence for more specific prompts
    const promptLength = request.prompt.length;
    const hasContext = !!request.context && Object.keys(request.context).length > 0;

    let confidence = 0.7; // Base confidence

    if (hasContext) confidence += 0.15;
    if (promptLength > 100) confidence += 0.1;
    if (promptLength > 200) confidence += 0.05;

    return Math.min(confidence, 0.95);
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

/**
 * Factory for creating LLM clients
 * In production, this would instantiate actual Azure OpenAI, Vertex AI, etc.
 */
export class LLMClientFactory {
  static create(config?: { provider?: string; enabled?: boolean }): LLMClient {
    const enabled = config?.enabled ?? process.env.AI_ENABLED === 'true';

    // Always return MockLLMClient for demonstration purposes
    return new MockLLMClient(enabled);
  }
}
