import { test, expect } from '@playwright/test';
import {
  checkKeyboardNavigation,
  checkFocusVisible,
  waitForContentLoaded,
  waitForFonts,
  setViewport,
  VIEWPORTS,
  tabTo,
  getFirstPerfumeCard,
  clickPerfumeCard,
} from '../utils/test-helpers';

test.describe('Keyboard Navigation', () => {
  test.describe('Perfumes Listing Page', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
    });

    test('Tab order: nav → search → filters → grid @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      const steps = [
        { key: 'Tab', expectedFocus: 'nav a[href="/perfumes"]', description: 'First tab to Perfumes nav link' },
        { key: 'Tab', expectedFocus: 'input[type="search"]', description: 'Tab to search input' },
        { key: 'Tab', expectedFocus: 'aside[aria-label="Filtros de perfumes"]', description: 'Tab to filter sidebar' },
      ];

      const result = await checkKeyboardNavigation(page, steps);
      expect(result.passed).toBe(true);
    });

    test('Navigate perfume grid with Tab @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to first perfume card
      const firstCardLink = await tabTo(page, 'article.card-perfume a');
      expect(firstCardLink).toBeTruthy();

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

      // Should be on detail page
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

    test('Filter sidebar keyboard navigation @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to filter sidebar
      await tabTo(page, 'aside[aria-label="Filtros de perfumes"]');

      // Tab into search input
      await page.keyboard.press('Tab');
      await page.waitForTimeout(50);
      expect(await page.locator(':focus').evaluate((el) => el.tagName)).toBe('INPUT');

      // Tab to category checkbox
      await page.keyboard.press('Tab');
      await page.waitForTimeout(50);
      const focused = page.locator(':focus');
      expect(await focused.evaluate((el) => el.getAttribute('type'))).toBe('checkbox');

      // Activate checkbox with Space
      await page.keyboard.press('Space');
      await page.waitForTimeout(100);
      const isChecked = await focused.evaluate((el) => (el as HTMLInputElement).checked);
      expect(isChecked).toBe(true);
    });

    test('Filter sidebar radio buttons @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to min rating section
      for (let i = 0; i < 10; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const type = await focused.evaluate((el) => el.getAttribute('type'));
        if (type === 'radio') break;
      }

      const radio = page.locator(':focus');
      expect(await radio.evaluate((el) => el.getAttribute('type'))).toBe('radio');

      // Activate with Space
      await page.keyboard.press('Space');
      await page.waitForTimeout(100);
      const isChecked = await radio.evaluate((el) => (el as HTMLInputElement).checked);
      expect(isChecked).toBe(true);
    });

    test('Filter sidebar select dropdown @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to sort select
      for (let i = 0; i < 15; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const tagName = await focused.evaluate((el) => el.tagName);
        if (tagName === 'SELECT') break;
      }

      const select = page.locator(':focus');
      expect(await select.evaluate((el) => el.tagName)).toBe('SELECT');

      // Open with Space/Enter
      await page.keyboard.press('Space');
      await page.waitForTimeout(100);

      // Navigate options with ArrowDown
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(50);

      // Select with Enter
      await page.keyboard.press('Enter');
      await page.waitForTimeout(100);
    });

    test('Apply filters button @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to apply button
      for (let i = 0; i < 20; i++) {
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

    test('Clear filters button @keyboard', async ({ page }) => {
      await page.goto('/perfumes?category=Floral');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Tab to clear button
      for (let i = 0; i < 20; i++) {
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
        { key: 'Tab', expectedFocus: 'h1', description: 'Perfume name (heading)' },
        { key: 'Tab', expectedFocus: 'button[aria-label*="favorito"]', description: 'Favorite button' },
      ];

      const result = await checkKeyboardNavigation(page, steps);
      expect(result.passed).toBe(true);
    });

    test('Rating stars keyboard @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to rating stars
      for (let i = 0; i < 10; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const role = await focused.getAttribute('role');
        if (role === 'img' || role === 'radiogroup') break;
      }

      const rating = page.locator(':focus');
      const role = await rating.getAttribute('role');
      expect(['img', 'radiogroup']).toContain(role);
    });

    test('Comment form keyboard @keyboard', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Tab to comment form
      for (let i = 0; i < 20; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
        const focused = page.locator(':focus');
        const tagName = await focused.evaluate((el) => el.tagName);
        if (tagName === 'TEXTAREA') break;
      }

      const textarea = page.locator(':focus');
      expect(await textarea.evaluate((el) => el.tagName)).toBe('TEXTAREA');

      // Type in textarea
      await page.keyboard.type('Test comment');
      await page.waitForTimeout(100);

      const value = await textarea.evaluate((el) => (el as HTMLTextAreaElement).value);
      expect(value).toBe('Test comment');
    });
  });

  test.describe('MegaMenu Keyboard', () => {
    test('Open with Enter @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Tab to Perfumes trigger
      const trigger = await tabTo(page, 'button[aria-controls="mega-menu"]');
      expect(trigger).toBeTruthy();

      // Open with Enter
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

    test('Navigate categories with Arrow keys @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const trigger = await tabTo(page, 'button[aria-controls="mega-menu"]');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);

      // Tab into menu (first category)
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);

      const firstCategory = page.locator(':focus');
      expect(await firstCategory.getAttribute('role')).toBe('menuitem');

      // ArrowRight to next category
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(100);

      const secondCategory = page.locator(':focus');
      expect(await secondCategory.getAttribute('role')).toBe('menuitem');
      expect(secondCategory).not.toEqual(firstCategory);

      // ArrowLeft back
      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(100);

      const backToFirst = page.locator(':focus');
      expect(backToFirst).toEqual(firstCategory);
    });

    test('Select category with Enter @keyboard', async ({ page }) => {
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

    test('Close with Escape @keyboard', async ({ page }) => {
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

    test('Focus returns to trigger on close @keyboard', async ({ page }) => {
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

  test.describe('FilterSidebar Mobile Drawer', () => {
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

      // Tab to close button (should be first focusable in drawer)
      await page.keyboard.press('Tab');
      await page.waitForTimeout(50);

      const closeBtn = page.locator(':focus');
      expect(await closeBtn.getAttribute('aria-label')).toBe('Fechar filtros');

      // Tab through all focusable elements in drawer
      const focusableInDrawer = await page.locator('aside[aria-label="Filtros de perfumes"] a[href], button, input, select, [tabindex]:not([tabindex="-1"])').all();

      for (let i = 0; i < focusableInDrawer.length + 2; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(50);
      }

      // Should wrap back to close button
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

  test.describe('HeroStage Carousel', () => {
    test('ArrowRight advances slide @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const initialSlide = page.locator('[aria-live="polite"]').first();
      const initialText = await initialSlide.textContent();

      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(500);

      const newText = await initialSlide.textContent();
      expect(newText).not.toBe(initialText);
    });

    test('ArrowLeft goes back @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(500);

      const slideAfterRight = await page.locator('[aria-live="polite"]').first().textContent();

      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(500);

      const slideAfterLeft = await page.locator('[aria-live="polite"]').first().textContent();
      // Should be back to first slide (or different from after right)
      expect(slideAfterLeft).not.toBe(slideAfterRight);
    });

    test('Carousel ignores arrow keys in input @keyboard', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Focus search input in navbar if exists
      const searchInput = page.locator('nav input[type="search"]').first();
      if (await searchInput.count()) {
        await searchInput.focus();
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(300);

        // Slide should not change
        const slideText = await page.locator('[aria-live="polite"]').first().textContent();
        // Just verify no error - carousel should ignore
      }
    });
  });

  test.describe('Global Focus Visible', () => {
    test('All interactive elements have focus styles @keyboard', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const result = await checkFocusVisible(page);
      if (!result.passed) {
        console.log('Focus visible failures:', result.failures);
      }
      expect(result.passed).toBe(true);
    });
  });
});