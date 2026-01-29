/**
 * Self-Healing Locator Mechanism
 * Automatically fixes broken selectors using AI/GenAI
 */

import { Page, Locator } from 'playwright';
import { AIOrchestrator } from '../ai/orchestrator';
import { DOMCapture } from '../utils/dom-capture';
import { Logger } from '../utils/logger';

export interface HealingContext {
  failedSelector: string;
  intent: string;
  elementType?: string;
  page?: Page;
}

export interface HealingResult {
  success: boolean;
  newSelector?: string;
  confidence?: number;
  usedAI: boolean;
  error?: string;
}

export class SelfHealingLocator {
  private orchestrator: AIOrchestrator;
  private domCapture: DOMCapture;
  private logger: Logger;
  private healingHistory: Map<string, HealingResult> = new Map();

  constructor(orchestrator: AIOrchestrator, logger?: Logger) {
    this.orchestrator = orchestrator;
    this.domCapture = new DOMCapture();
    this.logger = logger || new Logger();
  }

  /**
   * Attempt to heal a broken selector
   */
  async heal(context: HealingContext): Promise<HealingResult> {
    const { failedSelector, intent, elementType, page } = context;

    if (!page) {
      return {
        success: false,
        usedAI: false,
        error: 'Page context required for healing',
      };
    }

    // Check healing history
    const cacheKey = `${failedSelector}:${intent}`;
    const cached = this.healingHistory.get(cacheKey);
    if (cached && cached.success) {
      this.logger.info(`Using cached healing result for: ${failedSelector}`);
      return cached;
    }

    try {
      // Capture DOM snapshot
      const domSnapshot = await this.domCapture.captureRelevantSection(page, failedSelector);

      // Extract element type if not provided
      const detectedElementType = elementType || this.detectElementType(failedSelector);

      // Invoke AI orchestration (this is where the LLM is conceptually called)
      this.logger.debug(
        `Invoking AI Orchestrator for healing:`, { failedSelector, intent, elementType: detectedElementType, domSnapshot: domSnapshot.substring(0, 200) + '...' } // Log truncated DOM snapshot
      );
      const result = await this.orchestrator.healLocator({
        failedSelector,
        intent,
        elementType: detectedElementType,
        domSnapshot,
      });
      this.logger.debug(
        `AI Orchestrator healing response:`, result
      );

      // Validate the new selector
      const isValid = await this.validateSelector(page, result.selector);

      if (!isValid) {
        return {
          success: false,
          usedAI: true,
          error: 'AI-generated selector is invalid',
        };
      }

      const healingResult: HealingResult = {
        success: true,
        newSelector: result.selector,
        confidence: result.confidence,
        usedAI: true,
      };

      // Cache successful healing
      this.healingHistory.set(cacheKey, healingResult);

      this.logger.info(
        `Selector healed: ${failedSelector} -> ${result.selector} (confidence: ${result.confidence})`
      );

      return healingResult;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`Healing failed for ${failedSelector}: ${errorMessage}`);

      return {
        success: false,
        usedAI: true,
        error: errorMessage,
      };
    }
  }

  /**
   * Enhanced locator that automatically heals on failure
   */
  async getLocator(
    page: Page,
    selector: string,
    intent: string = 'interact'
  ): Promise<Locator> {
    try {
      // First attempt with original selector
      const locator = page.locator(selector);
      await locator.waitFor({ state: 'attached', timeout: 5000 });
      return locator;
    } catch (error) {
      // Selector failed, attempt healing
      this.logger.warn(`Selector failed: ${selector}, attempting to heal...`);

      try {
        const healingResult = await this.heal({
          failedSelector: selector,
          intent,
          page,
        });

        if (healingResult.success && healingResult.newSelector) {
          this.logger.info(`Using healed selector: ${healingResult.newSelector}`);
          const healedLocator = page.locator(healingResult.newSelector);
          await healedLocator.waitFor({ state: 'attached', timeout: 5000 });
          return healedLocator;
        }
      } catch (healingError) {
        // Healing failed, log and continue to fallback
        this.logger.warn(`Healing failed: ${healingError}`);
      }

      // If healing failed or AI unavailable, try standard Playwright fallback
      // Try common alternative selectors
      const fallbackSelectors = this.generateFallbackSelectors(selector, intent);
      for (const fallback of fallbackSelectors) {
        try {
          const locator = page.locator(fallback);
          const count = await locator.count();
          if (count > 0) {
            this.logger.info(`Using fallback selector: ${fallback}`);
            return locator.first();
          }
        } catch {
          continue;
        }
      }

      // All attempts failed, throw original error
      throw new Error(`Locator failed: ${selector}. All healing and fallback attempts failed.`);
    }
  }

  private generateFallbackSelectors(selector: string, intent: string): string[] {
    const fallbacks: string[] = [];
    
    // Try text-based selectors
    if (intent.includes('cart') || intent.includes('item')) {
      fallbacks.push('.cart_item', '.inventory_item', '[class*="cart"]', '[class*="item"]');
    }
    
    // Try data-testid variations
    if (selector.includes('data-test')) {
      const testId = selector.match(/data-test="([^"]+)"/)?.[1];
      if (testId) {
        fallbacks.push(`[data-testid="${testId}"]`, `[data-test="${testId}"]`);
      }
    }
    
    return fallbacks;
  }

  private detectElementType(selector: string): string {
    if (selector.includes('button')) return 'button';
    if (selector.includes('input')) return 'input';
    if (selector.includes('link') || selector.startsWith('a')) return 'link';
    if (selector.includes('select')) return 'select';
    return 'element';
  }

  private async validateSelector(page: Page, selector: string): Promise<boolean> {
    try {
      const locator = page.locator(selector);
      const count = await locator.count();
      return count > 0;
    } catch {
      return false;
    }
  }

  clearHistory(): void {
    this.healingHistory.clear();
  }
}