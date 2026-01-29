/**
 * AI Governance Framework
 * Controls AI usage, costs, and ensures enterprise readiness
 */

import { Logger } from '../utils/logger';

export interface GovernancePolicy {
  enabled: boolean;
  maxCostPerDay: number;
  maxRequestsPerDay: number;
  confidenceThreshold: number;
  allowedOperations: string[];
  requireApproval: boolean;
}

export interface UsageRecord {
  operation: string;
  tokensUsed: number;
  cost: number;
  success: boolean;
  timestamp: string;
}

export class AIGovernance {
  private policy: GovernancePolicy;
  private usage: UsageRecord[] = [];
  private logger: Logger;
  private dailyCost: number = 0;
  private dailyRequests: number = 0;
  private lastResetDate: string;

  constructor(policy?: Partial<GovernancePolicy>, logger?: Logger) {
    this.policy = {
      enabled: true,
      maxCostPerDay: 50, // USD
      maxRequestsPerDay: 1000,
      confidenceThreshold: 0.75,
      allowedOperations: ['locator-healing', 'test-generation', 'selector-analysis'],
      requireApproval: false,
      ...policy,
    };
    this.logger = logger || new Logger();
    this.lastResetDate = new Date().toISOString().split('T')[0];
  }

  /**
   * Check if AI can be invoked for a specific operation
   */
  canInvokeAI(operation: string): boolean {
    this.resetDailyCountersIfNeeded();

    if (!this.policy.enabled) {
      this.logger.warn('AI is disabled by policy');
      return false;
    }

    if (!this.policy.allowedOperations.includes(operation)) {
      this.logger.warn(`Operation ${operation} is not allowed`);
      return false;
    }

    if (this.dailyRequests >= this.policy.maxRequestsPerDay) {
      this.logger.warn(
        `Daily request limit reached: ${this.dailyRequests}/${this.policy.maxRequestsPerDay}`
      );
      return false;
    }

    // Estimate cost (simplified - in production, use actual pricing)
    const estimatedCost = this.estimateCost(operation);
    if (this.dailyCost + estimatedCost > this.policy.maxCostPerDay) {
      this.logger.warn(
        `Cost limit would be exceeded: $${this.dailyCost + estimatedCost} > $${this.policy.maxCostPerDay}`
      );
      return false;
    }

    return true;
  }

  /**
   * Record AI usage
   */
  recordUsage(operation: string, details: { tokensUsed: number; success: boolean }): void {
    this.resetDailyCountersIfNeeded();

    const cost = this.calculateCost(details.tokensUsed);
    const record: UsageRecord = {
      operation,
      tokensUsed: details.tokensUsed,
      cost,
      success: details.success,
      timestamp: new Date().toISOString(),
    };

    this.usage.push(record);
    this.dailyCost += cost;
    this.dailyRequests += 1;

    this.logger.info(`AI usage recorded: ${operation}`, {
      aiOperation: true,
      tokensUsed: details.tokensUsed,
      cost,
      success: details.success,
    });
  }

  /**
   * Check if AI is enabled
   */
  isAIEnabled(): boolean {
    return this.policy.enabled;
  }

  /**
   * Get usage statistics
   */
  getUsageStats(): {
    totalRequests: number;
    totalCost: number;
    dailyRequests: number;
    dailyCost: number;
    operations: Record<string, number>;
  } {
    const operations: Record<string, number> = {};
    this.usage.forEach((record) => {
      operations[record.operation] = (operations[record.operation] || 0) + 1;
    });

    return {
      totalRequests: this.usage.length,
      totalCost: this.usage.reduce((sum, r) => sum + r.cost, 0),
      dailyRequests: this.dailyRequests,
      dailyCost: this.dailyCost,
      operations,
    };
  }

  private resetDailyCountersIfNeeded(): void {
    const today = new Date().toISOString().split('T')[0];
    if (today !== this.lastResetDate) {
      this.dailyCost = 0;
      this.dailyRequests = 0;
      this.lastResetDate = today;
    }
  }

  private estimateCost(operation: string): number {
    // Simplified cost estimation
    // In production, use actual provider pricing
    const avgTokens = {
      'locator-healing': 200,
      'test-generation': 1500,
      'selector-analysis': 300,
    };
    const tokens = avgTokens[operation as keyof typeof avgTokens] || 500;
    return this.calculateCost(tokens);
  }

  private calculateCost(tokens: number): number {
    // Simplified: $0.03 per 1K tokens (GPT-4 pricing)
    return (tokens / 1000) * 0.03;
  }
}