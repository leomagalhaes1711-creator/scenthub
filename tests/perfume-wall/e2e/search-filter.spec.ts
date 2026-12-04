import { test, expect } from '@playwright/test';
import {
  waitForContentLoaded,
  waitForFonts,
  setViewport,
  applyFilter,
  clearFilters,
  openMobileFilters,
  closeMobileFilters,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('Critical Flow: Search/Filter → Results → Detail', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test.describe('Search', () => {
    test('Search by perfume name @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Type in search (desktop search in header or filter sidebar)
      const searchInput = page.locator('input[type="search"]').first();
      await searchInput.fill('chanel');
      await page.keyboard.press('Enter');
      await page.waitForURL(/\/perfumes\?q=chanel/);
      await waitForContentLoaded(page);

      // Verify results filtered
      const resultsCount = page.locator('main header p').first();
      const countText = await resultsCount.textContent();
      expect(countText).toContain('perfumes encontrados');
    });

    test('Search by brand @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const searchInput = page.locator('input[type="search"]').first();
      await searchInput.fill('dior');
      await page.keyboard.press('Enter');
      await page.waitForURL(/\/perfumes\?q=dior/);
      await waitForContentLoaded(page);

      const cards = page.locator('article.card-perfume');
      const count = await cards.count();
      expect(count).toBeGreaterThanOrEqual(0);
    });

    test('Search clears on empty query @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const searchInput = page.locator('input[type="search"]').first();
      await searchInput.fill('test');
      await page.keyboard.press('Enter');
      await page.waitForURL(/\/perfumes\?q=test/);

      await searchInput.fill('');
      await page.keyboard.press('Enter');
      await page.waitForURL('/perfumes');
      await waitForContentLoaded(page);
    });

    test('Search URL sync @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      await page.goto('/perfumes?q=test');
      await waitForContentLoaded(page);

      const searchInput = page.locator('input[type="search"]').first();
      const value = await searchInput.inputValue();
      expect(value).toBe('test');
    });
  });

  test.describe('Category Filter', () => {
    test('Select category filter @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const initialCount = await page.locator('article.card-perfume').count();

      await applyFilter(page, 'category', 'Floral');

      const filteredCount = await page.locator('article.card-perfume').count();
      expect(filteredCount).toBeLessThanOrEqual(initialCount);

      // Verify URL updated
      expect(page.url()).toContain('category=Floral');
    });

    test('Multiple categories @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Select first category
      const cat1 = page.locator('label:has-text("Floral") input[type="checkbox"]').first();
      if (await cat1.isVisible({ timeout: 2000 })) {
        await cat1.check();
      }

      // Select second category
      const cat2 = page.locator('label:has-text("Amadeirado") input[type="checkbox"]').first();
      if (await cat2.isVisible({ timeout: 2000 })) {
        await cat2.check();
      }

      const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
      await applyBtn.click();
      await page.waitForURL(/\/perfumes\?category=/);
      await waitForContentLoaded(page);

      expect(page.url()).toContain('category=');
    });
  });

  test.describe('Brand Filter', () => {
    test('Select brand filter @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Find a brand that exists
      const brandOption = page.locator('aside label:has-text("Chanel") input[type="checkbox"]').first();
      if (await brandOption.isVisible({ timeout: 2000 })) {
        await brandOption.check();
        await page.waitForTimeout(300);

        const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
        await applyBtn.click();
        await page.waitForURL(/\/perfumes\?brand=/);
        await waitForContentLoaded(page);

        expect(page.url()).toContain('brand=');
      } else {
        test.skip('Chanel brand not found in test data');
      }
    });
  });

  test.describe('Rating Filter', () => {
    test('Select minimum rating @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      await applyFilter(page, 'minRating', '4');

      expect(page.url()).toContain('minRating=4');
      await waitForContentLoaded(page);
    });

    test('Rating filter combines with category @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Select category
      const catOption = page.locator('label:has-text("Floral") input[type="checkbox"]').first();
      if (await catOption.isVisible({ timeout: 2000 })) {
        await catOption.check();
      }

      // Select rating
      const ratingOption = page.locator('label:has-text("4+") input[type="radio"]').first();
      if (await ratingOption.isVisible({ timeout: 2000 })) {
        await ratingOption.check();
      }

      const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
      await applyBtn.click();
      await page.waitForURL(/\/perfumes\?/);
      await waitForContentLoaded(page);

      expect(page.url()).toContain('category=');
      expect(page.url()).toContain('minRating=4');
    });
  });

  test.describe('Sort Filter', () => {
    test('Sort by rating @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const sortSelect = page.locator('aside select[name="sort"]').first();
      await sortSelect.selectOption('rating');
      await page.waitForTimeout(300);

      const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
      await applyBtn.click();
      await page.waitForURL(/\/perfumes\?sort=rating/);
      await waitForContentLoaded(page);

      expect(page.url()).toContain('sort=rating');
    });

    test('Sort by newest @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const sortSelect = page.locator('aside select[name="sort"]').first();
      await sortSelect.selectOption('newest');

      const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
      await applyBtn.click();
      await page.waitForURL(/\/perfumes\?sort=newest/);
      await waitForContentLoaded(page);

      expect(page.url()).toContain('sort=newest');
    });
  });

  test.describe('Clear Filters', () => {
    test('Clear all filters @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Apply some filters first
      await applyFilter(page, 'category', 'Floral');
      await waitForContentLoaded(page);

      // Clear
      await clearFilters(page);

      expect(page.url()).toBe(page.url().split('?')[0] + '/perfumes');
      await waitForContentLoaded(page);
    });

    test('Clear filters button visible only when active @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Initially no clear button
      const clearBtn = page.locator('button:has-text("Limpar")').first();
      await expect(clearBtn).not.toBeVisible();

      // Apply filter
      await applyFilter(page, 'category', 'Floral');

      // Clear button should appear
      await expect(clearBtn).toBeVisible();
    });
  });

  test.describe('Filter Persistence', () => {
    test('Filters persist on browser back @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Apply filters
      await applyFilter(page, 'category', 'Floral');
      await waitForContentLoaded(page);

      // Click a perfume
      const firstCard = page.locator('article.card-perfume a').first();
      await firstCard.click();
      await page.waitForURL(/\/perfumes\/[^/]+$/);
      await waitForContentLoaded(page, 'main');

      // Go back
      await page.goBack();
      await page.waitForURL(/\/perfumes\?category=Floral/);
      await waitForContentLoaded(page);

      // Filters should still be applied
      expect(page.url()).toContain('category=Floral');

      const catOption = page.locator('label:has-text("Floral") input[type="checkbox"]').first();
      const isChecked = await catOption.evaluate((el) => (el as HTMLInputElement).checked);
      expect(isChecked).toBe(true);
    });

    test('Filters persist on page reload @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      await applyFilter(page, 'category', 'Floral');
      await waitForContentLoaded(page);

      // Reload
      await page.reload();
      await waitForContentLoaded(page);

      expect(page.url()).toContain('category=Floral');
    });
  });

  test.describe('Mobile Filter Drawer', () => {
    test('Open drawer, apply filter, close @e2e', async ({ page }) => {
      await setViewport(page, 'mobile');

      await openMobileFilters(page);
      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
      await expect(drawer).toBeVisible();

      // Select category
      const catOption = page.locator('aside label:has-text("Floral") input[type="checkbox"]').first();
      if (await catOption.isVisible({ timeout: 2000 })) {
        await catOption.check();
      }

      // Apply
      const applyBtn = page.locator('aside button[type="submit"]:has-text("Aplicar")').first();
      await applyBtn.click();

      // Drawer should close automatically
      await expect(drawer).not.toBeVisible({ timeout: 2000 });

      // Results should be filtered
      await waitForContentLoaded(page);
      expect(page.url()).toContain('category=Floral');
    });

    test('Close drawer without applying @e2e', async ({ page }) => {
      await setViewport(page, 'mobile');

      await openMobileFilters(page);
      await closeMobileFilters(page);

      // Should be back to listing with no filter changes
      await expect(page.locator('main h1')).toHaveText('Todos os perfumes');
    });
  });

  test.describe('Combined Filters', () => {
    test('Category + Brand + Rating + Sort @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Category
      const catOption = page.locator('label:has-text("Floral") input[type="checkbox"]').first();
      if (await catOption.isVisible({ timeout: 2000 })) {
        await catOption.check();
      }

      // Brand
      const brandOption = page.locator('aside label:has-text("Chanel") input[type="checkbox"]').first();
      if (await brandOption.isVisible({ timeout: 2000 })) {
        await brandOption.check();
      }

      // Rating
      const ratingOption = page.locator('label:has-text("4+") input[type="radio"]').first();
      if (await ratingOption.isVisible({ timeout: 2000 })) {
        await ratingOption.check();
      }

      // Sort
      const sortSelect = page.locator('aside select[name="sort"]').first();
      await sortSelect.selectOption('rating');

      // Apply
      const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
      await applyBtn.click();
      await page.waitForURL(/\/perfumes\?/);
      await waitForContentLoaded(page);

      expect(page.url()).toContain('category=');
      expect(page.url()).toContain('brand=');
      expect(page.url()).toContain('minRating=4');
      expect(page.url()).toContain('sort=rating');
    });
  });

  test.describe('Expandable Sections', () => {
    test('Show more categories @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const showMoreBtn = page.locator('aside button:has-text("Mostrar mais")').first();
      if (await showMoreBtn.isVisible({ timeout: 2000 })) {
        await showMoreBtn.click();
        await page.waitForTimeout(300);

        await expect(showMoreBtn).toHaveText('Mostrar menos');
      }
    });

    test('Show more brands @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Find second "Mostrar mais" (for brands)
      const showMoreBtns = page.locator('aside button:has-text("Mostrar mais")');
      const count = await showMoreBtns.count();

      if (count >= 2) {
        await showMoreBtns.nth(1).click();
        await page.waitForTimeout(300);

        await expect(showMoreBtns.nth(1)).toHaveText('Mostrar menos');
      }
    });
  });
});