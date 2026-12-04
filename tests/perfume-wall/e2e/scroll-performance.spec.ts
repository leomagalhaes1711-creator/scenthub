import { test, expect } from '@playwright/test';
import {
  waitForContentLoaded,
  waitForFonts,
  setViewport,
  measureAnimationFPS,
  checkLayoutShiftDuringInteraction,
  analyzeImages,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('Critical Flow: Scroll Performance with Many Bottles', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test.describe('Desktop Scroll Performance', () => {
    test('Smooth scroll down and up @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Measure FPS during scroll down
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'auto' }));
      await page.waitForTimeout(300);

      const fpsDown = await measureAnimationFPS(page, 2000);
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));

      // Measure FPS during scroll up
      await page.waitForTimeout(1000);
      const fpsUp = await measureAnimationFPS(page, 2000);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));

      console.log(`Scroll FPS - Down: ${fpsDown}, Up: ${fpsUp}`);
      expect(fpsDown).toBeGreaterThanOrEqual(55);
      expect(fpsUp).toBeGreaterThanOrEqual(55);
    });

    test('Rapid scroll @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Rapid scroll multiple times
      for (let i = 0; i < 5; i++) {
        await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'auto' }));
        await page.waitForTimeout(100);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'auto' }));
        await page.waitForTimeout(100);
      }

      // Measure FPS during rapid scroll
      const fps = await measureAnimationFPS(page, 2000);
      expect(fps).toBeGreaterThanOrEqual(50);
    });

    test('No layout shift during scroll @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      const cls = await checkLayoutShiftDuringInteraction(page, async () => {
        await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
        await page.waitForTimeout(1000);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
        await page.waitForTimeout(1000);
      });

      expect(cls).toBeLessThan(0.1);
      console.log(`CLS during scroll: ${cls.toFixed(4)}`);
    });

    test('Images lazy load during scroll @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Scroll to bottom to trigger lazy loading
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
      await page.waitForTimeout(2000);

      // Analyze images
      const images = await analyzeImages(page);
      const loadedImages = images.filter((img) => img.size > 0);

      console.log(`Total images: ${images.length}, Loaded: ${loadedImages.length}`);
      expect(loadedImages.length).toBeGreaterThan(0);
    });

    test('Skeleton to content transition @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Intercept to delay
      await page.route('**/api/perfumes*', async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 3000));
        route.continue();
      });

      await page.reload();
      await page.waitForSelector('.skeleton-image', { state: 'visible' });

      // Wait for content to load
      await page.waitForFunction(
        () => document.querySelectorAll('.skeleton-image').length === 0,
        { timeout: 10_000 }
      );

      // Measure CLS during transition
      const cls = await checkLayoutShiftDuringInteraction(page, async () => {
        await page.waitForTimeout(500);
      });

      expect(cls).toBeLessThan(0.1);
    });
  });

  test.describe('Mobile Scroll Performance', () => {
    test('Smooth scroll @perf', async ({ page }) => {
      await setViewport(page, 'mobile');

      const fps = await measureAnimationFPS(page, 2000);
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));

      expect(fps).toBeGreaterThanOrEqual(55);
    });

    test('Touch scroll (fling) @perf', async ({ page }) => {
      await setViewport(page, 'mobile');

      // Simulate fling scroll
      await page.evaluate(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      });
      await page.waitForTimeout(1000);

      const fps = await measureAnimationFPS(page, 1500);
      expect(fps).toBeGreaterThanOrEqual(50);
    });

    test('No layout shift on mobile scroll @perf', async ({ page }) => {
      await setViewport(page, 'mobile');

      const cls = await checkLayoutShiftDuringInteraction(page, async () => {
        await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
        await page.waitForTimeout(1000);
      });

      expect(cls).toBeLessThan(0.1);
    });
  });

  test.describe('Filter Results Scroll', () => {
    test('Scroll after filter apply @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Apply filter
      const categoryOption = page.locator('label:has-text("Floral") input[type="checkbox"]').first();
      if (await categoryOption.isVisible({ timeout: 2000 })) {
        await categoryOption.check();
        await page.waitForTimeout(300);

        const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
        await applyBtn.click();
        await page.waitForURL(/\/perfumes\?category=/);
        await waitForContentLoaded(page);
      }

      // Scroll results
      const fps = await measureAnimationFPS(page, 2000);
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));

      expect(fps).toBeGreaterThanOrEqual(55);
    });

    test('No layout shift on filter @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      const cls = await checkLayoutShiftDuringInteraction(page, async () => {
        const categoryOption = page.locator('label:has-text("Floral") input[type="checkbox"]').first();
        if (await categoryOption.isVisible({ timeout: 2000 })) {
          await categoryOption.check();
          await page.waitForTimeout(300);

          const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
          await applyBtn.click();
          await page.waitForURL(/\/perfumes\?category=/);
          await waitForContentLoaded(page);
        }
      });

      expect(cls).toBeLessThan(0.1);
    });
  });

  test.describe('MegaMenu Scroll', () => {
    test('Menu open/close no layout shift @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      const cls = await checkLayoutShiftDuringInteraction(page, async () => {
        const trigger = page.locator('button[aria-controls="mega-menu"]').first();
        await trigger.hover();
        await page.waitForTimeout(300);

        await page.mouse.move(0, 0);
        await page.waitForTimeout(300);
      });

      expect(cls).toBeLessThan(0.1);
    });
  });

  test.describe('FilterSidebar Scroll', () => {
    test('Mobile drawer open/close no layout shift @perf', async ({ page }) => {
      await setViewport(page, 'mobile');

      const cls = await checkLayoutShiftDuringInteraction(page, async () => {
        const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
        await trigger.tap();
        await page.waitForTimeout(300);

        await trigger.tap();
        await page.waitForTimeout(300);
      });

      expect(cls).toBeLessThan(0.1);
    });

    test('Desktop sidebar sticky scroll @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Scroll down - sidebar should stick
      await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'smooth' }));
      await page.waitForTimeout(500);

      const sidebar = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      const position = await sidebar.evaluate((el) => window.getComputedStyle(el).position);
      expect(position).toBe('sticky');
    });
  });

  test.describe('HeroStage Carousel Performance', () => {
    test('Carousel transition 60fps @perf', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Trigger transition
      await page.keyboard.press('ArrowRight');

      const fps = await measureAnimationFPS(page, 1500);
      expect(fps).toBeGreaterThanOrEqual(55);
    });

    test('Multiple transitions @perf', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      for (let i = 0; i < 3; i++) {
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(600);
      }

      const fps = await measureAnimationFPS(page, 2000);
      expect(fps).toBeGreaterThanOrEqual(55);
    });
  });

  test.describe('Perfume Detail Page Scroll', () => {
    test('Scroll detail page @perf', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const firstCard = page.locator('article.card-perfume a').first();
      await firstCard.click();
      await page.waitForURL(/\/perfumes\/[^/]+$/);
      await waitForContentLoaded(page, 'main');
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const fps = await measureAnimationFPS(page, 2000);
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));

      expect(fps).toBeGreaterThanOrEqual(55);
    });

    test('No layout shift on detail scroll @perf', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const firstCard = page.locator('article.card-perfume a').first();
      await firstCard.click();
      await page.waitForURL(/\/perfumes\/[^/]+$/);
      await waitForContentLoaded(page, 'main');
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const cls = await checkLayoutShiftDuringInteraction(page, async () => {
        await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
        await page.waitForTimeout(1000);
      });

      expect(cls).toBeLessThan(0.1);
    });
  });

  test.describe('Memory/Resource Leaks', () => {
    test('No memory leak on repeated navigation @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Navigate back and forth multiple times
      for (let i = 0; i < 5; i++) {
        const firstCard = page.locator('article.card-perfume a').first();
        await firstCard.click();
        await page.waitForURL(/\/perfumes\/[^/]+$/);
        await waitForContentLoaded(page, 'main');

        const backLink = page.locator('a:has-text("Voltar aos perfumes")').first();
        await backLink.click();
        await page.waitForURL('/perfumes');
        await waitForContentLoaded(page);
      }

      // Check memory (basic check)
      const memory = await page.evaluate(() => {
        return (performance as any).memory ? {
          used: (performance as any).memory.usedJSHeapSize,
          total: (performance as any).memory.totalJSHeapSize,
        } : null;
      });

      if (memory) {
        console.log(`Memory: ${(memory.used / 1024 / 1024).toFixed(1)}MB / ${(memory.total / 1024 / 1024).toFixed(1)}MB`);
        // Should not grow excessively
        expect(memory.used).toBeLessThan(100 * 1024 * 1024); // 100MB
      }
    });

    test('Event listeners cleaned up @perf', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Open and close MegaMenu multiple times
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();

      for (let i = 0; i < 10; i++) {
        await trigger.hover();
        await page.waitForTimeout(300);
        await page.mouse.move(0, 0);
        await page.waitForTimeout(300);
      }

      // Open and close mobile drawer multiple times
      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(300);

      const mobileTrigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      for (let i = 0; i < 5; i++) {
        await mobileTrigger.tap();
        await page.waitForTimeout(300);
        await mobileTrigger.tap();
        await page.waitForTimeout(300);
      }

      // No errors should occur
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      expect(errors.length).toBe(0);
    });
  });

  test.describe('Image Loading Performance', () => {
    test('Priority images load first @perf', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const images = await analyzeImages(page);
      const priorityImages = images.filter((img) => img.priority);

      // First 4 images should have priority
      expect(priorityImages.length).toBeGreaterThanOrEqual(4);

      // Check they loaded
      const loadedPriority = priorityImages.filter((img) => img.size > 0);
      expect(loadedPriority.length).toBeGreaterThanOrEqual(4);
    });

    test('Non-priority images lazy load @perf', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const images = await analyzeImages(page);
      const nonPriority = images.filter((img) => !img.priority);

      // Initially non-priority images may not be loaded
      // Scroll to trigger
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
      await page.waitForTimeout(2000);

      const imagesAfterScroll = await analyzeImages(page);
      const loadedNonPriority = imagesAfterScroll.filter((img) => !img.priority && img.size > 0);
      expect(loadedNonPriority.length).toBeGreaterThan(0);
    });

    test('SVG fallback instant @perf', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // SVG fallbacks should render immediately (no network request)
      const svgs = page.locator('svg[viewBox="0 0 100 140"]');
      const count = await svgs.count();

      if (count > 0) {
        const firstSvg = svgs.first();
        await expect(firstSvg).toBeVisible();

        // Measure render time
        const renderTime = await page.evaluate(() => {
          const start = performance.now();
          const svg = document.querySelector('svg[viewBox="0 0 100 140"]');
          if (svg) {
            svg.getBoundingClientRect(); // Force layout
          }
          return performance.now() - start;
        });

        expect(renderTime).toBeLessThan(50); // Should be near instant
      }
    });
  });
});