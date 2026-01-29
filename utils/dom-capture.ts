/**
 * DOM Capture Utility
 * Captures relevant DOM sections for AI analysis
 */

import { Page } from 'playwright';

export class DOMCapture {
  /**
   * Capture relevant DOM section around a failed selector
   */
  async captureRelevantSection(page: Page, selector: string): Promise<string> {
    try {
      // Get DOM structure around the selector
      const domInfo = await page.evaluate(
        (sel) => {
          const getElementInfo = (el: Element) => {
            return {
              tag: el.tagName.toLowerCase(),
              id: el.id || null,
              classes: el.className || null,
              text: el.textContent?.trim().substring(0, 50) || null,
              ariaLabel: el.getAttribute('aria-label') || null,
              dataTestId: el.getAttribute('data-testid') || null,
              role: el.getAttribute('role') || null,
            };
          };

          try {
            // Try to find element or nearby elements
            const element = document.querySelector(sel);
            if (element) {
              return JSON.stringify(getElementInfo(element), null, 2);
            }

            // If not found, get parent container info
            const containers = document.querySelectorAll('form, nav, [role="main"], main');
            if (containers.length > 0) {
              return Array.from(containers)
                .slice(0, 3)
                .map((el) => getElementInfo(el))
                .map((info) => JSON.stringify(info, null, 2))
                .join('\n');
            }

            // Fallback: get all interactive elements
            const interactive = document.querySelectorAll(
              'button, a, input, select, [role="button"], [tabindex]'
            );
            return Array.from(interactive)
              .slice(0, 10)
              .map((el) => getElementInfo(el))
              .map((info) => JSON.stringify(info, null, 2))
              .join('\n');
          } catch {
            return 'DOM capture failed';
          }
        },
        selector
      );

      return domInfo;
    } catch (error) {
      return `Error capturing DOM: ${error}`;
    }
  }

  /**
   * Capture full page structure for analysis
   */
  async capturePageStructure(page: Page): Promise<string> {
    return await page.evaluate(() => {
      const getElementInfo = (el: Element) => {
        return {
          tag: el.tagName.toLowerCase(),
          id: el.id || null,
          classes: el.className || null,
          text: el.textContent?.trim().substring(0, 50) || null,
          ariaLabel: el.getAttribute('aria-label') || null,
          dataTestId: el.getAttribute('data-testid') || null,
          role: el.getAttribute('role') || null,
        };
      };

      const elements = Array.from(
        document.querySelectorAll('button, a, input, select, [role="button"]')
      ).slice(0, 20);

      return JSON.stringify(elements.map(getElementInfo), null, 2);
    });
  }
}
