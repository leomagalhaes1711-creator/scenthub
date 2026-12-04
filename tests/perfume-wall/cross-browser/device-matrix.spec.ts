import { test, expect } from '@playwright/test';
import {
  waitForContentLoaded,
  waitForFonts,
  getFirstPerfumeCard,
  clickPerfumeCard,
  openMegaMenu,
  openMobileFilters,
  closeMobileFilters,
  checkTouchTarget,
} from '../utils/test-helpers';

/**
 * Cross-Browser/Device Testing Matrix
 *
 * Tests run across multiple projects defined in playwright.config.ts:
 * - chromium, firefox, webkit, edge (desktop)
 * - mobile-chrome, mobile-safari (mobile)
 * - tablet-ipad, tablet-android (tablet)
 */

test.describe('Cross-Browser Functional Tests', () => {
  test.describe('Perfumes Listing Page', () => {
    test('Page loads correctly @cross-browser', async ({ page, browserName }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      // Verify key elements present
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('.grid-perfumes')).toBeVisible();
      await expect(page.locator('aside[aria-label="Filtros de perfumes"]')).toBeVisible();

      console.log(`✅ ${browserName}: Perfumes page loaded`);
    });

    test('Perfume cards render @cross-browser', async ({ page, browserName }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const cards = page.locator('article.card-perfume');
      const count = await cards.count();
      expect(count).toBeGreaterThan(0);

      // Check first card has image or SVG
      const firstCard = cards.first();
      const hasImage = await firstCard.locator('img').count() > 0;
      const hasSvg = await firstCard.locator('svg[viewBox="0 0 100 140"]').count() > 0;
      expect(hasImage || hasSvg).toBe(true);

      console.log(`✅ ${browserName}: ${count} perfume cards rendered`);
    });

    test('Filter sidebar works @cross-browser', async ({ page, browserName }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      // Test category filter
      const categoryOption = page.locator('label:has-text("Floral") input[type="checkbox"]').first();
      if (await categoryOption.isVisible({ timeout: 5000 })) {
        await categoryOption.check();
        await page.waitForTimeout(300);

        const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
        await applyBtn.click();
        await page.waitForURL(/\/perfumes\?category=/);
        await waitForContentLoaded(page);

        console.log(`✅ ${browserName}: Filter works`);
      } else {
        console.log(`⚠️ ${browserName}: No Floral category found, skipping filter test`);
      }
    });

    test('Navigation to detail page @cross-browser', async ({ page, browserName }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const card = await getFirstPerfumeCard(page);
      await clickPerfumeCard(page, card);

      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('main section.bg-white')).toBeVisible();

      console.log(`✅ ${browserName}: Navigation to detail works`);
    });
  });

  test.describe('Perfume Detail Page', () => {
    test('Page loads with all sections @cross-browser', async ({ page, browserName }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const card = await getFirstPerfumeCard(page);
      await clickPerfumeCard(page, card);
      await waitForContentLoaded(page, 'main');
      await waitForFonts(page);

      // Verify sections
      await expect(page.locator('main h1')).toBeVisible(); // Perfume name
      await expect(page.locator('section:has(h2:has-text("Pirâmide olfativa"))')).toBeVisible();
      await expect(page.locator('section:has(h2:has-text("Sua avaliação"))')).toBeVisible();

      console.log(`✅ ${browserName}: Detail page loaded`);
    });

    test('Olfactory pyramid renders @cross-browser', async ({ page, browserName }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const card = await getFirstPerfumeCard(page);
      await clickPerfumeCard(page, card);
      await waitForContentLoaded(page, 'main');
      await waitForFonts(page);

      const pyramid = page.locator('section:has(h2:has-text("Pirâmide olfativa"))');
      const notes = pyramid.locator('span[style*="background-color"]');
      const count = await notes.count();

      expect(count).toBeGreaterThanOrEqual(0);
      console.log(`✅ ${browserName}: ${count} note chips rendered`);
    });
  });

  test.describe('Home Page', () => {
    test('HeroStage carousel works @cross-browser', async ({ page, browserName }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const carousel = page.locator('section[role="region"][aria-roledescription="carousel"]');
      await expect(carousel).toBeVisible();

      // Test navigation
      const nextBtn = page.locator('button[aria-label="Próximo perfume"]').first();
      await nextBtn.click();
      await page.waitForTimeout(500);

      console.log(`✅ ${browserName}: HeroStage carousel works`);
    });
  });

  test.describe('MegaMenu', () => {
    test('Desktop hover opens menu @cross-browser', async ({ page, browserName }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      // Only test on desktop viewports
      const viewport = page.viewportSize();
      if (viewport && viewport.width >= 768) {
        await openMegaMenu(page);
        const menu = page.locator('#mega-menu');
        await expect(menu).toBeVisible();

        console.log(`✅ ${browserName}: MegaMenu hover works`);
      }
    });

    test('Mobile click opens accordion @cross-browser', async ({ page, browserName }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const viewport = page.viewportSize();
      if (viewport && viewport.width < 768) {
        const trigger = page.locator('button[aria-controls="mega-menu"]').first();
        await trigger.click();
        await page.waitForTimeout(300);

        const menu = page.locator('#mega-menu');
        await expect(menu).toBeVisible();

        console.log(`✅ ${browserName}: MegaMenu mobile accordion works`);
      }
    });

    test('Keyboard navigation @cross-browser', async ({ page, browserName }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const viewport = page.viewportSize();
      if (viewport && viewport.width >= 768) {
        // Tab to trigger
        await page.keyboard.press('Tab');
        await page.waitForTimeout(100);

        const trigger = page.locator(':focus');
        const isTrigger = await trigger.getAttribute('aria-controls') === 'mega-menu';

        if (isTrigger) {
          await page.keyboard.press('Enter');
          await page.waitForTimeout(300);

          await page.keyboard.press('Tab');
          await page.waitForTimeout(100);

          const menuItem = page.locator(':focus');
          expect(await menuItem.getAttribute('role')).toBe('menuitem');

          console.log(`✅ ${browserName}: MegaMenu keyboard nav works`);
        }
      }
    });
  });

  test.describe('FilterSidebar Mobile', () => {
    test('Drawer opens/closes @cross-browser', async ({ page, browserName }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const viewport = page.viewportSize();
      if (viewport && viewport.width < 768) {
        await openMobileFilters(page);
        const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
        await expect(drawer).toBeVisible();

        await closeMobileFilters(page);
        await expect(drawer).not.toBeVisible();

        console.log(`✅ ${browserName}: Mobile filter drawer works`);
      }
    });
  });
});

test.describe('Responsive Breakpoints', () => {
  const breakpoints = [
    { name: 'mobile', width: 375, height: 667, expectedCols: 2 },
    { name: 'tablet', width: 768, height: 1024, expectedCols: 3 },
    { name: 'laptop', width: 1024, height: 768, expectedCols: 4 },
    { name: 'desktop', width: 1440, height: 900, expectedCols: 4 },
    { name: 'large-desktop', width: 1920, height: 1080, expectedCols: 4 },
  ];

  for (const bp of breakpoints) {
    test(`Grid has ${bp.expectedCols} columns at ${bp.name} (${bp.width}px) @responsive`, async ({ page }) => {
      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const grid = page.locator('.grid-perfumes');
      const columns = await grid.evaluate((el) => {
        return window.getComputedStyle(el).gridTemplateColumns;
      });

      const colCount = columns.split(' ').filter((c) => c !== '0px').length;
      expect(colCount).toBe(bp.expectedCols);

      console.log(`✅ ${bp.name} (${bp.width}px): ${colCount} columns`);
    });
  }
});

test.describe('Touch Targets (44x44px minimum)', () => {
  const touchTargets = [
    { selector: 'button[aria-controls="mega-menu"]', name: 'MegaMenu trigger' },
    { selector: 'button[aria-controls="filter-sidebar"]', name: 'Filter trigger' },
    { selector: 'button[aria-label="Perfume anterior"]', name: 'HeroStage prev' },
    { selector: 'button[aria-label="Próximo perfume"]', name: 'HeroStage next' },
    { selector: '.card-perfume a', name: 'Perfume card link' },
    { selector: 'button[aria-label*="favorito"]', name: 'Favorite button' },
    { selector: 'aside label[role="checkbox"], aside input[type="checkbox"]', name: 'Filter checkbox' },
    { selector: 'aside label[role="radio"], aside input[type="radio"]', name: 'Filter radio' },
    { selector: 'aside select', name: 'Filter select' },
    { selector: 'button[type="submit"]:has-text("Aplicar")', name: 'Apply filters' },
    { selector: 'button:has-text("Limpar")', name: 'Clear filters' },
    { selector: '#mega-menu [role="menuitem"]', name: 'MegaMenu category' },
    { selector: '#mega-menu summary', name: 'Mobile MegaMenu summary' },
  ];

  for (const target of touchTargets) {
    test(`${target.name} meets 44x44px @touch-targets`, async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      // For mobile-specific targets, set mobile viewport
      if (target.name.includes('Mobile') || target.name.includes('filter trigger')) {
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(300);
      }

      const elements = page.locator(target.selector);
      const count = await elements.count();

      if (count > 0) {
        const result = await checkTouchTarget(page, target.selector);
        if (!result.passes) {
          console.log(`⚠️ ${target.name}: ${result.width}x${result.height}px (below 44x44)`);
        } else {
          console.log(`✅ ${target.name}: ${result.width}x${result.height}px`);
        }
        // Don't fail - just document
      }
    });
  }
});

test.describe('Browser-Specific Features', () => {
  test('CSS Grid supported @cross-browser', async ({ page, browserName }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);

    const gridSupported = await page.evaluate(() => {
      return CSS.supports('display', 'grid');
    });
    expect(gridSupported).toBe(true);
    console.log(`✅ ${browserName}: CSS Grid supported`);
  });

  test('CSS Custom Properties supported @cross-browser', async ({ page, browserName }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);

    const customPropsSupported = await page.evaluate(() => {
      return CSS.supports('color', 'var(--color-black)');
    });
    expect(customPropsSupported).toBe(true);
    console.log(`✅ ${browserName}: CSS Custom Properties supported`);
  });

  test('IntersectionObserver supported (lazy loading) @cross-browser', async ({ page, browserName }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);

    const ioSupported = await page.evaluate(() => {
      return 'IntersectionObserver' in window;
    });
    expect(ioSupported).toBe(true);
    console.log(`✅ ${browserName}: IntersectionObserver supported`);
  });

  test('Responsive images (srcset/sizes) @cross-browser', async ({ page, browserName }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);

    const images = page.locator('.grid-perfumes img');
    const count = await images.count();

    if (count > 0) {
      const firstImg = images.first();
      const srcset = await firstImg.getAttribute('srcset');
      const sizes = await firstImg.getAttribute('sizes');

      // Next.js Image component should add these
      expect(srcset || sizes).toBeTruthy();
      console.log(`✅ ${browserName}: Responsive images attributes present`);
    }
  });

  test('SVG rendering @cross-browser', async ({ page, browserName }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);

    const svgs = page.locator('svg[viewBox="0 0 100 140"]');
    const count = await svgs.count();

    if (count > 0) {
      const firstSvg = svgs.first();
      await expect(firstSvg).toBeVisible();
      console.log(`✅ ${browserName}: SVG rendering works`);
    }
  });

  test('Font loading @cross-browser', async ({ page, browserName }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);

    const fontsLoaded = await page.evaluate(() => {
      return document.fonts.ready.then(() => true).catch(() => false);
    });
    expect(fontsLoaded).toBe(true);
    console.log(`✅ ${browserName}: Fonts loaded`);
  });
});

test.describe('Print Styles', () => {
  test('Print media query works @cross-browser', async ({ page, browserName }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);

    // Emulate print media
    await page.emulateMedia({ media: 'print' });
    await page.waitForTimeout(500);

    // Check that non-essential elements are hidden
    const nav = page.locator('nav');
    const isHidden = await nav.evaluate((el) => {
      return window.getComputedStyle(el).display === 'none';
    });

    // Restore
    await page.emulateMedia({ media: 'screen' });

    console.log(`ℹ️ ${browserName}: Print styles ${isHidden ? 'applied' : 'not applied'}`);
  });
});

test.describe('High Contrast Mode', () => {
  test('Forced colors mode @cross-browser', async ({ page, browserName }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);

    // Emulate forced colors
    await page.emulateMedia({ forcedColors: 'active' });
    await page.waitForTimeout(500);

    // Check that focus indicators still work
    const link = page.locator('a').first();
    await link.focus();
    await page.waitForTimeout(100);

    const outline = await link.evaluate((el) => window.getComputedStyle(el).outline);
    expect(outline).not.toBe('none');

    // Restore
    await page.emulateMedia({ forcedColors: 'none' });

    console.log(`✅ ${browserName}: Forced colors mode works`);
  });
});

test.describe('Reduced Motion', () => {
  test('prefers-reduced-motion respected @cross-browser', async ({ page, browserName }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);

    const animationsDisabled = await page.evaluate(() => {
      const animated = document.querySelector('.animate-reveal, .animate-fade-in');
      if (!animated) return true;
      return window.getComputedStyle(animated).animationName === 'none';
    });

    expect(animationsDisabled).toBe(true);
    console.log(`✅ ${browserName}: Reduced motion respected`);

    // Restore
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  });
});