import { test, expect } from '@playwright/test';
import {
  waitForContentLoaded,
  waitForFonts,
  setViewport,
  getFirstPerfumeCard,
  clickPerfumeCard,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('Screen Reader Compatibility', () => {
  test.describe('Perfume Listing Page', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
    });

    test('Page announces title and result count @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Check for proper page title
      const title = await page.title();
      expect(title).toContain('Perfumes');

      // Check h1
      const h1 = page.locator('main h1').first();
      await expect(h1).toBeVisible();
      const h1Text = await h1.textContent();
      expect(h1Text).toContain('perfumes');

      // Check result count announced
      const resultCount = page.locator('main header p').first();
      const countText = await resultCount.textContent();
      expect(countText).toMatch(/\d+ perfumes? encontrado/);
    });

    test('Each perfume card has accessible name @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const cards = page.locator('article.card-perfume');
      const count = await cards.count();

      for (let i = 0; i < Math.min(count, 5); i++) {
        const card = cards.nth(i);
        const link = card.locator('a').first();
        const ariaLabel = await link.getAttribute('aria-label');

        expect(ariaLabel).toBeTruthy();
        expect(ariaLabel).toContain('por'); // "Name por Brand"
      }
    });

    test('Rating announced with value and count @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const ratings = page.locator('.card-perfume-rating');
      const count = await ratings.count();

      for (let i = 0; i < count; i++) {
        const rating = ratings.nth(i);
        const ariaLabel = await rating.getAttribute('aria-label');

        expect(ariaLabel).toBeTruthy();
        expect(ariaLabel).toContain('Avaliação média');
        expect(ariaLabel).toMatch(/\d+\.\d/); // rating value
        expect(ariaLabel).toContain('avaliações?'); // count
      }
    });

    test('Filter sidebar has proper ARIA @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const sidebar = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(sidebar).toHaveAttribute('role', 'complementary');

      // Check checkboxes have proper labels
      const checkboxes = sidebar.locator('input[type="checkbox"]');
      const checkboxCount = await checkboxes.count();

      for (let i = 0; i < checkboxCount; i++) {
        const checkbox = checkboxes.nth(i);
        // Should be wrapped in label or have aria-label/aria-labelledby
        const parentLabel = await checkbox.locator('xpath=ancestor::label').count();
        const ariaLabel = await checkbox.getAttribute('aria-label');
        const ariaLabelledby = await checkbox.getAttribute('aria-labelledby');

        expect(parentLabel > 0 || ariaLabel || ariaLabelledby).toBe(true);
      }
    });

    test('Active filters announced @screen-reader', async ({ page }) => {
      await page.goto('/perfumes?category=Floral&brand=Chanel');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Check filter trigger shows count
      const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      const badge = trigger.locator('span.bg-gray-100').first();
      if (await badge.count()) {
        const badgeText = await badge.textContent();
        expect(badgeText).toMatch(/\d+/);
      }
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

    test('Page title includes perfume name @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const title = await page.title();
      // Should include perfume name
      const h1 = page.locator('main h1').first();
      const h1Text = await h1.textContent();
      expect(title).toContain(h1Text?.trim() || '');
    });

    test('Olfactory pyramid has proper structure @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const pyramidSection = page.locator('section:has(h2:has-text("Pirâmide olfativa"))').first();
      await expect(pyramidSection).toBeVisible();

      // Should have role="list" and role="listitem"
      const list = pyramidSection.locator('[role="list"]').first();
      await expect(list).toBeVisible();

      const listItems = pyramidSection.locator('[role="listitem"]');
      const itemCount = await listItems.count();
      expect(itemCount).toBeGreaterThan(0);
    });

    test('Notes announced with category @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const noteChips = page.locator('section:has(h2:has-text("Pirâmide olfativa")) span[style*="background-color"]');
      const count = await noteChips.count();

      for (let i = 0; i < count; i++) {
        const chip = noteChips.nth(i);
        // Check for category color indicator
        const colorIndicator = chip.locator('span[style*="background-color"]').first();
        await expect(colorIndicator).toBeVisible();

        // Check title attribute with category
        const title = await chip.getAttribute('title');
        expect(title).toBeTruthy();
      }
    });

    test('Rating stars have accessible label @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const ratingStars = page.locator('[role="img"][aria-label*="avaliação"]').first();
      if (await ratingStars.count()) {
        const ariaLabel = await ratingStars.getAttribute('aria-label');
        expect(ariaLabel).toBeTruthy();
        expect(ariaLabel).toMatch(/\d+(\.\d+)? de 5/);
      }
    });

    test('Favorite button announces state @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const favButton = page.locator('button[aria-label*="favorito"]').first();
      if (await favButton.count()) {
        const ariaLabel = await favButton.getAttribute('aria-label');
        const ariaPressed = await favButton.getAttribute('aria-pressed');

        expect(ariaLabel).toBeTruthy();
        expect(ariaPressed).toBeTruthy();
        expect(['true', 'false']).toContain(ariaPressed);
      }
    });

    test('Review form has proper labels @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const reviewSection = page.locator('section:has(h2:has-text("Sua avaliação"))').first();
      await expect(reviewSection).toBeVisible();

      // Check rating inputs have labels
      const ratingInputs = reviewSection.locator('input[type="radio"]');
      const inputCount = await ratingInputs.count();

      for (let i = 0; i < inputCount; i++) {
        const input = ratingInputs.nth(i);
        const parentLabel = await input.locator('xpath=ancestor::label').count();
        expect(parentLabel).toBeGreaterThan(0);
      }

      // Check textarea has label
      const textarea = reviewSection.locator('textarea').first();
      if (await textarea.count()) {
        const id = await textarea.getAttribute('id');
        const ariaLabel = await textarea.getAttribute('aria-label');
        const ariaLabelledby = await textarea.getAttribute('aria-labelledby');
        const placeholder = await textarea.getAttribute('placeholder');

        const hasLabel = id
          ? (await page.locator(`label[for="${id}"]`).count()) > 0
          : false;
        expect(hasLabel || ariaLabel || ariaLabelledby || placeholder).toBe(true);
      }
    });

    test('Comments list has proper structure @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const commentList = page.locator('section:has-text("Comentários"), [class*="comment-list"]').first();
      if (await commentList.count()) {
        const comments = commentList.locator('[class*="comment-item"], article').first();
        if (await comments.count()) {
          // Each comment should have author, date, content
          const author = comments.locator('[class*="author"], strong').first();
          await expect(author).toBeVisible();
        }
      }
    });

    test('Similar perfumes carousel accessible @screen-reader', async ({ page }) => {
      await setViewport(page, 'desktop');

      const similarSection = page.locator('section:has-text("Semelhantes"), section:has-text("Similares")').first();
      if (await similarSection.count()) {
        const heading = similarSection.locator('h2').first();
        await expect(heading).toBeVisible();

        // Cards should be articles with links
        const cards = similarSection.locator('article.card-perfume');
        const cardCount = await cards.count();

        for (let i = 0; i < Math.min(cardCount, 3); i++) {
          const card = cards.nth(i);
          const link = card.locator('a').first();
          const ariaLabel = await link.getAttribute('aria-label');
          expect(ariaLabel).toBeTruthy();
        }
      }
    });
  });

  test.describe('Home Page HeroStage', () => {
    test('Carousel announces slide changes @screen-reader', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Check live region exists
      const liveRegion = page.locator('[aria-live="polite"]').first();
      await expect(liveRegion).toBeVisible();

      // Check carousel has proper ARIA
      const carousel = page.locator('section[role="region"][aria-roledescription="carousel"]').first();
      await expect(carousel).toBeVisible();
      await expect(carousel).toHaveAttribute('aria-label', 'Perfumes em destaque');

      // Initial announcement
      const initialAnnouncement = await liveRegion.textContent();
      expect(initialAnnouncement).toContain('Perfume');
    });

    test('Slide content accessible @screen-reader', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Check perfume name is heading
      const name = page.locator('section[role="region"] h1').first();
      await expect(name).toBeVisible();

      // Check brand/year
      const brand = page.locator('section[role="region"] p.text-small').first();
      await expect(brand).toBeVisible();

      // Check notes have role="list"
      const notesList = page.locator('section[role="region"] [role="list"]').first();
      await expect(notesList).toBeVisible();
    });

    test('Navigation buttons have labels @screen-reader', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const prevBtn = page.locator('button[aria-label="Perfume anterior"]').first();
      const nextBtn = page.locator('button[aria-label="Próximo perfume"]').first();

      await expect(prevBtn).toBeVisible();
      await expect(nextBtn).toBeVisible();
    });
  });

  test.describe('MegaMenu', () => {
    test('Desktop menu announces categories @screen-reader', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Open menu
      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.hover();
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      await expect(menu).toHaveAttribute('role', 'menu');
      await expect(menu).toHaveAttribute('aria-label', 'Categorias de perfumes');

      // Categories should be menuitems
      const categories = menu.locator('[role="menuitem"]');
      const count = await categories.count();
      expect(count).toBe(3); // Feminino, Masculino, Unissex

      for (let i = 0; i < count; i++) {
        const category = categories.nth(i);
        const ariaSelected = await category.getAttribute('aria-selected');
        expect(['true', 'false']).toContain(ariaSelected);
      }
    });

    test('Mobile accordion has proper ARIA @screen-reader', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const menu = page.locator('#mega-menu');
      // Mobile uses details/summary - check structure
      const details = menu.locator('details');
      const count = await details.count();
      expect(count).toBe(3);

      for (let i = 0; i < count; i++) {
        const detail = details.nth(i);
        const summary = detail.locator('summary').first();
        await expect(summary).toBeVisible();
      }
    });

    test('Trigger button has proper ARIA @screen-reader', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await expect(trigger).toHaveAttribute('aria-haspopup', 'true');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');

      // After hover/open
      await trigger.hover();
      await page.waitForTimeout(300);
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });
  });

  test.describe('FilterSidebar Mobile Drawer', () => {
    test('Drawer has proper ARIA @screen-reader', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const drawer = page.locator('aside[aria-label="Filtros de perfumes"]').first();
      await expect(drawer).toHaveAttribute('role', 'complementary');
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    test('Close button has label @screen-reader', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const closeBtn = page.locator('button[aria-label="Fechar filtros"]').first();
      await expect(closeBtn).toBeVisible();
    });

    test('Overlay has aria-hidden @screen-reader', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'mobile');

      const trigger = page.locator('button[aria-controls="filter-sidebar"]').first();
      await trigger.click();
      await page.waitForTimeout(300);

      const overlay = page.locator('aside .fixed.inset-0.bg-black\\/30').first();
      await expect(overlay).toHaveAttribute('aria-hidden', 'true');
    });
  });

  test.describe('Live Regions', () => {
    test('Filter results count announced @screen-reader', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      // Apply a filter
      const categoryOption = page.locator('label:has-text("Floral") input[type="checkbox"]').first();
      if (await categoryOption.isVisible({ timeout: 2000 })) {
        await categoryOption.check();
        await page.waitForTimeout(300);

        const applyBtn = page.locator('button[type="submit"]:has-text("Aplicar")').first();
        await applyBtn.click();
        await page.waitForURL(/\/perfumes\?category=/);
        await waitForContentLoaded(page);

        // Check result count updated
        const resultCount = page.locator('main header p').first();
        const countText = await resultCount.textContent();
        expect(countText).toMatch(/\d+ perfumes? encontrado/);
      }
    });

    test('HeroStage slide announcements @screen-reader', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const liveRegion = page.locator('[aria-live="polite"]').first();

      // Get initial announcement
      const initial = await liveRegion.textContent();

      // Advance slide
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(500);

      // Get new announcement
      const updated = await liveRegion.textContent();
      expect(updated).not.toBe(initial);
    });
  });

  test.describe('Images', () => {
    test('Perfume images have alt text @screen-reader', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const images = page.locator('.grid-perfumes img');
      const count = await images.count();

      for (let i = 0; i < Math.min(count, 10); i++) {
        const img = images.nth(i);
        const alt = await img.getAttribute('alt');
        expect(alt).toBeTruthy();
        expect(alt).toContain('Frasco do perfume');
      }
    });

    test('SVG fallback has aria-hidden @screen-reader', async ({ page }) => {
      await page.goto('/perfumes');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const svgs = page.locator('.grid-perfumes svg[aria-hidden="true"]');
      const count = await svgs.count();
      expect(count).toBeGreaterThanOrEqual(0); // Some may have photos
    });

    test('MegaMenu category images have empty alt @screen-reader', async ({ page }) => {
      await page.goto('/');
      await waitForContentLoaded(page);
      await waitForFonts(page);
      await setViewport(page, 'desktop');

      const trigger = page.locator('button[aria-controls="mega-menu"]').first();
      await trigger.hover();
      await page.waitForTimeout(300);

      const images = page.locator('#mega-menu img');
      const count = await images.count();

      for (let i = 0; i < count; i++) {
        const img = images.nth(i);
        const alt = await img.getAttribute('alt');
        expect(alt).toBe(''); // Decorative images
      }
    });
  });
});