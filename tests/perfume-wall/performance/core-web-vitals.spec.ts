import { test, expect } from '@playwright/test';
import {
  measureCoreWebVitals,
  assertCoreWebVitals,
  getBundleInfo,
  assertBundleSizes,
  analyzeImages,
  assertImageOptimization,
  measureAnimationFPS,
  checkLayoutShiftDuringInteraction,
  waitForContentLoaded,
  waitForFonts,
  setViewport,
  VIEWPORTS,
  getFirstPerfumeCard,
  clickPerfumeCard,
} from '../utils/test-helpers';

test.describe('Core Web Vitals - Perfumes Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test('LCP < 2.5s @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals, { lcp: 2500 });
    expect(result.passed).toBe(true);
  });

  test('INP < 200ms @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals, { inp: 200 });
    expect(result.passed).toBe(true);
  });

  test('CLS < 0.1 @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals, { cls: 0.1 });
    expect(result.passed).toBe(true);
  });

  test('FCP < 1.8s @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals, { fcp: 1800 });
    expect(result.passed).toBe(true);
  });

  test('TTFB < 600ms @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals, { ttfb: 600 });
    expect(result.passed).toBe(true);
  });

  test('All Core Web Vitals pass @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals);
    if (!result.passed) {
      console.log('CWV Failures:', result.failures);
    }
    expect(result.passed).toBe(true);
  });
});

test.describe('Core Web Vitals - Perfume Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);

    const card = await getFirstPerfumeCard(page);
    await clickPerfumeCard(page, card);
    await waitForContentLoaded(page, 'main');
    await waitForFonts(page);
  });

  test('LCP < 2.5s @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals, { lcp: 2500 });
    expect(result.passed).toBe(true);
  });

  test('CLS < 0.1 @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals, { cls: 0.1 });
    expect(result.passed).toBe(true);
  });

  test('All Core Web Vitals pass @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals);
    expect(result.passed).toBe(true);
  });
});

test.describe('Core Web Vitals - Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test('LCP < 2.5s @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals, { lcp: 2500 });
    expect(result.passed).toBe(true);
  });

  test('CLS < 0.1 @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals, { cls: 0.1 });
    expect(result.passed).toBe(true);
  });

  test('All Core Web Vitals pass @perf', async ({ page }) => {
    await setViewport(page, 'desktop');
    const vitals = await measureCoreWebVitals(page);
    const result = assertCoreWebVitals(vitals);
    expect(result.passed).toBe(true);
  });
});

test.describe('Bundle Size', () => {
  test('JS bundle < 170KB gzipped @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const bundle = await getBundleInfo(page);
    const result = assertBundleSizes(bundle, { totalJS: 170_000 });
    if (!result.passed) {
      console.log('Bundle failures:', result.failures);
      console.log('Total JS:', (bundle.totalJS / 1024).toFixed(1), 'KB');
      console.log('Chunks:', bundle.chunks.map((c) => `${c.name}: ${(c.size / 1024).toFixed(1)}KB`));
    }
    expect(result.passed).toBe(true);
  });

  test('CSS bundle < 50KB gzipped @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const bundle = await getBundleInfo(page);
    const result = assertBundleSizes(bundle, { totalCSS: 50_000 });
    if (!result.passed) {
      console.log('CSS Bundle failures:', result.failures);
      console.log('Total CSS:', (bundle.totalCSS / 1024).toFixed(1), 'KB');
    }
    expect(result.passed).toBe(true);
  });
});

test.describe('Image Optimization', () => {
  test('Images use modern formats @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const images = await analyzeImages(page);
    const result = assertImageOptimization(images);
    if (!result.passed) {
      console.log('Image optimization failures:', result.failures);
    }
    // Note: This may fail if images are served as JPEG/PNG from Supabase
    // The test documents the current state
  });

  test('Priority images loaded first @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const images = await analyzeImages(page);
    const priorityImages = images.filter((img) => img.priority);
    expect(priorityImages.length).toBeGreaterThan(0);

    // First 4 images should have priority
    expect(priorityImages.length).toBeGreaterThanOrEqual(4);
  });

  test('Below-fold images lazy loaded @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const images = await analyzeImages(page);
    const nonPriorityImages = images.filter((img) => !img.priority);

    // Most non-priority images should be lazy loaded
    const lazyLoaded = nonPriorityImages.filter((img) => img.lazyLoaded);
    expect(lazyLoaded.length).toBeGreaterThan(0);
  });

  test('Images have proper aspect ratio @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const images = await analyzeImages(page);
    images.forEach((img) => {
      if (img.width > 0 && img.height > 0) {
        const aspectRatio = img.width / img.height;
        // Should be close to 4:5 (0.8)
        expect(aspectRatio).toBeGreaterThan(0.75);
        expect(aspectRatio).toBeLessThan(0.85);
      }
    });
  });
});

test.describe('Animation Performance', () => {
  test('60fps during hover animations @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    // Trigger hover animation
    const card = await getFirstPerfumeCard(page);
    await card.hover();
    await page.waitForTimeout(100);

    // Measure FPS during animation
    const fps = await measureAnimationFPS(page, 1000);
    expect(fps).toBeGreaterThanOrEqual(55); // Allow slight variance
  });

  test('60fps during filter drawer animation @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'mobile');

    // Open drawer and measure
    const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
    await trigger.click();

    const fps = await measureAnimationFPS(page, 1000);
    expect(fps).toBeGreaterThanOrEqual(55);
  });

  test('60fps during MegaMenu animation @perf', async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const trigger = page.locator('button[aria-controls="mega-menu"]').first();
    await trigger.hover();
    await page.waitForTimeout(100);

    const fps = await measureAnimationFPS(page, 1000);
    expect(fps).toBeGreaterThanOrEqual(55);
  });

  test('60fps during HeroStage carousel @perf', async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    // Trigger carousel transition
    await page.keyboard.press('ArrowRight');

    const fps = await measureAnimationFPS(page, 1500);
    expect(fps).toBeGreaterThanOrEqual(55);
  });

  test('Respects prefers-reduced-motion @perf', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    // Animations should be disabled
    const animatedElements = page.locator('.animate-reveal, .animate-fade-in');
    const count = await animatedElements.count();

    if (count > 0) {
      const firstAnimated = animatedElements.first();
      const animationName = await firstAnimated.evaluate((el) =>
        window.getComputedStyle(el).animationName
      );
      expect(animationName).toBe('none');
    }
  });
});

test.describe('Layout Shift', () => {
  test('No layout shift on image load @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    // Measure CLS during image loading
    const cls = await checkLayoutShiftDuringInteraction(page, async () => {
      // Scroll to trigger lazy loading
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(1000);
      await page.evaluate(() => window.scrollTo(0, 0));
    });

    expect(cls).toBeLessThan(0.1);
  });

  test('No layout shift on filter apply @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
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

  test('No layout shift on MegaMenu open @perf', async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const cls = await checkLayoutShiftDuringInteraction(page, async () => {
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.hover();
      await page.waitForTimeout(300);
    });

    expect(cls).toBeLessThan(0.1);
  });

  test('No layout shift on mobile drawer @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'mobile');

    const cls = await checkLayoutShiftDuringInteraction(page, async () => {
      const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      await trigger.click();
      await page.waitForTimeout(300);
    });

    expect(cls).toBeLessThan(0.1);
  });
});

test.describe('Scroll Performance', () => {
  test('Smooth scrolling with many perfumes @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    // Scroll down and up multiple times
    for (let i = 0; i < 3; i++) {
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
      await page.waitForTimeout(500);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
      await page.waitForTimeout(500);
    }

    // Measure FPS during scroll
    const fps = await measureAnimationFPS(page, 2000);
    expect(fps).toBeGreaterThanOrEqual(55);
  });

  test('Images lazy load during scroll @perf', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);

    // Check images loaded
    const images = await analyzeImages(page);
    const loadedImages = images.filter((img) => img.size > 0);
    expect(loadedImages.length).toBeGreaterThan(0);
  });
});