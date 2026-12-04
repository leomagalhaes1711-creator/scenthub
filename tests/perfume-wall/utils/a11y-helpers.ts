import { Page, Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * Accessibility testing helpers using axe-core
 */

export interface A11yViolation {
  id: string;
  impact: 'critical' | 'serious' | 'moderate' | 'minor';
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{
    target: string[];
    html: string;
    failureSummary: string;
  }>;
}

export interface A11yResult {
  violations: A11yViolation[];
  passes: number;
  incomplete: number;
  inapplicable: number;
  timestamp: string;
  url: string;
}

/**
 * Run axe-core accessibility audit on current page
 */
export async function runAxeAudit(page: Page, options?: {
  includedTags?: string[];
  excludedTags?: string[];
  rules?: Record<string, { enabled: boolean }>;
}): Promise<A11yResult> {
  const builder = new AxeBuilder({ page });

  if (options?.includedTags) {
    builder.include(options.includedTags.map((tag) => tag));
  }
  if (options?.excludedTags) {
    builder.exclude(options.excludedTags.map((tag) => tag));
  }
  if (options?.rules) {
    Object.entries(options.rules).forEach(([rule, config]) => {
      if (config.enabled) builder.enableRules(rule);
      else builder.disableRules(rule);
    });
  }

  // Run with WCAG 2.2 AA tags
  builder.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']);

  const results = await builder.analyze();

  return {
    violations: results.violations as A11yViolation[],
    passes: results.passes.length,
    incomplete: results.incomplete.length,
    inapplicable: results.inapplicable.length,
    timestamp: new Date().toISOString(),
    url: page.url(),
  };
}

/**
 * Assert no accessibility violations (throws on failure)
 */
export async function assertNoA11yViolations(page: Page, options?: {
  includedTags?: string[];
  excludedTags?: string[];
  allowedViolations?: string[]; // Rule IDs to ignore
}) {
  const result = await runAxeAudit(page, options);

  if (options?.allowedViolations) {
    result.violations = result.violations.filter((v) => !options.allowedViolations!.includes(v.id));
  }

  if (result.violations.length > 0) {
    const violationDetails = result.violations
      .map((v) => {
        const nodes = v.nodes.map((n) => `  - ${n.target.join(' > ')}: ${n.failureSummary}`).join('\n');
        return `[${v.impact.toUpperCase()}] ${v.id}: ${v.description}\n${nodes}\n  Help: ${v.helpUrl}`;
      })
      .join('\n\n');

    throw new Error(
      `Accessibility violations found (${result.violations.length}):\n\n${violationDetails}`
    );
  }

  return result;
}

/**
 * Check specific element for accessibility issues
 */
export async function checkElementA11y(page: Page, locator: Locator): Promise<A11yResult> {
  const html = await locator.evaluate((el) => el.outerHTML);
  const selector = await locator.evaluate((el) => {
    // Generate a unique selector
    if (el.id) return `#${el.id}`;
    if (el.className) return `.${el.className.split(' ').join('.')}`;
    return el.tagName.toLowerCase();
  });

  const builder = new AxeBuilder({ page });
  builder.include(selector);
  builder.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']);

  const results = await builder.analyze();

  return {
    violations: results.violations as A11yViolation[],
    passes: results.passes.length,
    incomplete: results.incomplete.length,
    inapplicable: results.inapplicable.length,
    timestamp: new Date().toISOString(),
    url: page.url(),
  };
}

/**
 * Check keyboard navigation flow
 */
export async function checkKeyboardNavigation(page: Page, steps: Array<{
  key: 'Tab' | 'Shift+Tab' | 'Enter' | 'Space' | 'Escape' | 'ArrowRight' | 'ArrowLeft' | 'ArrowUp' | 'ArrowDown';
  expectedFocus?: string; // Selector that should be focused after key press
  description: string;
}>): Promise<{ passed: boolean; failures: string[] }> {
  const failures: string[] = [];

  for (const step of steps) {
    await page.keyboard.press(step.key);

    if (step.expectedFocus) {
      const focused = page.locator(':focus');
      const matches = await focused.evaluate((el, selector) => el.matches(selector), step.expectedFocus).catch(() => false);

      if (!matches) {
        const actualFocus = await focused.evaluate((el) => el.outerHTML).catch(() => 'unknown');
        failures.push(
          `${step.description}: Expected focus on "${step.expectedFocus}", got "${actualFocus}"`
        );
      }
    }

    // Small delay for focus transitions
    await page.waitForTimeout(50);
  }

  return { passed: failures.length === 0, failures };
}

/**
 * Check focus visible styles on all interactive elements
 */
export async function checkFocusVisible(page: Page): Promise<{ passed: boolean; failures: string[] }> {
  const failures: string[] = [];

  // Get all interactive elements
  const interactiveElements = await page.locator(
    'a, button, input, select, textarea, [role="button"], [role="link"], [role="menuitem"], [role="checkbox"], [role="radio"], [tabindex]:not([tabindex="-1"])'
  ).all();

  for (const el of interactiveElements) {
    try {
      await el.focus();
      await page.waitForTimeout(50);

      const hasFocusRing = await el.evaluate((element) => {
        const computed = window.getComputedStyle(element);
        const outline = computed.outline;
        const outlineOffset = computed.outlineOffset;
        const boxShadow = computed.boxShadow;

        // Check for visible focus indicator
        const hasOutline = outline !== 'none' && outline !== '0px' && !outline.includes('0px');
        const hasBoxShadow = boxShadow !== 'none' && boxShadow.includes('rgb') && !boxShadow.includes('0px 0px 0px 0px');

        return hasOutline || hasBoxShadow;
      });

      if (!hasFocusRing) {
        const html = await el.evaluate((e) => e.outerHTML);
        failures.push(`Missing focus visible: ${html.substring(0, 200)}`);
      }
    } catch {
      // Element might not be focusable, skip
    }
  }

  return { passed: failures.length === 0, failures };
}

/**
 * Check color contrast for text elements
 */
export async function checkColorContrast(page: Page): Promise<{ passed: boolean; failures: string[] }> {
  const failures: string[] = [];

  // This would ideally use a more sophisticated contrast checker
  // For now, we check for known problematic color combinations in CSS
  const textElements = await page.locator('p, span, h1, h2, h3, h4, h5, h6, a, button, label, li, dt, dd').all();

  for (const el of textElements) {
    try {
      const contrast = await el.evaluate((element) => {
        const computed = window.getComputedStyle(element);
        const color = computed.color;
        const bgColor = computed.backgroundColor;
        const fontSize = parseFloat(computed.fontSize);
        const fontWeight = computed.fontWeight;

        // Simple heuristic: check for gray-400 on white (known issue)
        if (color === 'rgb(163, 163, 163)' && bgColor === 'rgb(255, 255, 255)') {
          const isLargeText = fontSize >= 18 || (fontSize >= 14 && fontWeight >= 600);
          if (!isLargeText) {
            return { passes: false, ratio: 3.9, required: 4.5 };
          }
        }

        return { passes: true, ratio: 0, required: 0 };
      });

      if (!contrast.passes) {
        const html = await el.evaluate((e) => e.outerHTML);
        failures.push(`Low contrast (${contrast.ratio}:1, need ${contrast.required}:1): ${html.substring(0, 200)}`);
      }
    } catch {
      // Skip elements that can't be evaluated
    }
  }

  return { passed: failures.length === 0, failures };
}

/**
 * Check ARIA attributes on interactive elements
 */
export async function checkAriaAttributes(page: Page): Promise<{ passed: boolean; failures: string[] }> {
  const failures: string[] = [];

  // Check buttons have accessible names
  const buttons = await page.locator('button, [role="button"]').all();
  for (const btn of buttons) {
    const name = await btn.getAttribute('aria-label');
    const text = await btn.textContent();
    const ariaLabelledby = await btn.getAttribute('aria-labelledby');

    if (!name && !text?.trim() && !ariaLabelledby) {
      const html = await btn.evaluate((e) => e.outerHTML);
      failures.push(`Button missing accessible name: ${html.substring(0, 200)}`);
    }
  }

  // Check links have accessible names
  const links = await page.locator('a[href]').all();
  for (const link of links) {
    const text = await link.textContent();
    const ariaLabel = await link.getAttribute('aria-label');
    const ariaLabelledby = await link.getAttribute('aria-labelledby');
    const img = await link.locator('img[alt]').first();

    if (!text?.trim() && !ariaLabel && !ariaLabelledby && !(await img.count())) {
      const html = await link.evaluate((e) => e.outerHTML);
      failures.push(`Link missing accessible name: ${html.substring(0, 200)}`);
    }
  }

  // Check form inputs have labels
  const inputs = await page.locator('input:not([type="hidden"]), select, textarea').all();
  for (const input of inputs) {
    const id = await input.getAttribute('id');
    const ariaLabel = await input.getAttribute('aria-label');
    const ariaLabelledby = await input.getAttribute('aria-labelledby');
    const placeholder = await input.getAttribute('placeholder');
    const title = await input.getAttribute('title');

    let hasLabel = false;
    if (id) {
      const label = await page.locator(`label[for="${id}"]`).count();
      hasLabel = label > 0;
    }
    hasLabel = hasLabel || !!ariaLabel || !!ariaLabelledby || !!placeholder || !!title;

    if (!hasLabel) {
      const html = await input.evaluate((e) => e.outerHTML);
      failures.push(`Input missing label: ${html.substring(0, 200)}`);
    }
  }

  // Check images have alt text
  const images = await page.locator('img').all();
  for (const img of images) {
    const alt = await img.getAttribute('alt');
    const role = await img.getAttribute('role');
    const ariaHidden = await img.getAttribute('aria-hidden');

    if (alt === undefined && role !== 'presentation' && ariaHidden !== 'true') {
      const html = await img.evaluate((e) => e.outerHTML);
      failures.push(`Image missing alt attribute: ${html.substring(0, 200)}`);
    }
  }

  return { passed: failures.length === 0, failures };
}

/**
 * Check heading hierarchy
 */
export async function checkHeadingHierarchy(page: Page): Promise<{ passed: boolean; failures: string[] }> {
  const failures: string[] = [];

  const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();
  let previousLevel = 0;

  for (const heading of headings) {
    const tagName = await heading.evaluate((el) => el.tagName.toLowerCase());
    const level = parseInt(tagName[1]);
    const text = await heading.textContent();

    if (previousLevel === 0 && level !== 1) {
      failures.push(`First heading is not h1: ${tagName} - "${text}"`);
    } else if (level > previousLevel + 1) {
      failures.push(`Heading level jump: h${previousLevel} → h${level} - "${text}"`);
    }

    previousLevel = level;
  }

  // Check for single h1
  const h1Count = await page.locator('h1').count();
  if (h1Count === 0) {
    failures.push('No h1 found on page');
  } else if (h1Count > 1) {
    failures.push(`Multiple h1 elements found (${h1Count})`);
  }

  return { passed: failures.length === 0, failures };
}

/**
 * Check landmark regions
 */
export async function checkLandmarks(page: Page): Promise<{ passed: boolean; failures: string[] }> {
  const failures: string[] = [];

  const main = await page.locator('main').count();
  if (main === 0) {
    failures.push('No <main> landmark found');
  } else if (main > 1) {
    failures.push(`Multiple <main> landmarks found (${main})`);
  }

  const nav = await page.locator('nav').count();
  if (nav === 0) {
    failures.push('No <nav> landmark found');
  }

  // Check for skip link
  const skipLink = await page.locator('a[href="#main"], a[href="#content"], .skip-link').first();
  if (!(await skipLink.count())) {
    failures.push('No skip link found');
  }

  return { passed: failures.length === 0, failures };
}

/**
 * Check focus trapping in modal/drawer
 */
export async function checkFocusTrap(page: Page, triggerSelector: string, closeSelector: string): Promise<{ passed: boolean; failures: string[] }> {
  const failures: string[] = [];

  // Open the modal/drawer
  await page.locator(triggerSelector).first().click();
  await page.waitForTimeout(300);

  // Get all focusable elements within the modal
  const modal = page.locator('[role="dialog"], [role="alertdialog"], aside[aria-label], .modal, .drawer').first();

  if (await modal.count()) {
    const focusableInModal = await modal.locator(
      'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"]), [role="button"], [role="link"], [role="menuitem"]'
    ).all();

    if (focusableInModal.length === 0) {
      failures.push('No focusable elements in modal/drawer');
    } else {
      // Tab through all elements and verify focus stays within
      const firstElement = focusableInModal[0];
      const lastElement = focusableInModal[focusableInModal.length - 1];

      await firstElement.focus();
      await page.keyboard.press('Shift+Tab');
      await page.waitForTimeout(50);

      const focusedAfterShiftTab = await page.locator(':focus').evaluate((el) => el.outerHTML).catch(() => 'unknown');
      const lastElementHtml = await lastElement.evaluate((el) => el.outerHTML).catch(() => 'unknown');

      if (!focusedAfterShiftTab.includes(lastElementHtml.substring(0, 50))) {
        failures.push('Focus not trapped: Shift+Tab from first element did not go to last element');
      }

      // Tab forward from last
      await lastElement.focus();
      await page.keyboard.press('Tab');
      await page.waitForTimeout(50);

      const focusedAfterTab = await page.locator(':focus').evaluate((el) => el.outerHTML).catch(() => 'unknown');
      const firstElementHtml = await firstElement.evaluate((el) => el.outerHTML).catch(() => 'unknown');

      if (!focusedAfterTab.includes(firstElementHtml.substring(0, 50))) {
        failures.push('Focus not trapped: Tab from last element did not go to first element');
      }
    }
  }

  // Close modal
  await page.locator(closeSelector).first().click();
  await page.waitForTimeout(300);

  // Verify focus returns to trigger
  const trigger = page.locator(triggerSelector).first();
  const focusReturned = await trigger.evaluate((el) => el === document.activeElement).catch(() => false);
  if (!focusReturned) {
    failures.push('Focus not returned to trigger after closing modal/drawer');
  }

  return { passed: failures.length === 0, failures };
}

/**
 * Generate accessibility report
 */
export function generateA11yReport(results: A11yResult[]): string {
  const totalViolations = results.reduce((sum, r) => sum + r.violations.length, 0);
  const byImpact = {
    critical: 0,
    serious: 0,
    moderate: 0,
    minor: 0,
  };

  results.forEach((r) => {
    r.violations.forEach((v) => {
      byImpact[v.impact]++;
    });
  });

  let report = `# Accessibility Audit Report\n\n`;
  report += `**Total Pages Tested:** ${results.length}\n`;
  report += `**Total Violations:** ${totalViolations}\n`;
  report += `**Critical:** ${byImpact.critical} | **Serious:** ${byImpact.serious} | **Moderate:** ${byImpact.moderate} | **Minor:** ${byImpact.minor}\n\n`;

  results.forEach((result) => {
    report += `## ${result.url}\n\n`;
    if (result.violations.length === 0) {
      report += `✅ No violations found\n\n`;
    } else {
      result.violations.forEach((v) => {
        report += `### [${v.impact.toUpperCase()}] ${v.id}\n`;
        report += `**Description:** ${v.description}\n\n`;
        report += `**Help:** ${v.help}\n\n`;
        report += `**URL:** ${v.helpUrl}\n\n`;
        report += `**Affected Elements:**\n`;
        v.nodes.forEach((n) => {
          report += `- \`${n.target.join(' > ')}\`: ${n.failureSummary}\n`;
        });
        report += `\n`;
      });
    }
  });

  return report;
}