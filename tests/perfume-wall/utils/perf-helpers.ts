import { Page } from '@playwright/test';

/**
 * Performance testing helpers for Core Web Vitals and Lighthouse
 */

export interface CoreWebVitals {
  lcp: number; // Largest Contentful Paint (ms)
  fid: number; // First Input Delay (ms) - deprecated, use INP
  inp: number; // Interaction to Next Paint (ms)
  cls: number; // Cumulative Layout Shift (score)
  fcp: number; // First Contentful Paint (ms)
  ttfb: number; // Time to First Byte (ms)
}

export interface LighthouseScores {
  performance: number;
  accessibility: number;
  'best-practices': number;
  seo: number;
  pwa?: number;
}

export interface BundleInfo {
  totalJS: number; // bytes
  totalCSS: number; // bytes
  chunks: Array<{
    name: string;
    size: number;
    gzipped: number;
  }>;
}

export interface ImageInfo {
  url: string;
  format: string;
  width: number;
  height: number;
  size: number;
  lazyLoaded: boolean;
  priority: boolean;
}

/**
 * Measure Core Web Vitals using web-vitals library
 */
export async function measureCoreWebVitals(page: Page): Promise<CoreWebVitals> {
  // Inject web-vitals measurement script
  await page.addInitScript(() => {
    // Store vitals in window for retrieval
    (window as any).__WEB_VITALS__ = {};

    // LCP
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const lastEntry = entries[entries.length - 1];
      (window as any).__WEB_VITALS__.lcp = lastEntry.startTime;
    }).observe({ type: 'largest-contentful-paint', buffered: true });

    // FID (deprecated but still useful)
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const firstEntry = entries[0];
      (window as any).__WEB_VITALS__.fid = firstEntry.processingStart - firstEntry.startTime;
    }).observe({ type: 'first-input', buffered: true });

    // INP
    let worstInp = 0;
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'event') {
          const inp = entry.processingStart - entry.startTime;
          if (inp > worstInp) worstInp = inp;
        }
      });
      (window as any).__WEB_VITALS__.inp = worstInp;
    }).observe({ type: 'event', buffered: true, durationThreshold: 0 });

    // CLS
    let clsValue = 0;
    let clsEntries: PerformanceEntry[] = [];
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        if (!entry.hadRecentInput) {
          clsEntries.push(entry);
          clsValue += (entry as any).value;
        }
      });
      (window as any).__WEB_VITALS__.cls = clsValue;
    }).observe({ type: 'layout-shift', buffered: true });

    // FCP
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const fcpEntry = entries.find((e) => e.name === 'first-contentful-paint');
      if (fcpEntry) {
        (window as any).__WEB_VITALS__.fcp = fcpEntry.startTime;
      }
    }).observe({ type: 'paint', buffered: true });

    // TTFB
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const navEntry = entries[0] as PerformanceNavigationTiming;
      if (navEntry) {
        (window as any).__WEB_VITALS__.ttfb = navEntry.responseStart - navEntry.requestStart;
      }
    }).observe({ type: 'navigation', buffered: true });
  });

  // Wait for page to fully load and vitals to settle
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000); // Allow INP to capture interactions

  // Retrieve vitals
  const vitals = await page.evaluate(() => {
    return (window as any).__WEB_VITALS__ || {};
  });

  return {
    lcp: vitals.lcp || 0,
    fid: vitals.fid || 0,
    inp: vitals.inp || 0,
    cls: vitals.cls || 0,
    fcp: vitals.fcp || 0,
    ttfb: vitals.ttfb || 0,
  };
}

/**
 * Assert Core Web Vitals meet budgets
 */
export function assertCoreWebVitals(vitals: CoreWebVitals, budgets?: {
  lcp?: number;
  inp?: number;
  cls?: number;
  fcp?: number;
  ttfb?: number;
}): { passed: boolean; failures: string[] } {
  const failures: string[] = [];
  const lcpBudget = budgets?.lcp || 2500;
  const inpBudget = budgets?.inp || 200;
  const clsBudget = budgets?.cls || 0.1;
  const fcpBudget = budgets?.fcp || 1800;
  const ttfbBudget = budgets?.ttfb || 600;

  if (vitals.lcp > lcpBudget) {
    failures.push(`LCP: ${vitals.lcp.toFixed(0)}ms > ${lcpBudget}ms budget`);
  }
  if (vitals.inp > inpBudget) {
    failures.push(`INP: ${vitals.inp.toFixed(0)}ms > ${inpBudget}ms budget`);
  }
  if (vitals.cls > clsBudget) {
    failures.push(`CLS: ${vitals.cls.toFixed(3)} > ${clsBudget} budget`);
  }
  if (vitals.fcp > fcpBudget) {
    failures.push(`FCP: ${vitals.fcp.toFixed(0)}ms > ${fcpBudget}ms budget`);
  }
  if (vitals.ttfb > ttfbBudget) {
    failures.push(`TTFB: ${vitals.ttfb.toFixed(0)}ms > ${ttfbBudget}ms budget`);
  }

  return { passed: failures.length === 0, failures };
}

/**
 * Run Lighthouse CI audit programmatically
 */
export async function runLighthouseAudit(page: Page, url: string): Promise<LighthouseScores> {
  // This would typically run lighthouse-ci as a separate process
  // For Playwright integration, we can use the lighthouse NPM package
  // or call the CLI. Here we provide the interface.

  // Note: Actual implementation would use lighthouse package
  // import lighthouse from 'lighthouse';
  // import chromeLauncher from 'chrome-launcher';

  const scores = await page.evaluate(async (targetUrl) => {
    // This runs in browser context - limited Lighthouse access
    // Better to run Lighthouse as separate Node process
    return {
      performance: 0,
      accessibility: 0,
      'best-practices': 0,
      seo: 0,
    };
  }, url);

  return scores;
}

/**
 * Get bundle size information from network requests
 */
export async function getBundleInfo(page: Page): Promise<BundleInfo> {
  const responses = await page.evaluate(() => {
    const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    return entries
      .filter((e) => e.name.includes('.js') || e.name.includes('.css'))
      .map((e) => ({
        name: e.name.split('/').pop() || e.name,
        size: e.transferSize || e.encodedBodySize || 0,
        type: e.name.includes('.js') ? 'js' : 'css',
      }));
  });

  const jsChunks = responses.filter((r) => r.type === 'js');
  const cssChunks = responses.filter((r) => r.type === 'css');

  return {
    totalJS: jsChunks.reduce((sum, c) => sum + c.size, 0),
    totalCSS: cssChunks.reduce((sum, c) => sum + c.size, 0),
    chunks: responses.map((c) => ({
      name: c.name,
      size: c.size,
      gzipped: c.size, // Approximation, actual gzip size needs server headers
    })),
  };
}

/**
 * Assert bundle sizes meet budgets
 */
export function assertBundleSizes(bundle: BundleInfo, budgets?: {
  totalJS?: number;
  totalCSS?: number;
}): { passed: boolean; failures: string[] } {
  const failures: string[] = [];
  const jsBudget = budgets?.totalJS || 170_000; // 170KB
  const cssBudget = budgets?.totalCSS || 50_000; // 50KB

  if (bundle.totalJS > jsBudget) {
    failures.push(`Total JS: ${(bundle.totalJS / 1024).toFixed(1)}KB > ${jsBudget / 1024}KB budget`);
  }
  if (bundle.totalCSS > cssBudget) {
    failures.push(`Total CSS: ${(bundle.totalCSS / 1024).toFixed(1)}KB > ${cssBudget / 1024}KB budget`);
  }

  return { passed: failures.length === 0, failures };
}

/**
 * Analyze images on page
 */
export async function analyzeImages(page: Page): Promise<ImageInfo[]> {
  const images = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.map((img) => ({
      url: img.src,
      format: img.src.split('.').pop()?.split('?')[0] || 'unknown',
      width: img.naturalWidth,
      height: img.naturalHeight,
      size: 0, // Would need Resource Timing API
      lazyLoaded: img.loading === 'lazy',
      priority: img.fetchPriority === 'high',
    }));
  });

  // Get actual transfer sizes from performance entries
  const resourceEntries = await page.evaluate(() => {
    return performance.getEntriesByType('resource').map((e) => ({
      name: e.name,
      transferSize: (e as PerformanceResourceTiming).transferSize,
      encodedBodySize: (e as PerformanceResourceTiming).encodedBodySize,
    }));
  });

  // Match images with resource entries
  return images.map((img) => {
    const resource = resourceEntries.find((r) => r.name === img.url);
    return {
      ...img,
      size: resource?.transferSize || resource?.encodedBodySize || 0,
    };
  });
}

/**
 * Check image optimization
 */
export function assertImageOptimization(images: ImageInfo[]): { passed: boolean; failures: string[] } {
  const failures: string[] = [];

  images.forEach((img) => {
    // Check format (WebP/AVIF preferred)
    const modernFormats = ['webp', 'avif'];
    if (!modernFormats.includes(img.format.toLowerCase()) && !img.url.includes('data:')) {
      failures.push(`Image not in modern format: ${img.url} (${img.format})`);
    }

    // Check lazy loading for below-fold images
    // This is heuristic - we can't easily determine fold position
    if (!img.priority && !img.lazyLoaded) {
      failures.push(`Image missing lazy loading: ${img.url}`);
    }

    // Check priority for above-fold images (first few)
    // This would need more context
  });

  return { passed: failures.length === 0, failures };
}

/**
 * Measure animation frame rate
 */
export async function measureAnimationFPS(page: Page, durationMs = 3000): Promise<number> {
  return page.evaluate((duration) => {
    return new Promise<number>((resolve) => {
      let frames = 0;
      let startTime = performance.now();

      function tick(now: number) {
        frames++;
        if (now - startTime < duration) {
          requestAnimationFrame(tick);
        } else {
          const fps = (frames / duration) * 1000;
          resolve(Math.round(fps));
        }
      }

      requestAnimationFrame(tick);
    });
  }, durationMs);
}

/**
 * Check for layout shifts during interaction
 */
export async function checkLayoutShiftDuringInteraction(
  page: Page,
  interaction: () => Promise<void>
): Promise<number> {
  // Measure CLS before
  const clsBefore = await page.evaluate(() => {
    return new Promise<number>((resolve) => {
      let clsValue = 0;
      const observer = new PerformanceObserver((entryList) => {
        entryList.getEntries().forEach((entry) => {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        });
      });
      observer.observe({ type: 'layout-shift', buffered: true });
      setTimeout(() => {
        observer.disconnect();
        resolve(clsValue);
      }, 100);
    });
  });

  // Perform interaction
  await interaction();

  // Measure CLS after
  const clsAfter = await page.evaluate(() => {
    return new Promise<number>((resolve) => {
      let clsValue = 0;
      const observer = new PerformanceObserver((entryList) => {
        entryList.getEntries().forEach((entry) => {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        });
      });
      observer.observe({ type: 'layout-shift', buffered: true });
      setTimeout(() => {
        observer.disconnect();
        resolve(clsValue);
      }, 500);
    });
  });

  return clsAfter - clsBefore;
}

/**
 * Generate performance report
 */
export function generatePerfReport(vitals: CoreWebVitals, bundle: BundleInfo, lighthouse?: LighthouseScores): string {
  let report = `# Performance Report\n\n`;

  report += `## Core Web Vitals\n\n`;
  report += `| Metric | Value | Budget | Status |\n`;
  report += `|--------|-------|--------|--------|\n`;
  report += `| LCP | ${vitals.lcp.toFixed(0)}ms | < 2500ms | ${vitals.lcp < 2500 ? '✅' : '❌'} |\n`;
  report += `| INP | ${vitals.inp.toFixed(0)}ms | < 200ms | ${vitals.inp < 200 ? '✅' : '❌'} |\n`;
  report += `| CLS | ${vitals.cls.toFixed(3)} | < 0.1 | ${vitals.cls < 0.1 ? '✅' : '❌'} |\n`;
  report += `| FCP | ${vitals.fcp.toFixed(0)}ms | < 1800ms | ${vitals.fcp < 1800 ? '✅' : '❌'} |\n`;
  report += `| TTFB | ${vitals.ttfb.toFixed(0)}ms | < 600ms | ${vitals.ttfb < 600 ? '✅' : '❌'} |\n\n`;

  report += `## Bundle Sizes\n\n`;
  report += `| Asset | Size | Budget | Status |\n`;
  report += `|-------|------|--------|--------|\n`;
  report += `| Total JS | ${(bundle.totalJS / 1024).toFixed(1)}KB | < 170KB | ${bundle.totalJS < 170_000 ? '✅' : '❌'} |\n`;
  report += `| Total CSS | ${(bundle.totalCSS / 1024).toFixed(1)}KB | < 50KB | ${bundle.totalCSS < 50_000 ? '✅' : '❌'} |\n\n`;

  if (lighthouse) {
    report += `## Lighthouse Scores\n\n`;
    report += `| Category | Score | Target | Status |\n`;
    report += `|----------|-------|--------|--------|\n`;
    report += `| Performance | ${lighthouse.performance} | > 90 | ${lighthouse.performance >= 90 ? '✅' : '❌'} |\n`;
    report += `| Accessibility | ${lighthouse.accessibility} | > 95 | ${lighthouse.accessibility >= 95 ? '✅' : '❌'} |\n`;
    report += `| Best Practices | ${lighthouse['best-practices']} | > 90 | ${lighthouse['best-practices'] >= 90 ? '✅' : '❌'} |\n`;
    report += `| SEO | ${lighthouse.seo} | > 90 | ${lighthouse.seo >= 90 ? '✅' : '❌'} |\n\n`;
  }

  report += `## Chunk Details\n\n`;
  bundle.chunks.forEach((chunk) => {
    report += `- ${chunk.name}: ${(chunk.size / 1024).toFixed(1)}KB\n`;
  });

  return report;
}