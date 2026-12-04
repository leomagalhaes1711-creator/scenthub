import { test, expect } from '@playwright/test';
import {
  setViewport,
  waitForFonts,
  waitForContentLoaded,
  openMegaMenu,
  closeMegaMenu,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('MegaMenu - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test.describe('Desktop', () => {
    VIEWPORTS.desktop && test('Trigger button @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await expect(trigger).toHaveScreenshot('mega-menu-trigger-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Trigger button hover @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.hover();
      await page.waitForTimeout(200);
      await expect(trigger).toHaveScreenshot('mega-menu-trigger-hover-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Trigger button focus @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.focus();
      await page.waitForTimeout(100);
      await expect(trigger).toHaveScreenshot('mega-menu-trigger-focus-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Menu panel open @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      const menu = page.locator('#mega-menu').first();
      await expect(menu).toHaveScreenshot('mega-menu-panel-open-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Menu panel - category cards @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      const categoryCards = page.locator('#mega-menu [role="menuitem"]').first();
      await expect(categoryCards).toHaveScreenshot('mega-menu-category-cards-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Menu panel - category card hover @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      const firstCard = page.locator('#mega-menu [role="menuitem"]').first();
      await firstCard.hover();
      await page.waitForTimeout(300); // Overlay transition
      await expect(firstCard).toHaveScreenshot('mega-menu-category-hover-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Menu panel - category card focus @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      const firstCard = page.locator('#mega-menu [role="menuitem"]').first();
      await firstCard.focus();
      await page.waitForTimeout(100);
      await expect(firstCard).toHaveScreenshot('mega-menu-category-focus-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Menu panel - category card active @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      // First category should be active by default
      const activeCard = page.locator('#mega-menu [role="menuitem"][aria-selected="true"]').first();
      if (await activeCard.count()) {
        await expect(activeCard).toHaveScreenshot('mega-menu-category-active-desktop.png', {
          animations: 'disabled',
        });
      }
    });

    VIEWPORTS.desktop && test('Menu panel - image area @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      const imageArea = page.locator('#mega-menu .aspect-\\[4/3\\]').first();
      await expect(imageArea).toHaveScreenshot('mega-menu-image-area-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Menu panel - gradient fallback @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      // Check gradient placeholder when no image
      const gradientArea = page.locator('#mega-menu [style*="gradient"]').first();
      if (await gradientArea.count()) {
        await expect(gradientArea).toHaveScreenshot('mega-menu-gradient-fallback-desktop.png', {
          animations: 'disabled',
        });
      }
    });

    VIEWPORTS.desktop && test('Menu panel - overlay on hover @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      const firstCard = page.locator('#mega-menu [role="menuitem"]').first();
      await firstCard.hover();
      await page.waitForTimeout(300);
      const overlay = firstCard.locator('.absolute.inset-0.bg-gradient-to-t').first();
      await expect(overlay).toHaveScreenshot('mega-menu-overlay-hover-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Menu panel - label on image @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      const firstCard = page.locator('#mega-menu [role="menuitem"]').first();
      await firstCard.hover();
      await page.waitForTimeout(300);
      const label = firstCard.locator('.absolute.bottom-4').first();
      await expect(label).toHaveScreenshot('mega-menu-label-hover-desktop.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Tablet', () => {
    VIEWPORTS.tablet && test('Menu panel @visual @tablet', async ({ page }) => {
      await setViewport(page, 'tablet');
      await openMegaMenu(page);
      const menu = page.locator('#mega-menu').first();
      await expect(menu).toHaveScreenshot('mega-menu-panel-tablet.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Mobile', () => {
    VIEWPORTS.mobile && test('Trigger button @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await expect(trigger).toHaveScreenshot('mega-menu-trigger-mobile.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Menu accordion open @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300); // Accordion animation
      const menu = page.locator('#mega-menu').first();
      await expect(menu).toHaveScreenshot('mega-menu-accordion-open-mobile.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Accordion - category item @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);
      const categoryItem = page.locator('#mega-menu details').first();
      await expect(categoryItem).toHaveScreenshot('mega-menu-accordion-item-mobile.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Accordion - category item open @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      // First item should be open by default
      const openItem = page.locator('#mega-menu details[open]').first();
      if (await openItem.count()) {
        await expect(openItem).toHaveScreenshot('mega-menu-accordion-item-open-mobile.png', {
          animations: 'disabled',
        });
      }
    });

    VIEWPORTS.mobile && test('Accordion - summary @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);
      const summary = page.locator('#mega-menu summary').first();
      await expect(summary).toHaveScreenshot('mega-menu-accordion-summary-mobile.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Accordion - chevron rotation @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);
      const chevron = page.locator('#mega-menu summary svg').first();
      await expect(chevron).toHaveScreenshot('mega-menu-accordion-chevron-mobile.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Accordion - content @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);
      const content = page.locator('#mega-menu details[open] > div').first();
      await expect(content).toHaveScreenshot('mega-menu-accordion-content-mobile.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Keyboard Navigation', () => {
    VIEWPORTS.desktop && test('Focus on first category @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      // Tab into menu
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);
      const focused = page.locator(':focus');
      await expect(focused).toHaveScreenshot('mega-menu-keyboard-first-focus-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Arrow key navigation @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      await page.keyboard.press('Tab'); // Focus first category
      await page.waitForTimeout(100);
      await page.keyboard.press('ArrowRight'); // Next category
      await page.waitForTimeout(100);
      const focused = page.locator(':focus');
      await expect(focused).toHaveScreenshot('mega-menu-keyboard-arrow-desktop.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Animation States', () => {
    VIEWPORTS.desktop && test('Menu entering @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.hover();
      // Capture during transition (300ms)
      await page.waitForTimeout(150);
      const menu = page.locator('#mega-menu').first();
      await expect(menu).toHaveScreenshot('mega-menu-entering-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Menu leaving @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await openMegaMenu(page);
      await closeMegaMenu(page);
      // Capture during transition (150ms delay + 300ms transition)
      await page.waitForTimeout(200);
      const menu = page.locator('#mega-menu').first();
      if (await menu.isVisible({ timeout: 500 })) {
        await expect(menu).toHaveScreenshot('mega-menu-leaving-desktop.png', {
          animations: 'disabled',
        });
      }
    });
  });
});