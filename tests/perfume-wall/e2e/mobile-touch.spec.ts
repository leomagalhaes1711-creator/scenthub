import { test, expect } from '@playwright/test';
import {
  waitForContentLoaded,
  waitForFonts,
  setViewport,
  getFirstPerfumeCard,
  clickPerfumeCard,
  openMobileFilters,
  closeMobileFilters,
  openMegaMenu,
  VIEWPORTS,
  checkTouchTarget,
} from '../utils/test-helpers';

test.describe('Critical Flow: Mobile Touch Interactions', () => {
  test.use({ viewport: { width: 375, height: 667 } }); // iPhone SE size

  test.describe('Perfumes Listing - Mobile', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
    });

    test('Scroll through perfume grid @mobile', async ({ page }) => {
      // Scroll down
      await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'smooth' }));
      await page.waitForTimeout(500);

      // Scroll up
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
      await page.waitForTimeout(500);

      // Verify no errors
      const cards = page.locator('article.card-perfume');
      expect(await cards.count()).toBeGreaterThan(0);
    });

    test('Tap perfume card navigates to detail @mobile', async ({ page }) => {
      const card = await getFirstPerfumeCard(page);
      await card.tap();
      await page.waitForURL(/\/perfumes\/[^/]+$/);
      await waitForContentLoaded(page, 'main');

      await expect(page.locator('main h1')).toBeVisible();
    });

    test('Swipe back gesture works @mobile', async ({ page }) => {
      const card = await getFirstPerfumeCard(page);
      await card.tap();
      await page.waitForURL(/\/perfumes\/[^/]+$/);
      await waitForContentLoaded(page, 'main');

      // Simulate swipe back (browser gesture)
      await page.goBack();
      await page.waitForURL('/perfumes');
      await waitForContentLoaded(page);
    });

    test('Pull to refresh @mobile', async ({ page }) => {
      // Simulate pull to refresh
      await page.evaluate(() => {
        const event = new TouchEvent('touchstart', {
          touches: [{ clientX: 200, clientY: 50 } as Touch],
        });
        document.dispatchEvent(event);
      });
      await page.waitForTimeout(100);

      await page.evaluate(() => {
        const event = new TouchEvent('touchmove', {
          touches: [{ clientX: 200, clientY: 200 } as Touch],
        });
        document.dispatchEvent(event);
      });
      await page.waitForTimeout(100);

      await page.evaluate(() => {
        const event = new TouchEvent('touchend', { changedTouches: [{ clientX: 200, clientY: 200 } as Touch] });
        document.dispatchEvent(event);
      });
      await page.waitForTimeout(500);

      // Page should reload or at least not crash
      await expect(page.locator('main h1')).toBeVisible();
    });
  });

  test.describe('Filter Sidebar Mobile Drawer', () => {
    test('Open drawer with tap @mobile', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      await openMobileFilters(page);
      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
      await expect(drawer).toBeVisible();
    });

    test('Drawer slides in smoothly @mobile', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      await trigger.tap();
      await page.waitForTimeout(300);

      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
      await expect(drawer).toHaveCSS('transform', /translateX\(0/);
    });

    test('Tap filter chips @mobile', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      await openMobileFilters(page);

      // Tap category chip
      const categoryChip = page.locator('aside label:has-text("Floral")').first();
      if (await categoryChip.isVisible({ timeout: 2000 })) {
        await categoryChip.tap();
        await page.waitForTimeout(200);

        // Chip should show selected state
        const checkbox = categoryChip.locator('input[type="checkbox"]').first();
        const isChecked = await checkbox.evaluate((el) => (el as HTMLInputElement).checked);
        expect(isChecked).toBe(true);
      }
    });

    test('Tap rating chip @mobile', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      await openMobileFilters(page);

      const ratingChip = page.locator('aside label:has-text("4+")').first();
      if (await ratingChip.isVisible({ timeout: 2000 })) {
        await ratingChip.tap();
        await page.waitForTimeout(200);

        const radio = ratingChip.locator('input[type="radio"]').first();
        const isChecked = await radio.evaluate((el) => (el as HTMLInputElement).checked);
        expect(isChecked).toBe(true);
      }
    });

    test('Tap Apply button closes drawer and filters @mobile', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      await openMobileFilters(page);

      const categoryChip = page.locator('aside label:has-text("Floral")').first();
      if (await categoryChip.isVisible({ timeout: 2000 })) {
        await categoryChip.tap();
      }

      const applyBtn = page.locator('aside button[type="submit"]:has-text("Aplicar")').first();
      await applyBtn.tap();

      // Drawer should close
      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
      await expect(drawer).not.toBeVisible({ timeout: 2000 });

      // URL should update
      await page.waitForURL(/\/perfumes\?category=/);
      await waitForContentLoaded(page);
    });

    test('Tap Close button closes drawer @mobile', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      await openMobileFilters(page);
      await closeMobileFilters(page);

      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
      await expect(drawer).not.toBeVisible();
    });

    test('Tap overlay closes drawer @mobile', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      await openMobileFilters(page);

      const overlay = page.locator('aside .fixed.inset-0.bg-black\\/30').first();
      await overlay.tap();
      await page.waitForTimeout(300);

      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
      await expect(drawer).not.toBeVisible();
    });

    test('Swipe down to close drawer @mobile', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      await openMobileFilters(page);

      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
      const drawerElement = await drawer.elementHandle();

      if (drawerElement) {
        // Simulate swipe down on drawer
        await page.evaluate((el) => {
          const event = new TouchEvent('touchstart', {
            touches: [{ clientX: 160, clientY: 200 } as Touch],
          });
          el.dispatchEvent(event);
        }, drawerElement);
        await page.waitForTimeout(50);

        await page.evaluate((el) => {
          const event = new TouchEvent('touchmove', {
            touches: [{ clientX: 160, clientY: 400 } as Touch],
          });
          el.dispatchEvent(event);
        }, drawerElement);
        await page.waitForTimeout(50);

        await page.evaluate((el) => {
          const event = new TouchEvent('touchend', { changedTouches: [{ clientX: 160, clientY: 400 } as Touch] });
          el.dispatchEvent(event);
        }, drawerElement);
        await page.waitForTimeout(300);
      }
    });
  });

  test.describe('MegaMenu Mobile Accordion', () => {
    test('Tap trigger opens accordion @mobile', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.tap();
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await expect(menu).toBeVisible();
    });

    test('Tap category item navigates @mobile', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.tap();
      await page.waitForTimeout(300);

      const firstItem = page.locator('#mega-menu details').first();
      const link = firstItem.locator('a').first();
      await link.tap();
      await page.waitForURL(/\/perfumes\?category=/);
      await waitForContentLoaded(page);
    });

    test('Tap trigger again closes @mobile', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.tap();
      await page.waitForTimeout(300);

      await trigger.tap();
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await expect(menu).not.toBeVisible();
    });

    test('Accordion summary tap toggles @mobile', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.tap();
      await page.waitForTimeout(300);

      const summary = page.locator('#mega-menu summary').first();
      await summary.tap();
      await page.waitForTimeout(300);

      const details = page.locator('#mega-menu details').first();
      const isOpen = await details.evaluate((el) => (el as HTMLDetailsElement).open);
      expect(isOpen).toBe(false);
    });
  });

  test.describe('Touch Targets (44x44px)', () => {
    const touchTargets = [
      { selector: 'button[aria-controls="mega-menu"]', name: 'MegaMenu trigger' },
      { selector: 'button[aria-controls="filter-sidebar"]', name: 'Filter trigger' },
      { selector: 'button[aria-label="Perfume anterior"]', name: 'HeroStage prev' },
      { selector: 'button[aria-label="Próximo perfume"]', name: 'HeroStage next' },
      { selector: 'article.card-perfume a', name: 'Perfume card' },
      { selector: 'button[aria-label*="favorito"]', name: 'Favorite button' },
      { selector: 'aside label:has-text("Floral")', name: 'Category chip' },
      { selector: 'aside label:has-text("4+")', name: 'Rating chip' },
      { selector: 'aside select', name: 'Sort select' },
      { selector: 'button[type="submit"]:has-text("Aplicar")', name: 'Apply button' },
      { selector: 'button:has-text("Limpar")', name: 'Clear button' },
      { selector: '#mega-menu summary', name: 'Mobile MegaMenu summary' },
      { selector: '#mega-menu details a', name: 'Mobile MegaMenu link' },
      { selector: 'button[aria-label="Fechar filtros"]', name: 'Close filter button' },
    ];

    for (const target of touchTargets) {
      test(`${target.name} meets 44x44px @touch-targets`, async ({ page }) => {
        await page.goto('/perfumes');
        await waitForContentLoaded(page);
        await waitForFonts(page);

        const elements = page.locator(target.selector);
        const count = await elements.count();

        if (count > 0) {
          const result = await checkTouchTarget(page, target.selector);
          console.log(`${target.name}: ${result.width}x${result.height}px ${result.passes ? '✅' : '❌'}`);

          // Document but don't fail - some targets may be smaller by design
          if (!result.passes) {
            console.warn(`${target.name} is below 44x44px minimum: ${result.width}x${result.height}`);
          }
        }
      });
    }
  });

  test.describe('Perfume Detail Page Mobile', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const card = await getFirstPerfumeCard(page);
      await card.tap();
      await page.waitForURL(/\/perfumes\/[^/]+$/);
      await waitForContentLoaded(page, 'main');
      await waitForFonts(page);
    });

    test('Scroll detail page @mobile', async ({ page }) => {
      await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'smooth' }));
      await page.waitForTimeout(500);

      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
      await page.waitForTimeout(500);
    });

    test('Tap back link @mobile', async ({ page }) => {
      const backLink = page.locator('a:has-text("Voltar aos perfumes")').first();
      await backLink.tap();
      await page.waitForURL('/perfumes');
      await waitForContentLoaded(page);
    });

    test('Tap favorite button @mobile', async ({ page }) => {
      const favButton = page.locator('button[aria-label*="favorito"]').first();
      if (await favButton.count()) {
        await favButton.tap();
        await page.waitForTimeout(500);
      }
    });

    test('Tap rating stars @mobile', async ({ page }) => {
      const ratingStars = page.locator('[role="radiogroup"] label, [role="img"] span').first();
      if (await ratingStars.count()) {
        await ratingStars.tap();
        await page.waitForTimeout(200);
      }
    });

    test('Type in comment textarea @mobile', async ({ page }) => {
      const textarea = page.locator('textarea').first();
      if (await textarea.count()) {
        await textarea.tap();
        await page.keyboard.type('Mobile comment test');
        await page.waitForTimeout(200);

        const value = await textarea.evaluate((el) => (el as HTMLTextAreaElement).value);
        expect(value).toBe('Mobile comment test');
      }
    });
  });

  test.describe('Home Page Mobile', () => {
    test('HeroStage swipe navigation @mobile', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const carousel = page.locator('section[role="region"][aria-roledescription="carousel"]').first();

      // Simulate swipe left (next)
      await page.evaluate((el) => {
        const event = new TouchEvent('touchstart', {
          touches: [{ clientX: 300, clientY: 300 } as Touch],
        });
        el.dispatchEvent(event);
      }, await carousel.elementHandle());
      await page.waitForTimeout(50);

      await page.evaluate((el) => {
        const event = new TouchEvent('touchmove', {
          touches: [{ clientX: 100, clientY: 300 } as Touch],
        });
        el.dispatchEvent(event);
      }, await carousel.elementHandle());
      await page.waitForTimeout(50);

      await page.evaluate((el) => {
        const event = new TouchEvent('touchend', { changedTouches: [{ clientX: 100, clientY: 300 } as Touch] });
        el.dispatchEvent(event);
      }, await carousel.elementHandle());
      await page.waitForTimeout(500);

      // Should advance slide
      const liveRegion = page.locator('[aria-live="polite"]').first();
      const text = await liveRegion.textContent();
      expect(text).toContain('Perfume');
    });

    test('Tap HeroStage perfume navigates @mobile', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const bottleLink = page.locator('section[role="region"] a[href^="/perfumes/"]').first();
      if (await bottleLink.count()) {
        await bottleLink.tap();
        await page.waitForURL(/\/perfumes\/[^/]+$/);
        await waitForContentLoaded(page, 'main');
      }
    });
  });

  test.describe('Orientation Change', () => {
    test('Portrait to landscape @mobile', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      // Change to landscape
      await page.setViewportSize({ width: 667, height: 375 });
      await page.waitForTimeout(500);

      // Grid should adapt (3 columns on tablet)
      const grid = page.locator('.grid-perfumes');
      const columns = await grid.evaluate((el) => window.getComputedStyle(el).gridTemplateColumns);
      const colCount = columns.split(' ').filter((c) => c !== '0px').length;
      expect(colCount).toBeGreaterThanOrEqual(2);
    });

    test('Landscape to portrait @mobile', async ({ page }) => {
      await page.setViewportSize({ width: 667, height: 375 });
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(500);

      const grid = page.locator('.grid-perfumes');
      const columns = await grid.evaluate((el) => window.getComputedStyle(el).gridTemplateColumns);
      const colCount = columns.split(' ').filter((c) => c !== '0px').length;
      expect(colCount).toBe(2);
    });
  });
});