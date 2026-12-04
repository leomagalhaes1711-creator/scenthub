import { test, expect } from '@playwright/test';
import {
  setViewport,
  waitForFonts,
  waitForContentLoaded,
  waitForImages,
  takeFullPageScreenshot,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('Perfume Wall - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test.describe('Desktop Viewports', () => {
    VIEWPORTS.desktop && test('Full page @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await waitForFonts(page);
      await waitForImages(page, page.locator('.grid-perfumes'));
      await expect(page).toHaveScreenshot('perfume-wall-desktop-full.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    VIEWPORTS.laptop && test('Full page @visual @laptop', async ({ page }) => {
      await setViewport(page, 'laptop');
      await waitForFonts(page);
      await waitForImages(page, page.locator('.grid-perfumes'));
      await expect(page).toHaveScreenshot('perfume-wall-laptop-full.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    VIEWPORTS.largeDesktop && test('Full page @visual @large-desktop', async ({ page }) => {
      await setViewport(page, 'largeDesktop');
      await waitForFonts(page);
      await waitForImages(page, page.locator('.grid-perfumes'));
      await expect(page).toHaveScreenshot('perfume-wall-large-desktop-full.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });
  });

  test.describe('Tablet Viewports', () => {
    VIEWPORTS.tablet && test('Full page @visual @tablet', async ({ page }) => {
      await setViewport(page, 'tablet');
      await waitForFonts(page);
      await waitForImages(page, page.locator('.grid-perfumes'));
      await expect(page).toHaveScreenshot('perfume-wall-tablet-full.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });
  });

  test.describe('Mobile Viewports', () => {
    VIEWPORTS.mobile && test('Full page @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      await waitForFonts(page);
      await waitForImages(page, page.locator('.grid-perfumes'));
      await expect(page).toHaveScreenshot('perfume-wall-mobile-full.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });
  });

  test.describe('Component-Level: Perfume Grid', () => {
    test('Grid container @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const grid = page.locator('.grid-perfumes');
      await waitForImages(page, grid);
      await expect(grid).toHaveScreenshot('perfume-grid-desktop.png', {
        animations: 'disabled',
      });
    });

    test('Grid with 4 columns @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const grid = page.locator('.grid-perfumes');
      await waitForImages(page, grid);
      // Verify 4 columns
      const columns = await grid.evaluate((el) => {
        return window.getComputedStyle(el).gridTemplateColumns;
      });
      expect(columns.split(' ').length).toBe(4);
      await expect(grid).toHaveScreenshot('perfume-grid-4col.png', {
        animations: 'disabled',
      });
    });

    test('Grid with 3 columns @visual', async ({ page }) => {
      await setViewport(page, 'tablet');
      const grid = page.locator('.grid-perfumes');
      await waitForImages(page, grid);
      const columns = await grid.evaluate((el) => {
        return window.getComputedStyle(el).gridTemplateColumns;
      });
      expect(columns.split(' ').length).toBe(3);
      await expect(grid).toHaveScreenshot('perfume-grid-3col.png', {
        animations: 'disabled',
      });
    });

    test('Grid with 2 columns @visual', async ({ page }) => {
      await setViewport(page, 'mobile');
      const grid = page.locator('.grid-perfumes');
      await waitForImages(page, grid);
      const columns = await grid.evaluate((el) => {
        return window.getComputedStyle(el).gridTemplateColumns;
      });
      expect(columns.split(' ').length).toBe(2);
      await expect(grid).toHaveScreenshot('perfume-grid-2col.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('State Variations', () => {
    test('Loading state (skeletons) @visual', async ({ page }) => {
      // Intercept API to delay response
      await page.route('**/api/perfumes*', async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 5000));
        route.continue();
      });

      await page.goto('/perfumes');
      // Wait for skeletons to appear
      await page.waitForSelector('.skeleton-image', { state: 'visible' });
      await waitForFonts(page);
      await expect(page).toHaveScreenshot('perfume-wall-loading.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    test('Empty state @visual', async ({ page }) => {
      // Mock empty results
      await page.route('**/api/perfumes*', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ data: [], count: 0 }),
        });
      });

      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await expect(page).toHaveScreenshot('perfume-wall-empty.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    test('Filtered results @visual', async ({ page }) => {
      await page.goto('/perfumes?category=Floral');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await waitForImages(page, page.locator('.grid-perfumes'));
      await expect(page).toHaveScreenshot('perfume-wall-filtered.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    test('Search results @visual', async ({ page }) => {
      await page.goto('/perfumes?q=chanel');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await waitForImages(page, page.locator('.grid-perfumes'));
      await expect(page).toHaveScreenshot('perfume-wall-search.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });
  });

  test.describe('Header Section', () => {
    test('Page header @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const header = page.locator('main > header').first();
      await expect(header).toHaveScreenshot('perfume-wall-header.png', {
        animations: 'disabled',
      });
    });

    test('Results count @visual', async ({ page }) => {
      const countText = page.locator('main header p').first();
      await expect(countText).toHaveScreenshot('perfume-wall-results-count.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Filter Sidebar (Desktop)', () => {
    test('Sidebar closed @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const sidebar = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(sidebar).toHaveScreenshot('filter-sidebar-desktop-closed.png', {
        animations: 'disabled',
      });
    });

    test('Sidebar expanded categories @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const showMoreBtn = page.locator('button:has-text("Mostrar mais")').first();
      if (await showMoreBtn.isVisible({ timeout: 2000 })) {
        await showMoreBtn.click();
        await page.waitForTimeout(300);
      }
      const sidebar = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(sidebar).toHaveScreenshot('filter-sidebar-desktop-expanded.png', {
        animations: 'disabled',
      });
    });

    test('Sidebar with active filters @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      // Select a category filter
      const categoryOption = page.locator('label:has-text("Floral") input[type="checkbox"]').first();
      if (await categoryOption.isVisible({ timeout: 2000 })) {
        await categoryOption.check();
        await page.waitForTimeout(300);
      }
      const sidebar = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(sidebar).toHaveScreenshot('filter-sidebar-desktop-active.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Filter Sidebar (Mobile)', () => {
    test('Mobile filter trigger @visual', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      await expect(trigger).toHaveScreenshot('filter-trigger-mobile.png', {
        animations: 'disabled',
      });
    });

    test('Mobile filter drawer open @visual', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      await trigger.click();
      await page.waitForTimeout(300); // Drawer animation
      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(drawer).toHaveScreenshot('filter-drawer-mobile-open.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });
  });
});