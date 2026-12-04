import { Page, Locator, expect } from '@playwright/test';

/**
 * Test helper utilities for Perfume Wall testing
 */

// Viewport sizes for testing
export const VIEWPORTS = {
  mobile: { width: 375, height: 667 },
  tablet: { width: 768, height: 1024 },
  laptop: { width: 1024, height: 768 },
  desktop: { width: 1440, height: 900 },
  largeDesktop: { width: 1920, height: 1080 },
} as const;

export type ViewportName = keyof typeof VIEWPORTS;

/**
 * Set viewport and wait for layout to settle
 */
export async function setViewport(page: Page, viewport: ViewportName) {
  await page.setViewportSize(VIEWPORTS[viewport]);
  // Wait for any responsive transitions
  await page.waitForTimeout(300);
}

/**
 * Wait for fonts to load (prevents visual regression flakiness)
 */
export async function waitForFonts(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(100);
}

/**
 * Wait for images to load in a container
 */
export async function waitForImages(page: Page, container: Locator) {
  await container.evaluate((el) => {
    const images = el.querySelectorAll('img');
    return Promise.all(
      Array.from(images).map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve;
        });
      })
    );
  });
  await page.waitForTimeout(200);
}

/**
 * Wait for skeleton loaders to disappear (content loaded)
 */
export async function waitForContentLoaded(page: Page, containerSelector = '.grid-perfumes') {
  await page.waitForFunction(
    (sel) => {
      const container = document.querySelector(sel);
      if (!container) return true;
      const skeletons = container.querySelectorAll('.skeleton, .skeleton-image, .skeleton-title, .skeleton-text');
      return skeletons.length === 0;
    },
    containerSelector,
    { timeout: 30_000 }
  );
}

/**
 * Get all perfume cards on the page
 */
export async function getPerfumeCards(page: Page) {
  return page.locator('article.card-perfume');
}

/**
 * Get first visible perfume card
 */
export async function getFirstPerfumeCard(page: Page) {
  const cards = await getPerfumeCards(page);
  return cards.first();
}

/**
 * Hover over a perfume card and wait for hover effects
 */
export async function hoverPerfumeCard(page: Page, card: Locator) {
  await card.hover();
  // Wait for CSS transition (scale 400ms)
  await page.waitForTimeout(500);
}

/**
 * Click a perfume card and navigate to detail page
 */
export async function clickPerfumeCard(page: Page, card: Locator) {
  await card.locator('a').first().click();
  await page.waitForURL(/\/perfumes\/[^/]+$/);
  await waitForContentLoaded(page, 'main');
}

/**
 * Open FilterSidebar on mobile
 */
export async function openMobileFilters(page: Page) {
  const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
  await expect(trigger).toBeVisible();
  await trigger.click();
  await page.waitForTimeout(300); // Drawer animation
}

/**
 * Close FilterSidebar on mobile
 */
export async function closeMobileFilters(page: Page) {
  const closeBtn = page.locator('aside[aria-label="Filtros de perfumes"] button[aria-label="Fechar filtros"]').first();
  if (await closeBtn.isVisible({ timeout: 1000 })) {
    await closeBtn.click();
    await page.waitForTimeout(300);
  }
}

/**
 * Apply a filter in FilterSidebar
 */
export async function applyFilter(page: Page, filterType: 'category' | 'brand' | 'minRating', value: string) {
  // Find and click the filter option
  const filterOption = page.locator(`label:has-text("${value}") input[type="checkbox"], label:has-text("${value}") input[type="radio"]`).first();
  await expect(filterOption).toBeVisible({ timeout: 5_000 });
  await filterOption.check();

  // Click Apply button
  const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
  await expect(applyBtn).toBeEnabled();
  await applyBtn.click();

  // Wait for URL to update and results to reload
  await page.waitForURL(/perfumes\?.*/);
  await waitForContentLoaded(page);
}

/**
 * Clear all filters
 */
export async function clearFilters(page: Page) {
  const clearBtn = page.locator('button:has-text("Limpar")').first();
  if (await clearBtn.isVisible({ timeout: 2_000 })) {
    await clearBtn.click();
    await page.waitForURL('/perfumes');
    await waitForContentLoaded(page);
  }
}

/**
 * Open MegaMenu on desktop (hover)
 */
export async function openMegaMenu(page: Page) {
  const trigger = page.locator('button[aria-controls="mega-menu"]').first();
  await expect(trigger).toBeVisible();
  await trigger.hover();
  await page.waitForTimeout(300); // Menu animation
}

/**
 * Close MegaMenu
 */
export async function closeMegaMenu(page: Page) {
  await page.mouse.move(0, 0); // Move away from menu
  await page.waitForTimeout(200); // Close delay
}

/**
 * Navigate to a category via MegaMenu
 */
export async function navigateMegaMenuCategory(page: Page, categoryId: string) {
  await openMegaMenu(page);
  const categoryCard = page.locator(`[role="menuitem"]:has-text("${categoryId}")`).first();
  await expect(categoryCard).toBeVisible();
  await categoryCard.click();
  await page.waitForURL(/\/perfumes\?category=/);
  await waitForContentLoaded(page);
}

/**
 * Keyboard navigation helper - Tab to element
 */
export async function tabTo(page: Page, selector: string, maxTabs = 20) {
  for (let i = 0; i < maxTabs; i++) {
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    if (await focused.evaluate((el) => el.matches(selector)).catch(() => false)) {
      return focused;
    }
  }
  throw new Error(`Could not tab to ${selector} within ${maxTabs} tabs`);
}

/**
 * Check if element has visible focus ring
 */
export async function hasVisibleFocus(page: Page, selector: string) {
  const element = page.locator(selector).first();
  await element.focus();
  const styles = await element.evaluate((el) => {
    const computed = window.getComputedStyle(el);
    return {
      outline: computed.outline,
      outlineOffset: computed.outlineOffset,
      boxShadow: computed.boxShadow,
    };
  });
  return styles.outline !== 'none' || styles.boxShadow !== 'none';
}

/**
 * Take a full-page screenshot for visual regression
 */
export async function takeFullPageScreenshot(page: Page, name: string) {
  await waitForFonts(page);
  await page.waitForTimeout(500); // Let animations settle
  return page.screenshot({
    path: `tests/perfume-wall/baselines/${name}.png`,
    fullPage: true,
    animations: 'disabled',
  });
}

/**
 * Take element screenshot for visual regression
 */
export async function takeElementScreenshot(page: Page, locator: Locator, name: string) {
  await waitForFonts(page);
  await page.waitForTimeout(300);
  return locator.screenshot({
    path: `tests/perfume-wall/baselines/${name}.png`,
    animations: 'disabled',
  });
}

/**
 * Check for console errors
 */
export async function checkConsoleErrors(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    errors.push(err.message);
  });
  return errors;
}

/**
 * Wait for network idle (no pending requests for 500ms)
 */
export async function waitForNetworkIdle(page: Page, timeout = 5_000) {
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * Get computed style of an element
 */
export async function getComputedStyle(page: Page, selector: string, property: string) {
  return page.locator(selector).first().evaluate((el, prop) => {
    return window.getComputedStyle(el).getPropertyValue(prop);
  }, property);
}

/**
 * Measure element dimensions
 */
export async function getElementDimensions(page: Page, selector: string) {
  return page.locator(selector).first().evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return { width: rect.width, height: rect.height, x: rect.x, y: rect.y };
  });
}

/**
 * Check touch target size (minimum 44x44px)
 */
export async function checkTouchTarget(page: Page, selector: string) {
  const dims = await getElementDimensions(page, selector);
  return {
    width: dims.width,
    height: dims.height,
    passes: dims.width >= 44 && dims.height >= 44,
  };
}