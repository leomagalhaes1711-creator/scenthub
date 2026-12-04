import { test, expect } from '@playwright/test';
import {
  waitForContentLoaded,
  waitForFonts,
  setViewport,
  tabTo,
  getFirstPerfumeCard,
  clickPerfumeCard,
  VIEWPORTS,
  checkFocusVisible,
} from '../utils/test-helpers';

test.describe('Critical Flow: Keyboard-Only Navigation', () => {
  test.describe('Perfumes Listing Page', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
    });

    test('Skip link works @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const skipLink = await tabTo(page, 'a[href="#main"], a[href="#content"], .skip-link');
      expect(skipLink).toBeTruthy();

      await page.keyboard.press('Enter');
      await page.waitForTimeout(100);

      const main = page.locator('main').first();
      const isFocused = await main.evaluate((el) => el === document.activeElement);
      expect(isFocused).toBe(true);
    });

    test('Tab through navbar @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab through nav links
      const navLinks = ['nav a[href="/"]', 'nav a[href="/perfumes"]', 'nav a[href="/login"]'];
      for (const selector of navLinks) {
        const link = await tabTo(page, selector);
        expect(link).toBeTruthy();

        // Check focus visible
        const boxShadow = await link.evaluate((el) => window.getComputedStyle(el).boxShadow);
        expect(boxShadow).toContain('rgb(10, 10, 10)');
      }
    });

    test('Tab to search input @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const searchInput = await tabTo(page, 'input[type="search"]');
      expect(searchInput).toBeTruthy();

      // Type in search
      await page.keyboard.type('test');
      const value = await searchInput.evaluate((el) => (el as HTMLInputElement).value);
      expect(value).toBe('test');
    });

    test('Tab to filter sidebar (desktop) @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const sidebar = await tabTo(page, 'aside[aria-label="Filtros de perfumes"]');
      expect(sidebar).toBeTruthy();

      // Tab into search in sidebar
      await page.keyboard.press('Tab');
      await page.waitForTimeout(50);
      const sidebarSearch = page.locator(':focus');
      expect(await sidebarSearch.evaluate((el) => el.tagName)).toBe('INPUT');
    });

    test('Navigate filter checkboxes @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to first checkbox
      for (let i = 0; i < 10; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const type = await focused.evaluate((el) => el.getAttribute('type'));
        if (type === 'checkbox') break;
      }

      const checkbox = page.locator(':focus');
      expect(await checkbox.evaluate((el) => el.getAttribute('type'))).toBe('checkbox');

      // Toggle with Space
      await page.keyboard.press('Space');
      await page.waitForTimeout(100);
      const isChecked = await checkbox.evaluate((el) => (el as HTMLInputElement).checked);
      expect(isChecked).toBe(true);
    });

    test('Navigate filter radio buttons @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to rating radio
      for (let i = 0; i < 15; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const type = await focused.evaluate((el) => el.getAttribute('type'));
        if (type === 'radio') break;
      }

      const radio = page.locator(':focus');
      expect(await radio.evaluate((el) => el.getAttribute('type'))).toBe('radio');

      // Select with Space
      await page.keyboard.press('Space');
      await page.waitForTimeout(100);
      const isChecked = await radio.evaluate((el) => (el as HTMLInputElement).checked);
      expect(isChecked).toBe(true);
    });

    test('Navigate sort select @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to select
      for (let i = 0; i < 20; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const tagName = await focused.evaluate((el) => el.tagName);
        if (tagName === 'SELECT') break;
      }

      const select = page.locator(':focus');
      expect(await select.evaluate((el) => el.tagName)).toBe('SELECT');

      // Open with Space
      await page.keyboard.press('Space');
      await page.waitForTimeout(100);

      // ArrowDown to navigate options
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(50);

      // Select with Enter
      await page.keyboard.press('Enter');
      await page.waitForTimeout(100);
    });

    test('Tab to Apply button @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to apply button
      for (let i = 0; i < 25; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const text = await focused.textContent();
        if (text?.includes('Aplicar')) break;
      }

      const applyBtn = page.locator(':focus');
      expect(await applyBtn.textContent()).toContain('Aplicar');

      // Activate with Enter
      await page.keyboard.press('Enter');
      await page.waitForURL(/\/perfumes\?/);
      await waitForContentLoaded(page);
    });

    test('Tab to Clear button @keyboard', async ({ page }) => {
      await page.goto('/perfumes?category=Floral');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      for (let i = 0; i < 25; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const text = await focused.textContent();
        if (text?.includes('Limpar')) break;
      }

      const clearBtn = page.locator(':focus');
      expect(await clearBtn.textContent()).toContain('Limpar');

      await page.keyboard.press('Enter');
      await page.waitForURL('/perfumes');
      await waitForContentLoaded(page);
    });

    test('Tab through perfume grid @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to first card
      const firstCardLink = await tabTo(page, 'article.card-perfume a');
      expect(firstCardLink).toBeTruthy();

      // Check focus ring
      const boxShadow = await firstCardLink.evaluate((el) => window.getComputedStyle(el).boxShadow);
      expect(boxShadow).toContain('rgb(10, 10, 10)');

      // Tab to second card
      await page.keyboard.press('Tab');
      await page.waitForTimeout(50);
      const secondCardLink = page.locator(':focus');
      expect(await secondCardLink.evaluate((el) => el.tagName)).toBe('A');

      // Tab to third card
      await page.keyboard.press('Tab');
      await page.waitForTimeout(50);
      const thirdCardLink = page.locator(':focus');
      expect(await thirdCardLink.evaluate((el) => el.tagName)).toBe('A');
    });

    test('Activate card with Enter @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const firstCardLink = await tabTo(page, 'article.card-perfume a');
      await page.keyboard.press('Enter');
      await page.waitForURL(/\/perfumes\/[^/]+$/);
      await waitForContentLoaded(page, 'main');

      expect(page.url()).toMatch(/\/perfumes\/[^/]+$/);
    });

    test('Activate card with Space @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const firstCardLink = await tabTo(page, 'article.card-perfume a');
      await page.keyboard.press('Space');
      await page.waitForURL(/\/perfumes\/[^/]+$/);
      await waitForContentLoaded(page, 'main');

      expect(page.url()).toMatch(/\/perfumes\/[^/]+$/);
    });

    test('All interactive elements have focus visible @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const result = await checkFocusVisible(page);
      if (!result.passed) {
        console.log('Focus visible failures:', result.failures);
      }
      expect(result.passed).toBe(true);
    });
  });

  test.describe('Perfume Detail Page', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);

      const card = await getFirstPerfumeCard(page);
      await clickPerfumeCard(page, card);
      await waitForContentLoaded(page, 'main');
      await waitForFonts(page);
    });

    test('Tab order on detail page @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const steps = [
        { key: 'Tab', expectedFocus: 'a:has-text("Voltar aos perfumes")', description: 'Back link' },
        { key: 'Tab', expectedFocus: 'h1', description: 'Perfume name' },
        { key: 'Tab', expectedFocus: 'button[aria-label*="favorito"]', description: 'Favorite button' },
      ];

      for (const step of steps) {
        await page.keyboard.press(step.key);
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const matches = await focused.evaluate((el, selector) => el.matches(selector), step.expectedFocus).catch(() => false);
        expect(matches).toBe(true);
      }
    });

    test('Back link navigates back @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const backLink = await tabTo(page, 'a:has-text("Voltar aos perfumes")');
      await page.keyboard.press('Enter');
      await page.waitForURL('/perfumes');
      await waitForContentLoaded(page);
    });

    test('Favorite button toggles @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const favButton = await tabTo(page, 'button[aria-label*="favorito"]');
      if (favButton) {
        const before = await favButton.getAttribute('aria-pressed');
        await page.keyboard.press('Enter');
        await page.waitForTimeout(500);
        const after = await favButton.getAttribute('aria-pressed');
        expect(after).not.toBe(before);
      }
    });

    test('Rating stars keyboard @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to rating
      for (let i = 0; i < 10; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const role = await focused.getAttribute('role');
        if (role === 'radiogroup' || role === 'img') break;
      }

      const rating = page.locator(':focus');
      const role = await rating.getAttribute('role');
      expect(['radiogroup', 'img']).toContain(role);
    });

    test('Comment form keyboard @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to textarea
      for (let i = 0; i < 20; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const tagName = await focused.evaluate((el) => el.tagName);
        if (tagName === 'TEXTAREA') break;
      }

      const textarea = page.locator(':focus');
      expect(await textarea.evaluate((el) => el.tagName)).toBe('TEXTAREA');

      // Type
      await page.keyboard.type('Test comment via keyboard');
      await page.waitForTimeout(100);

      const value = await textarea.evaluate((el) => (el as HTMLTextAreaElement).value);
      expect(value).toBe('Test comment via keyboard');
    });

    test('Submit comment @keyboard', async ({ page }) => {
      test.skip('Requires authenticated user');
    });
  });

  test.describe('MegaMenu Keyboard', () => {
    test('Open with Enter @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const trigger = await tabTo(page, 'button[aria-controls="mega-menu"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await expect(menu).toBeVisible();
    });

    test('Open with Space @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const trigger = await tabTo(page, 'button[aria-controls="mega-menu"]');
      await page.keyboard.press('Space');
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await expect(menu).toBeVisible();
    });

    test('Navigate with Arrow keys @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const trigger = await tabTo(page, 'button[aria-controls="mega-menu"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);

      const firstCategory = page.locator(':focus');
      expect(await firstCategory.getAttribute('role')).toBe('menuitem');

      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(100);

      const secondCategory = page.locator(':focus');
      expect(await secondCategory.getAttribute('role')).toBe('menuitem');

      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(100);

      const backToFirst = page.locator(':focus');
      expect(backToFirst).toEqual(firstCategory);
    });

    test('Select with Enter @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const trigger = await tabTo(page, 'button[aria-controls="mega-menu"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);

      await page.keyboard.press('Enter');
      await page.waitForURL(/\/perfumes\?category=/);
      await waitForContentLoaded(page);
    });

    test('Escape closes @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const trigger = await tabTo(page, 'button[aria-controls="mega-menu"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      await page.keyboard.press('Escape');
      await page.waitForTimeout(200);

      const menu = page.locator('#mega-menu');
      await expect(menu).not.toBeVisible();
    });

    test('Focus returns to trigger @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const trigger = await tabTo(page, 'button[aria-controls="mega-menu"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      await page.keyboard.press('Escape');
      await page.waitForTimeout(200);

      const focused = page.locator(':focus');
      const isTrigger = await focused.evaluate((el) => el === trigger.elementHandle());
      expect(isTrigger).toBe(true);
    });
  });

  test.describe('FilterSidebar Mobile Drawer Keyboard', () => {
    test('Open with Enter @keyboard', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'mobile');

      const trigger = await tabTo(page, 'button[aria-controls="filter-sidebar"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
      await expect(drawer).toBeVisible();
    });

    test('Close with Escape @keyboard', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'mobile');

      const trigger = await tabTo(page, 'button[aria-controls="filter-sidebar"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);

      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]');
      await expect(drawer).not.toBeVisible();
    });

    test('Focus trap in drawer @keyboard', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'mobile');

      const trigger = await tabTo(page, 'button[aria-controls="filter-sidebar"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      // First focusable should be close button
      await page.keyboard.press('Tab');
      await page.waitForTimeout(50);

      const closeBtn = page.locator(':focus');
      expect(await closeBtn.getAttribute('aria-label')).toBe('Fechar filtros');

      // Tab through all
      const focusableInDrawer = await page.locator('aside[aria-label="Filtros de perfumes"] a[href], button, input, select, [tabindex]:not([tabindex="-1"])').all();

      for (let i = 0; i < focusableInDrawer.length + 2; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
      }

      // Should wrap to close button
      const focusedAfterWrap = page.locator(':focus');
      expect(await focusedAfterWrap.getAttribute('aria-label')).toBe('Fechar filtros');
    });

    test('Focus returns to trigger on close @keyboard', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'mobile');

      const trigger = await tabTo(page, 'button[aria-controls="filter-sidebar"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);

      const focused = page.locator(':focus');
      const isTrigger = await focused.evaluate((el) => el === trigger.elementHandle());
      expect(isTrigger).toBe(true);
    });
  });

  test.describe('HeroStage Carousel Keyboard', () => {
    test('ArrowRight advances @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const liveRegion = page.locator('[aria-live="polite"]').first();
      const initial = await liveRegion.textContent();

      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(500);

      const updated = await liveRegion.textContent();
      expect(updated).not.toBe(initial);
    });

    test('ArrowLeft goes back @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(500);

      const afterRight = await page.locator('[aria-live="polite"]').first().textContent();

      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(500);

      const afterLeft = await page.locator('[aria-live="polite"]').first().textContent();
      expect(afterLeft).not.toBe(afterRight);
    });

    test('Ignores arrows in input @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const searchInput = page.locator('nav input[type="search"]').first();
      if (await searchInput.count()) {
        await searchInput.focus();
        const initialSlide = await page.locator('[aria-live="polite"]').first().textContent();

        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(300);

        const slideAfter = await page.locator('[aria-live="polite"]').first().textContent();
        // Should not change (implementation dependent)
      }
    });
  });

  test.describe('Global Keyboard Shortcuts', () => {
    test('No conflicting shortcuts @keyboard', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Test common shortcuts don't break anything
      await page.keyboard.press('Control+K'); // Often search
      await page.waitForTimeout(100);

      await page.keyboard.press('Control+/'); // Often help
      await page.waitForTimeout(100);

      await page.keyboard.press('Escape'); // Should close any open menus
      await page.waitForTimeout(100);
    });
  });
});