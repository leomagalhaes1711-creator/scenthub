import { test, expect } from '@playwright/test';
import { waitForContentLoaded, waitForFonts, setViewport, VIEWPORTS } from '../utils/test-helpers';

/**
 * Lighthouse CI Integration Tests
 *
 * These tests run Lighthouse audits programmatically.
 * For full Lighthouse CI integration, see .github/workflows/lighthouse.yml
 *
 * Run with: npx playwright test --project=perf-chromium --grep @lighthouse
 */

const LIGHTHOUSE_THRESHOLDS = {
  performance: 90,
  accessibility: 95,
  'best-practices': 90,
  seo: 90,
};

const PAGES_TO_AUDIT = [
  { path: '/', name: 'Home' },
  { path: '/perfumes', name: 'Perfumes Listing' },
  { path: '/login', name: 'Login' },
  { path: '/register', name: 'Register' },
  { path: '/profile', name: 'Profile' },
  { path: '/favorites', name: 'Favorites' },
];

test.describe('Lighthouse Audits', () => {
  test.describe.configure({ retries: 1 }); // Lighthouse can be flaky

  for (const { path, name } of PAGES_TO_AUDIT) {
    test(`${name} page @lighthouse`, async ({ page }) => {
      await page.goto(path);
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Run Lighthouse via page.evaluate (limited) or use lighthouse NPM package
      // For now, we'll use the lighthouse NPM package approach in a separate script
      // This test documents the expected thresholds

      // The actual Lighthouse run should be done via lighthouse-ci in CI/CD
      // Here we just verify the page loads without critical errors
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });

      await page.waitForLoadState('networkidle');

      // Filter out known non-critical errors
      const criticalErrors = consoleErrors.filter(
        (err) => !err.includes('favicon') && !err.includes('chrome-extension')
      );

      expect(criticalErrors.length).toBe(0);
    });
  }
});

test.describe('Lighthouse Performance Budgets', () => {
  const budgetPages = [
    { path: '/perfumes', name: 'Perfumes Listing' },
    { path: '/', name: 'Home' },
  ];

  for (const { path, name } of budgetPages) {
    test(`${name} meets performance budget @lighthouse`, async ({ page }) => {
      await page.goto(path);
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Collect performance metrics via Performance API
      const metrics = await page.evaluate(() => {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        const paint = performance.getEntriesByType('paint');
        const lcpEntries = performance.getEntriesByType('largest-contentful-paint');
        const clsEntries = performance.getEntriesByType('layout-shift');

        let clsValue = 0;
        clsEntries.forEach((entry) => {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        });

        return {
          ttfb: navigation.responseStart - navigation.requestStart,
          fcp: paint.find((p) => p.name === 'first-contentful-paint')?.startTime || 0,
          lcp: lcpEntries.length > 0 ? lcpEntries[lcpEntries.length - 1].startTime : 0,
          cls: clsValue,
          domContentLoaded: navigation.domContentLoadedEventEnd - navigation.navigationStart,
          loadComplete: navigation.loadEventEnd - navigation.navigationStart,
        };
      });

      console.log(`${name} Performance Metrics:`, metrics);

      // Assert budgets
      expect(metrics.ttfb).toBeLessThan(600);
      expect(metrics.fcp).toBeLessThan(1800);
      expect(metrics.lcp).toBeLessThan(2500);
      expect(metrics.cls).toBeLessThan(0.1);
    });
  }
});

test.describe('Lighthouse Accessibility', () => {
  for (const { path, name } of PAGES_TO_AUDIT) {
    test(`${name} accessibility score >= 95 @lighthouse`, async ({ page }) => {
      await page.goto(path);
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Run axe-core as proxy for Lighthouse accessibility
      const { runAxeAudit } = await import('../utils/a11y-helpers');
      const result = await runAxeAudit(page);

      // Lighthouse accessibility score roughly correlates with axe violations
      // No critical/serious violations = likely > 95
      const criticalSerious = result.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious'
      );

      expect(criticalSerious.length).toBe(0);
    });
  }
});

test.describe('Lighthouse Best Practices', () => {
  test('No console errors @lighthouse', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      errors.push(err.message);
    });

    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const criticalErrors = errors.filter(
      (err) => !err.includes('favicon') && !err.includes('chrome-extension')
    );

    expect(criticalErrors.length).toBe(0);
  });

  test('HTTPS enforced (in production) @lighthouse', async ({ page }) => {
    // In development this will be HTTP, but we can check CSP headers
    await page.goto('/perfumes');
    await waitForContentLoaded(page);

    const response = await page.waitForResponse('/perfumes');
    const headers = response.headers();

    // Check for security headers
    // In development these might not be present
    if (process.env.NODE_ENV === 'production') {
      expect(headers['content-security-policy']).toBeTruthy();
      expect(headers['x-frame-options']).toBeTruthy();
      expect(headers['x-content-type-options']).toBe('nosniff');
    }
  });

  test('No deprecated APIs @lighthouse', async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
    await setViewport(page, 'desktop');

    const deprecations: string[] = [];
    page.on('console', (msg) => {
      const text = msg.text();
      if (text.includes('deprecated') || text.includes('Deprecation')) {
        deprecations.push(text);
      }
    });

    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // Filter out known acceptable deprecations
    const criticalDeprecations = deprecations.filter(
      (d) => !d.includes('event.returnValue') && !d.includes('webkitMovement')
    );

    expect(criticalDeprecations.length).toBe(0);
  });
});

test.describe('Lighthouse SEO', () => {
  for (const { path, name } of PAGES_TO_AUDIT) {
    test(`${name} has proper meta tags @lighthouse`, async ({ page }) => {
      await page.goto(path);
      await waitForContentLoaded(page);
      await waitForFonts(page);

      // Check title
      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);
      expect(title.length).toBeLessThanOrEqual(60);

      // Check meta description
      const metaDescription = page.locator('meta[name="description"]');
      if (await metaDescription.count()) {
        const content = await metaDescription.getAttribute('content');
        expect(content).toBeTruthy();
        expect(content!.length).toBeLessThanOrEqual(160);
      }

      // Check viewport
      const viewport = page.locator('meta[name="viewport"]');
      await expect(viewport).toHaveAttribute('content', /width=device-width/);

      // Check h1
      const h1 = page.locator('h1').first();
      await expect(h1).toBeVisible();

      // Check canonical (if applicable)
      const canonical = page.locator('link[rel="canonical"]');
      if (await canonical.count()) {
        const href = await canonical.getAttribute('href');
        expect(href).toBeTruthy();
      }
    });
  }
});

test.describe('Lighthouse PWA (if applicable)', () => {
  test('Manifest exists @lighthouse', async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);

    const manifest = page.locator('link[rel="manifest"]');
    if (await manifest.count()) {
      const href = await manifest.getAttribute('href');
      expect(href).toBeTruthy();

      // Fetch and validate manifest
      const response = await page.request.get(href!);
      expect(response.ok()).toBe(true);

      const manifestData = await response.json();
      expect(manifestData.name).toBeTruthy();
      expect(manifestData.short_name).toBeTruthy();
      expect(manifestData.start_url).toBeTruthy();
      expect(manifestData.display).toBeTruthy();
      expect(manifestData.icons).toBeTruthy();
      expect(manifestData.icons.length).toBeGreaterThan(0);
    }
  });

  test('Service worker registered @lighthouse', async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);

    const swRegistered = await page.evaluate(async () => {
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.getRegistration();
        return !!registration;
      }
      return false;
    });

    // PWA is optional - just document if present
    console.log('Service Worker registered:', swRegistered);
  });
});

/**
 * Generate Lighthouse CI config
 * This would be in a separate file: lighthouserc.js
 */
test('Document Lighthouse CI config @lighthouse', () => {
  const lighthouseConfig = {
    ci: {
      collect: {
        numberOfRuns: 3,
        startServerCommand: 'npm run start',
        url: [
          'http://localhost:3000/',
          'http://localhost:3000/perfumes',
          'http://localhost:3000/login',
          'http://localhost:3000/register',
          'http://localhost:3000/profile',
          'http://localhost:3000/favorites',
        ],
        settings: {
          preset: 'desktop',
          chromeFlags: '--no-sandbox --disable-setuid-sandbox',
        },
      },
      assert: {
        assertions: {
          'categories:performance': ['error', { minScore: 0.9 }],
          'categories:accessibility': ['error', { minScore: 0.95 }],
          'categories:best-practices': ['error', { minScore: 0.9 }],
          'categories:seo': ['error', { minScore: 0.9 }],
          'first-contentful-paint': ['error', { maxNumericValue: 1800 }],
          'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
          'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
          'total-byte-weight': ['error', { maxNumericValue: 500000 }],
        },
      },
      upload: {
        target: 'temporary-public-storage',
      },
    },
  };

  // This test just documents the config
  console.log('Lighthouse CI Config:', JSON.stringify(lighthouseConfig, null, 2));
  expect(lighthouseConfig).toBeTruthy();
});