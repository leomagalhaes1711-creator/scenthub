import { test, expect } from '@playwright/test';
import {
  setViewport,
  waitForFonts,
  waitForContentLoaded,
  openMobileFilters,
  closeMobileFilters,
  applyFilter,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('FilterSidebar - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test.describe('Desktop', () => {
    VIEWPORTS.desktop && test('Sidebar closed @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const sidebar = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(sidebar).toHaveScreenshot('filter-sidebar-desktop-closed.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Sidebar - search input @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const searchInput = page.locator('aside input[type="search"]').first();
      await expect(searchInput).toHaveScreenshot('filter-sidebar-search-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Sidebar - category section @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const categorySection = page.locator('aside:has-text("Categoria")').first();
      await expect(categorySection).toHaveScreenshot('filter-sidebar-category-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Sidebar - category expanded @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const showMoreBtn = page.locator('aside button:has-text("Mostrar mais")').first();
      if (await showMoreBtn.isVisible({ timeout: 2000 })) {
        await showMoreBtn.click();
        await page.waitForTimeout(300);
      }
      const categorySection = page.locator('aside:has-text("Categoria")').first();
      await expect(categorySection).toHaveScreenshot('filter-sidebar-category-expanded-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Sidebar - brand section @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const brandSection = page.locator('aside:has-text("Marca")').first();
      await expect(brandSection).toHaveScreenshot('filter-sidebar-brand-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Sidebar - min rating section @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const ratingSection = page.locator('aside:has-text("Avaliação mínima")').first();
      await expect(ratingSection).toHaveScreenshot('filter-sidebar-rating-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Sidebar - sort section @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const sortSection = page.locator('aside:has-text("Ordenar por")').first();
      await expect(sortSection).toHaveScreenshot('filter-sidebar-sort-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Sidebar - action buttons @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const actions = page.locator('aside .flex.flex-wrap.gap-3').first();
      await expect(actions).toHaveScreenshot('filter-sidebar-actions-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Sidebar - with active filter @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      // Select a category
      const categoryOption = page.locator('aside label:has-text("Floral") input[type="checkbox"]').first();
      if (await categoryOption.isVisible({ timeout: 2000 })) {
        await categoryOption.check();
        await page.waitForTimeout(300);
      }
      const sidebar = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(sidebar).toHaveScreenshot('filter-sidebar-active-filter-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Sidebar - chip selected state @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      // The selected chip should have black background, white text
      const selectedChip = page.locator('aside label.bg-black').first();
      if (await selectedChip.isVisible({ timeout: 2000 })) {
        await expect(selectedChip).toHaveScreenshot('filter-sidebar-chip-selected-desktop.png', {
          animations: 'disabled',
        });
      }
    });

    VIEWPORTS.desktop && test('Sidebar - chip unselected state @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const unselectedChip = page.locator('aside label.bg-white.border-gray-200').first();
      if (await unselectedChip.isVisible({ timeout: 2000 })) {
        await expect(unselectedChip).toHaveScreenshot('filter-sidebar-chip-unselected-desktop.png', {
          animations: 'disabled',
        });
      }
    });
  });

  test.describe('Tablet', () => {
    VIEWPORTS.tablet && test('Sidebar @visual @tablet', async ({ page }) => {
      await setViewport(page, 'tablet');
      const sidebar = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(sidebar).toHaveScreenshot('filter-sidebar-tablet.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Mobile', () => {
    VIEWPORTS.mobile && test('Filter trigger button @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      await expect(trigger).toHaveScreenshot('filter-trigger-mobile.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Filter drawer open @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      await openMobileFilters(page);
      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(drawer).toHaveScreenshot('filter-drawer-mobile-open.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Filter drawer - search @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      await openMobileFilters(page);
      const searchInput = page.locator('aside input[type="search"]').first();
      await expect(searchInput).toHaveScreenshot('filter-drawer-search-mobile.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Filter drawer - category @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      await openMobileFilters(page);
      const categorySection = page.locator('aside:has-text("Categoria")').first();
      await expect(categorySection).toHaveScreenshot('filter-drawer-category-mobile.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Filter drawer - close button @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      await openMobileFilters(page);
      const closeBtn = page.locator('aside button[aria-label="Fechar filtros"]').first();
      await expect(closeBtn).toHaveScreenshot('filter-drawer-close-mobile.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Filter drawer - overlay @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      await openMobileFilters(page);
      const overlay = page.locator('aside .fixed.inset-0.bg-black\\/30').first();
      await expect(page).toHaveScreenshot('filter-drawer-overlay-mobile.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });
  });

  test.describe('Filter Chips Interaction', () => {
    VIEWPORTS.desktop && test('Category chip hover @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const chip = page.locator('aside label:has-text("Floral")').first();
      if (await chip.isVisible({ timeout: 2000 })) {
        await chip.hover();
        await page.waitForTimeout(200);
        await expect(chip).toHaveScreenshot('filter-chip-hover-desktop.png', {
          animations: 'disabled',
        });
      }
    });

    VIEWPORTS.desktop && test('Category chip focus @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const chip = page.locator('aside label:has-text("Floral")').first();
      if (await chip.isVisible({ timeout: 2000 })) {
        await chip.focus();
        await page.waitForTimeout(100);
        await expect(chip).toHaveScreenshot('filter-chip-focus-desktop.png', {
          animations: 'disabled',
        });
      }
    });

    VIEWPORTS.desktop && test('Rating chip selected @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const ratingChip = page.locator('aside label:has-text("4+")').first();
      if (await ratingChip.isVisible({ timeout: 2000 })) {
        await ratingChip.click();
        await page.waitForTimeout(200);
        await expect(ratingChip).toHaveScreenshot('filter-rating-chip-selected-desktop.png', {
          animations: 'disabled',
        });
      }
    });
  });
});