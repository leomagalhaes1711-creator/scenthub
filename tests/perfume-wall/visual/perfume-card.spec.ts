import { test, expect } from '@playwright/test';
import {
  setViewport,
  waitForFonts,
  waitForContentLoaded,
  waitForImages,
  hoverPerfumeCard,
  getPerfumeCards,
  getFirstPerfumeCard,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('PerfumeCard - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test.describe('Default State', () => {
    VIEWPORTS.desktop && test('Default card @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const card = await getFirstPerfumeCard(page);
      await waitForImages(page, card);
      await expect(card).toHaveScreenshot('perfume-card-default-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.tablet && test('Default card @visual @tablet', async ({ page }) => {
      await setViewport(page, 'tablet');
      const card = await getFirstPerfumeCard(page);
      await waitForImages(page, card);
      await expect(card).toHaveScreenshot('perfume-card-default-tablet.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Default card @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const card = await getFirstPerfumeCard(page);
      await waitForImages(page, card);
      await expect(card).toHaveScreenshot('perfume-card-default-mobile.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Hover State', () => {
    VIEWPORTS.desktop && test('Hover state @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const card = await getFirstPerfumeCard(page);
      await waitForImages(page, card);
      await hoverPerfumeCard(page, card);
      await expect(card).toHaveScreenshot('perfume-card-hover-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Hover state - image scale @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const card = await getFirstPerfumeCard(page);
      await waitForImages(page, card);

      // Get image element
      const image = card.locator('img').first();
      if (await image.count()) {
        await hoverPerfumeCard(page, card);
        // Check transform is applied
        const transform = await image.evaluate((el) => window.getComputedStyle(el).transform);
        expect(transform).not.toBe('none');
        expect(transform).not.toBe('matrix(1, 0, 0, 1, 0, 0)');
      }

      await expect(card).toHaveScreenshot('perfume-card-hover-scale.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Hover state - name underline @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const card = await getFirstPerfumeCard(page);
      await waitForImages(page, card);
      await hoverPerfumeCard(page, card);

      const name = card.locator('.card-perfume-name').first();
      const textDecoration = await name.evaluate((el) => window.getComputedStyle(el).textDecoration);
      expect(textDecoration).toContain('underline');

      await expect(card).toHaveScreenshot('perfume-card-hover-underline.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Focus State', () => {
    VIEWPORTS.desktop && test('Focus visible @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const card = await getFirstPerfumeCard(page);
      await waitForImages(page, card);

      // Focus the link inside the card
      const link = card.locator('a').first();
      await link.focus();
      await page.waitForTimeout(100);

      await expect(card).toHaveScreenshot('perfume-card-focus-desktop.png', {
        animations: 'disabled',
      });
    });

    VIEWPORTS.desktop && test('Focus ring on link @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const card = await getFirstPerfumeCard(page);
      const link = card.locator('a').first();
      await link.focus();

      const boxShadow = await link.evaluate((el) => window.getComputedStyle(el).boxShadow);
      expect(boxShadow).toContain('rgb(10, 10, 10)'); // Black focus ring
    });
  });

  test.describe('With Rating', () => {
    test('Card with rating stars @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      // Find a card with rating
      const cards = await getPerfumeCards(page);
      const count = await cards.count();

      let cardWithRating = null;
      for (let i = 0; i < count; i++) {
        const card = cards.nth(i);
        const rating = card.locator('.card-perfume-rating');
        if (await rating.count()) {
          cardWithRating = card;
          break;
        }
      }

      if (cardWithRating) {
        await waitForImages(page, cardWithRating);
        await expect(cardWithRating).toHaveScreenshot('perfume-card-with-rating.png', {
          animations: 'disabled',
        });
      } else {
        test.skip('No cards with rating found');
      }
    });

    test('Card without rating @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const cards = await getPerfumeCards(page);
      const count = await cards.count();

      let cardWithoutRating = null;
      for (let i = 0; i < count; i++) {
        const card = cards.nth(i);
        const rating = card.locator('.card-perfume-rating');
        if (!(await rating.count())) {
          cardWithoutRating = card;
          break;
        }
      }

      if (cardWithoutRating) {
        await waitForImages(page, cardWithoutRating);
        await expect(cardWithoutRating).toHaveScreenshot('perfume-card-without-rating.png', {
          animations: 'disabled',
        });
      } else {
        test.skip('All cards have ratings');
      }
    });
  });

  test.describe('With/Without Image', () => {
    test('Card with photo @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const cards = await getPerfumeCards(page);
      const count = await cards.count();

      let cardWithPhoto = null;
      for (let i = 0; i < count; i++) {
        const card = cards.nth(i);
        const img = card.locator('img').first();
        if (await img.count()) {
          cardWithPhoto = card;
          break;
        }
      }

      if (cardWithPhoto) {
        await waitForImages(page, cardWithPhoto);
        await expect(cardWithPhoto).toHaveScreenshot('perfume-card-with-photo.png', {
          animations: 'disabled',
        });
      } else {
        test.skip('No cards with photos found');
      }
    });

    test('Card with SVG fallback @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const cards = await getPerfumeCards(page);
      const count = await cards.count();

      let cardWithSvg = null;
      for (let i = 0; i < count; i++) {
        const card = cards.nth(i);
        const svg = card.locator('svg[viewBox="0 0 100 140"]').first();
        const img = card.locator('img').first();
        if (await svg.count() && !(await img.count())) {
          cardWithSvg = card;
          break;
        }
      }

      if (cardWithSvg) {
        await waitForImages(page, cardWithSvg);
        await expect(cardWithSvg).toHaveScreenshot('perfume-card-with-svg.png', {
          animations: 'disabled',
        });
      } else {
        test.skip('No cards with SVG fallback found');
      }
    });
  });

  test.describe('Skeleton State', () => {
    test('Card skeleton @visual', async ({ page }) => {
      // Intercept to delay loading
      await page.route('**/api/perfumes*', async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 5000));
        route.continue();
      });

      await page.goto('/perfumes');
      await page.waitForSelector('.skeleton-image', { state: 'visible' });
      await waitForFonts(page);

      const skeletonCard = page.locator('article.card-perfume').first();
      await expect(skeletonCard).toHaveScreenshot('perfume-card-skeleton.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Card Grid Layout', () => {
    test('Multiple cards in grid @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      await waitForImages(page, page.locator('.grid-perfumes'));

      // Take screenshot of first 4 cards
      const grid = page.locator('.grid-perfumes');
      await expect(grid).toHaveScreenshot('perfume-card-grid-4.png', {
        animations: 'disabled',
      });
    });

    test('Card spacing @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const cards = await getPerfumeCards(page);
      const count = await cards.count();

      if (count >= 2) {
        const card1 = cards.nth(0);
        const card2 = cards.nth(1);

        const gap = await page.evaluate(() => {
          const grid = document.querySelector('.grid-perfumes');
          if (!grid) return 0;
          const style = window.getComputedStyle(grid);
          return style.gap || style.gridGap || '0';
        });

        expect(gap).not.toBe('0');
        expect(gap).not.toBe('0px');
      }
    });
  });
});