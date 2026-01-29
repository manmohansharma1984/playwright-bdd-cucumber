/**
 * AI Orchestration Logic
 * Coordinates AI operations with governance and fallback strategies
 */

import { LLMClient, LLMRequest, LLMResponse } from './llm-client';
import { PromptTemplates, PromptContext } from './prompt-templates';
import { AIGovernance } from '../governance/ai-governance';
import { Logger } from '../utils/logger';

export interface OrchestrationConfig {
  enableAI: boolean;
  confidenceThreshold: number;
  maxRetries: number;
  timeout: number;
}

export class AIOrchestrator {
  private llmClient: LLMClient;
  private governance: AIGovernance;
  private config: OrchestrationConfig;
  private logger: Logger;

  constructor(
    llmClient: LLMClient,
    governance: AIGovernance,
    logger?: Logger,
    config?: Partial<OrchestrationConfig>
  ) {
    this.llmClient = llmClient;
    this.governance = governance;
    this.logger = logger || new Logger();
    this.config = {
      enableAI: config?.enableAI ?? true,
      confidenceThreshold: config?.confidenceThreshold ?? 0.75,
      maxRetries: config?.maxRetries ?? 1,
      timeout: config?.timeout ?? 10000,
      ...config,
    };
  }

  /**
   * Orchestrate self-healing locator request
   */
  async healLocator(context: PromptContext): Promise<{
    selector: string;
    confidence: number;
    usedAI: boolean;
  }> {
      if (!this.shouldUseAI()) {
        this.logger.warn('AI is disabled or unavailable for healing.');
        throw new Error('AI is disabled or unavailable');
      }

      // Check governance
      if (!this.governance.canInvokeAI('locator-healing')) {
        this.logger.warn('AI invocation blocked by governance policy for locator healing.');
        throw new Error('AI invocation blocked by governance policy');
      }

    // Build prompt
    this.logger.debug('Building LLM prompt for self-healing...', context);
    const prompt = PromptTemplates.selfHealingLocator(context);
    this.logger.debug('Generated LLM prompt:', { prompt: prompt.substring(0, 500) + '...' }); // Log truncated prompt
    const request: LLMRequest = {
      prompt,
      context,
      temperature: 0.3, // Lower temperature for deterministic selector generation
      maxTokens: 200,
    };

    try {
      this.logger.debug('Sending prompt to LLM client...', request);
      // Invoke AI with timeout
      const response = await this.invokeWithTimeout(request);
      this.logger.debug('Received response from LLM client:', response);

      // Validate confidence
      if (response.confidence && response.confidence < this.config.confidenceThreshold) {
        this.logger.warn(
          `Confidence ${response.confidence} below threshold ${this.config.confidenceThreshold} for selector healing.`
        );
        throw new Error(
          `Confidence ${response.confidence} below threshold ${this.config.confidenceThreshold}`
        );
      }

      // Record usage
      this.governance.recordUsage('locator-healing', {
        tokensUsed: response.tokensUsed || 0,
        success: true,
      });

      return {
        selector: this.extractSelector(response.content),
        confidence: response.confidence || 0.8,
        usedAI: true,
      };
    } catch (error) {
      // Record failure
      this.governance.recordUsage('locator-healing', {
        tokensUsed: 0,
        success: false,
      });

      throw error;
    }
  }

  /**
   * Orchestrate test generation request
   */
  async generateTest(context: PromptContext): Promise<string> {
    if (!this.shouldUseAI()) {
      this.logger.warn('AI is disabled or unavailable for test generation.');
      throw new Error('AI is disabled or unavailable');
    }

    if (!this.governance.canInvokeAI('test-generation')) {
      this.logger.warn('AI invocation blocked by governance policy for test generation.');
      throw new Error('AI invocation blocked by governance policy');
    }

    this.logger.debug('Building LLM prompt for test generation...', context);
    const prompt = PromptTemplates.testGeneration(context);
    this.logger.debug('Generated LLM prompt:', { prompt: prompt.substring(0, 500) + '...' });
    const request: LLMRequest = {
      prompt,
      context,
      temperature: 0.7,
      maxTokens: 2000,
    };

    try {
      this.logger.debug('Sending prompt to LLM client for test generation...', request);
      const response = await this.invokeWithTimeout(request);
      this.logger.debug('Received response from LLM client for test generation:', response);

      this.governance.recordUsage('test-generation', {
        tokensUsed: response.tokensUsed || 0,
        success: true,
      });

      return response.content;
    } catch (error) {
      this.governance.recordUsage('test-generation', {
        tokensUsed: 0,
        success: false,
      });
      this.logger.error('Test generation failed:', error);
      throw error;
    }
  }

  private shouldUseAI(): boolean {
    return (
      this.config.enableAI &&
      this.llmClient.isAvailable() &&
      this.governance.isAIEnabled()
    );
  }

  private async invokeWithTimeout(request: LLMRequest): Promise<LLMResponse> {
    return Promise.race([
      this.llmClient.sendPrompt(request),
      new Promise<LLMResponse>((_, reject) =>
        setTimeout(() => reject(new Error('AI request timeout')), this.config.timeout)
      ),
    ]);
  }

  private extractSelector(content: string): string {
    // Extract selector from AI response
    // AI should return just the selector, but handle various formats
    const lines = content.split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      // Look for common selector patterns
      if (
        trimmed.startsWith('[') ||
        trimmed.startsWith('text=') ||
        trimmed.startsWith('#') ||
        trimmed.startsWith('.') ||
        trimmed.includes('button') ||
        trimmed.includes('input')
      ) {
        return trimmed.replace(/['"]/g, '').trim();
      }
    }
    // Fallback: return first non-empty line
    return lines.find((l) => l.trim().length > 0)?.trim() || content.trim();
  }
}