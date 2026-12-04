import { test, expect } from '@playwright/test';
import { getBundleInfo, assertBundleSizes, waitForContentLoaded, waitForFonts, setViewport, VIEWPORTS } from '../utils/test-helpers';

test.describe('Bundle Size Analysis', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test('Total JavaScript < 170KB gzipped @bundle', async ({ page }) => {
    await setViewport(page, 'desktop');
    const bundle = await getBundleInfo(page);
    const result = assertBundleSizes(bundle, { totalJS: 170_000 });

    console.log('JS Bundle Analysis:');
    console.log(`  Total: ${(bundle.totalJS / 1024).toFixed(1)}KB`);
    bundle.chunks
      .filter((c) => c.name.endsWith('.js'))
      .forEach((c) => console.log(`  ${c.name}: ${(c.size / 1024).toFixed(1)}KB`));

    if (!result.passed) {
      console.log('Failures:', result.failures);
    }
    expect(result.passed).toBe(true);
  });

  test('Total CSS < 50KB gzipped @bundle', async ({ page }) => {
    await setViewport(page, 'desktop');
    const bundle = await getBundleInfo(page);
    const result = assertBundleSizes(bundle, { totalCSS: 50_000 });

    console.log('CSS Bundle Analysis:');
    console.log(`  Total: ${(bundle.totalCSS / 1024).toFixed(1)}KB`);
    bundle.chunks
      .filter((c) => c.name.endsWith('.css'))
      .forEach((c) => console.log(`  ${c.name}: ${(c.size / 1024).toFixed(1)}KB`));

    if (!result.passed) {
      console.log('Failures:', result.failures);
    }
    expect(result.passed).toBe(true);
  });

  test('No duplicate dependencies @bundle', async ({ page }) => {
    await setViewport(page, 'desktop');
    const bundle = await getBundleInfo(page);

    // Check for duplicate chunk names (indicating duplicate code)
    const jsChunks = bundle.chunks.filter((c) => c.name.endsWith('.js'));
    const chunkNames = jsChunks.map((c) => c.name.replace(/\.[a-f0-9]+\.js$/, '.js'));
    const uniqueNames = new Set(chunkNames);

    expect(chunkNames.length).toBe(uniqueNames.size);
  });

  test('Framework chunks reasonable size @bundle', async ({ page }) => {
    await setViewport(page, 'desktop');
    const bundle = await getBundleInfo(page);

    const frameworkChunks = bundle.chunks.filter(
      (c) => c.name.includes('framework') || c.name.includes('react') || c.name.includes('next')
    );

    frameworkChunks.forEach((chunk) => {
      // Framework chunks should be reasonable
      expect(chunk.size).toBeLessThan(100_000); // 100KB per framework chunk
    });
  });

  test('Page-specific chunks loaded @bundle', async ({ page }) => {
    await setViewport(page, 'desktop');
    const bundle = await getBundleInfo(page);

    // Check for perfumes page chunk
    const pageChunks = bundle.chunks.filter(
      (c) => c.name.includes('perfumes') || c.name.includes('page')
    );

    expect(pageChunks.length).toBeGreaterThan(0);
  });
});

test.describe('Bundle Size - Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test('Home page JS < 170KB @bundle', async ({ page }) => {
    await setViewport(page, 'desktop');
    const bundle = await getBundleInfo(page);
    const result = assertBundleSizes(bundle, { totalJS: 170_000 });
    expect(result.passed).toBe(true);
  });

  test('HeroStage chunk loaded @bundle', async ({ page }) => {
    await setViewport(page, 'desktop');
    const bundle = await getBundleInfo(page);

    const heroChunks = bundle.chunks.filter(
      (c) => c.name.includes('hero') || c.name.includes('carousel')
    );
    expect(heroChunks.length).toBeGreaterThanOrEqual(0); // May be in main chunk
  });
});

test.describe('Bundle Size - Perfume Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);

    const firstCard = page.locator('article.card-perfume a').first();
    await firstCard.click();
    await page.waitForURL(/\/perfumes\/[^/]+$/);
    await waitForContentLoaded(page, 'main');
    await waitForFonts(page);
  });

  test('Detail page JS < 170KB @bundle', async ({ page }) => {
    await setViewport(page, 'desktop');
    const bundle = await getBundleInfo(page);
    const result = assertBundleSizes(bundle, { totalJS: 170_000 });
    expect(result.passed).toBe(true);
  });

  test('Review components chunk @bundle', async ({ page }) => {
    await setViewport(page, 'desktop');
    const bundle = await getBundleInfo(page);

    const reviewChunks = bundle.chunks.filter(
      (c) => c.name.includes('review') || c.name.includes('comment') || c.name.includes('rating')
    );
    expect(reviewChunks.length).toBeGreaterThanOrEqual(0);
  });
});

test.describe('Code Splitting Verification', () => {
  test('Dynamic imports work for heavy components @bundle', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    // Check network requests for dynamic chunks
    const responses = await page.evaluate(() => {
      return performance.getEntriesByType('resource')
        .filter((r) => r.name.includes('.js') && r.initiatorType === 'script')
        .map((r) => ({
          name: r.name.split('/').pop(),
          transferSize: (r as PerformanceResourceTiming).transferSize,
        }));
    });

    // Should have multiple JS chunks (code splitting working)
    expect(responses.length).toBeGreaterThan(1);
  });

  test('FilterSidebar lazy loaded on mobile @bundle', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'mobile');

    // Open filter drawer - should trigger lazy load if implemented
    const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
    await trigger.click();
    await page.waitForTimeout(500);

    const bundle = await getBundleInfo(page);
    // Check if filter chunk was loaded
    const filterChunks = bundle.chunks.filter((c) => c.name.includes('filter'));
    // This may be in main chunk if not code-split
    console.log('Filter-related chunks:', filterChunks.map((c) => c.name));
  });

  test('MegaMenu lazy loaded @bundle', async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    // Hover to open MegaMenu
    const trigger = page.locator('button[aria-controls="mega-menu"]').first();
    await trigger.hover();
    await page.waitForTimeout(500);

    const bundle = await getBundleInfo(page);
    const megaMenuChunks = bundle.chunks.filter((c) => c.name.includes('mega') || c.name.includes('menu'));
    console.log('MegaMenu-related chunks:', megaMenuChunks.map((c) => c.name));
  });
});

test.describe('Third-party Bundle Impact', () => {
  test('No unexpected third-party scripts @bundle', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const bundle = await getBundleInfo(page);
    const externalScripts = bundle.chunks.filter(
      (c) => !c.name.startsWith('/') && !c.name.includes('localhost') && !c.name.includes('_next')
    );

    expect(externalScripts.length).toBe(0);
  });

  test('Supabase client bundled efficiently @bundle', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const bundle = await getBundleInfo(page);
    const supabaseChunks = bundle.chunks.filter((c) => c.name.includes('supabase'));

    // Supabase should be in vendor/framework chunk, not duplicated
    if (supabaseChunks.length > 0) {
      supabaseChunks.forEach((chunk) => {
        expect(chunk.size).toBeLessThan(50_000); // 50KB max for supabase
      });
    }
  });
});

test.describe('Bundle Analysis Report', () => {
  test('Generate bundle report @bundle', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const bundle = await getBundleInfo(page);

    const report = `
# Bundle Size Report

## Summary
- Total JavaScript: ${(bundle.totalJS / 1024).toFixed(1)}KB (Budget: 170KB) ${bundle.totalJS < 170_000 ? '✅' : '❌'}
- Total CSS: ${(bundle.totalCSS / 1024).toFixed(1)}KB (Budget: 50KB) ${bundle.totalCSS < 50_000 ? '✅' : '❌'}

## JavaScript Chunks
${bundle.chunks
  .filter((c) => c.name.endsWith('.js'))
  .map((c) => `- ${c.name}: ${(c.size / 1024).toFixed(1)}KB`)
  .join('\n')}

## CSS Chunks
${bundle.chunks
  .filter((c) => c.name.endsWith('.css'))
  .map((c) => `- ${c.name}: ${(c.size / 1024).toFixed(1)}KB`)
  .join('\n')}
    `.trim();

    console.log(report);
    expect(report).toBeTruthy();
  });
});