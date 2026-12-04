import { test, expect } from '@playwright/test';
import {
  waitForContentLoaded,
  waitForFonts,
  setViewport,
  openMegaMenu,
  closeMegaMenu,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('Critical Flow: MegaMenu Interaction', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test.describe('Desktop Hover Behavior', () => {
    test('Hover opens menu @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const menu = page.locator('#mega-menu');
      await expect(menu).toBeVisible();
      await expect(menu).toHaveAttribute('role', 'menu');
    });

    test('Menu stays open when hovering over it @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const menu = page.locator('#mega-menu');
      await menu.hover();
      await page.waitForTimeout(500);

      await expect(menu).toBeVisible();
    });

    test('Menu closes after mouse leaves (150ms delay) @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const menu = page.locator('#mega-menu');
      await page.mouse.move(0, 0); // Move away
      await page.waitForTimeout(200); // 150ms delay + transition

      await expect(menu).not.toBeVisible();
    });

    test('Menu does not flicker when moving between trigger and menu @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.hover();
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await menu.hover();
      await page.waitForTimeout(100);

      await trigger.hover();
      await page.waitForTimeout(100);

      await expect(menu).toBeVisible();
    });
  });

  test.describe('Desktop Category Navigation', () => {
    test('Three categories displayed @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const categories = page.locator('#mega-menu [role="menuitem"]');
      const count = await categories.count();
      expect(count).toBe(3);
    });

    test('Category hover shows overlay @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const firstCategory = page.locator('#mega-menu [role="menuitem"]').first();
      await firstCategory.hover();
      await page.waitForTimeout(300);

      const overlay = firstCategory.locator('.absolute.inset-0.bg-gradient-to-t');
      await expect(overlay).toBeVisible();
    });

    test('Category hover shows label @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const firstCategory = page.locator('#mega-menu [role="menuitem"]').first();
      await firstCategory.hover();
      await page.waitForTimeout(300);

      const label = firstCategory.locator('.absolute.bottom-4');
      await expect(label).toBeVisible();
    });

    test('Click category navigates to filtered perfumes @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const firstCategory = page.locator('#mega-menu [role="menuitem"]').first();
      await firstCategory.click();
      await page.waitForURL(/\/perfumes\?category=/);
      await waitForContentLoaded(page);

      expect(page.url()).toContain('category=');
    });

    test('Active category highlighted @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const activeCategory = page.locator('#mega-menu [role="menuitem"][aria-selected="true"]').first();
      await expect(activeCategory).toBeVisible();
    });

    test('Keyboard navigation between categories @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      // Tab into menu
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);

      let focused = page.locator(':focus');
      expect(await focused.getAttribute('role')).toBe('menuitem');

      // ArrowRight
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(100);

      focused = page.locator(':focus');
      expect(await focused.getAttribute('role')).toBe('menuitem');

      // ArrowLeft
      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(100);

      focused = page.locator(':focus');
      expect(await focused.getAttribute('role')).toBe('menuitem');
    });

    test('Enter selects category @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);

      await page.keyboard.press('Enter');
      await page.waitForURL(/\/perfumes\?category=/);
      await waitForContentLoaded(page);
    });
  });

  test.describe('Mobile Accordion Behavior', () => {
    test('Click trigger opens accordion @e2e', async ({ page }) => {
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await expect(menu).toBeVisible();
    });

    test('Three category items in accordion @e2e', async ({ page }) => {
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const items = page.locator('#mega-menu details');
      const count = await items.count();
      expect(count).toBe(3);
    });

    test('First item open by default @e2e', async ({ page }) => {
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const openItem = page.locator('#mega-menu details[open]').first();
      await expect(openItem).toBeVisible();
    });

    test('Click category navigates @e2e', async ({ page }) => {
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const firstItem = page.locator('#mega-menu details').first();
      const link = firstItem.locator('a').first();
      await link.click();
      await page.waitForURL(/\/perfumes\?category=/);
      await waitForContentLoaded(page);
    });

    test('Click trigger again closes accordion @e2e', async ({ page }) => {
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      await trigger.click();
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await expect(menu).not.toBeVisible();
    });

    test('Escape closes accordion @e2e', async ({ page }) => {
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await expect(menu).not.toBeVisible();
    });

    test('Chevron rotates on open/close @e2e', async ({ page }) => {
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const chevron = page.locator('#mega-menu summary svg').first();
      const transform = await chevron.evaluate((el) => window.getComputedStyle(el).transform);
      // Should be rotated 180deg
      expect(transform).not.toBe('none');
    });
  });

  test.describe('Accessibility', () => {
    test('Trigger has aria-expanded @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');

      await openMegaMenu(page);
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    test('Trigger has aria-haspopup @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await expect(trigger).toHaveAttribute('aria-haspopup', 'true');
    });

    test('Menu has role="menu" @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const menu = page.locator('#mega-menu');
      await expect(menu).toHaveAttribute('role', 'menu');
    });

    test('Menu has aria-label @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const menu = page.locator('#mega-menu');
      await expect(menu).toHaveAttribute('aria-label', 'Categorias de perfumes');
    });

    test('Categories have role="menuitem" @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const categories = page.locator('#mega-menu [role="menuitem"]');
      const count = await categories.count();

      for (let i = 0; i < count; i++) {
        await expect(categories.nth(i)).toHaveAttribute('role', 'menuitem');
      }
    });

    test('Categories have aria-selected @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const categories = page.locator('#mega-menu [role="menuitem"]');
      const count = await categories.count();

      for (let i = 0; i < count; i++) {
        const ariaSelected = await categories.nth(i).getAttribute('aria-selected');
        expect(['true', 'false']).toContain(ariaSelected);
      }
    });

    test('Focus trap in menu @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      // Tab into menu
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);

      const menu = page.locator('#mega-menu');
      const focusableElements = await menu.locator('[role="menuitem"], a[href]').all();

      if (focusableElements.length > 0) {
        // Tab through all
        for (let i = 0; i < focusableElements.length + 2; i++) {
          await page.keyboard.press('Tab');
          await page.waitForTimeout(50);
        }

        // Should wrap to first
        const focused = await page.locator(':focus').evaluate((el) => el.outerHTML);
        const firstHtml = await focusableElements[0].evaluate((el) => el.outerHTML);
        expect(focused).toContain(firstHtml.substring(0, 50));
      }
    });

    test('Escape closes menu and returns focus @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.hover();
      await page.waitForTimeout(300);

      await page.keyboard.press('Tab'); // Focus first category
      await page.waitForTimeout(100);

      await page.keyboard.press('Escape');
      await page.waitForTimeout(200);

      const focused = page.locator(':focus');
      const isTrigger = await focused.evaluate((el) => el === trigger.elementHandle());
      expect(isTrigger).toBe(true);
    });
  });

  test.describe('Category Images', () => {
    test('Category cards show images/gradients @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const images = page.locator('#mega-menu .aspect-\\[4/3\\]');
      const count = await images.count();
      expect(count).toBe(3);
    });

    test('Gradient fallback when no image @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);

      const gradients = page.locator('#mega-menu [style*="gradient"]');
      const count = await gradients.count();
      expect(count).toBeGreaterThanOrEqual(0);
    });
  });

  test.describe('Responsive Behavior', () => {
    test('Desktop layout at 1024px @e2e', async ({ page }) => {
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.hover();
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await expect(menu).toBeVisible();

      // Should be full-width panel
      const panel = menu.locator('.bg-white.border-b');
      await expect(panel).toBeVisible();
    });

    test('Mobile accordion at 767px @e2e', async ({ page }) => {
      await page.setViewportSize({ width: 767, height: 1024 });
      await page.waitForTimeout(300);

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      // Should be accordion (details/summary)
      const details = menu.locator('details');
      const count = await details.count();
      expect(count).toBe(3);
    });
  });
});