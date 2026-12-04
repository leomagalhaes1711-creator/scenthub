import { test, expect } from '@playwright/test';
import {
  setViewport,
  waitForFonts,
  waitForContentLoaded,
  waitForImages,
  getFirstPerfumeCard,
  clickPerfumeCard,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('Perfume Detail Page - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);

    // Click first perfume to go to detail page
    const card = await getFirstPerfumeCard(page);
    await clickPerfumeCard(page, card);
    await waitForContentLoaded(page, 'main');
    await waitForFonts(page);
  });

  test.describe('Full Page', () => {
    VIEWPORTS.desktop && test('Full page @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      await waitForImages(page, page.locator('main'));
      await expect(page).toHaveScreenshot('perfume-detail-desktop-full.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    VIEWPORTS.tablet && test('Full page @visual @tablet', async ({ page }) => {
      await setViewport(page, 'tablet');
      await waitForImages(page, page.locator('main'));
      await expect(page).toHaveScreenshot('perfume-detail-tablet-full.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    VIEWPORTS.mobile && test('Full page @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      await waitForImages(page, page.locator('main'));
      await expect(page).toHaveScreenshot('perfume-detail-mobile-full.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });

    VIEWPORTS.largeDesktop && test('Full page @visual @large-desktop', async ({ page }) => {
      await setViewport(page, 'largeDesktop');
      await waitForImages(page, page.locator('main'));
      await expect(page).toHaveScreenshot('perfume-detail-large-desktop-full.png', {
        fullPage: true,
        animations: 'disabled',
      });
    });
  });

  test.describe('Hero Section', () => {
    test('Hero section with photo @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const hero = page.locator('main > section.bg-white').first();
      await waitForImages(page, hero);
      await expect(hero).toHaveScreenshot('perfume-detail-hero-photo.png', {
        animations: 'disabled',
      });
    });

    test('Hero section with SVG fallback @visual', async ({ page }) => {
      // Navigate to a perfume without image
      // This would require knowing a specific perfume ID without image
      // For now, we'll test the component rendering

      await setViewport(page, 'desktop');
      const hero = page.locator('main > section.bg-white').first();
      const hasPhoto = await hero.locator('img').count() > 0;

      if (!hasPhoto) {
        await waitForImages(page, hero);
        await expect(hero).toHaveScreenshot('perfume-detail-hero-svg.png', {
          animations: 'disabled',
        });
      } else {
        test.skip('Current perfume has photo, skipping SVG fallback test');
      }
    });

    test('Back link @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const backLink = page.locator('a:has-text("Voltar aos perfumes")').first();
      await expect(backLink).toHaveScreenshot('perfume-detail-back-link.png', {
        animations: 'disabled',
      });
    });

    test('Perfume info (brand, name, rating) @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const infoSection = page.locator('main > section.bg-white > div > div:first-child').first();
      await expect(infoSection).toHaveScreenshot('perfume-detail-info.png', {
        animations: 'disabled',
      });
    });

    test('Metadata (year, perfumer) @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const metaSection = page.locator('dl').first();
      await expect(metaSection).toHaveScreenshot('perfume-detail-metadata.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Description Section', () => {
    test('Description @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const description = page.locator('main > div.container-page > p').first();
      if (await description.count()) {
        await expect(description).toHaveScreenshot('perfume-detail-description.png', {
          animations: 'disabled',
        });
      } else {
        test.skip('No description for this perfume');
      }
    });
  });

  test.describe('Olfactory Pyramid (PerfumeNotes)', () => {
    test('Pyramid section @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const pyramidSection = page.locator('section:has(h2:has-text("Pirâmide olfativa"))').first();
      await expect(pyramidSection).toHaveScreenshot('perfume-detail-pyramid.png', {
        animations: 'disabled',
      });
    });

    test('Top notes @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const topNotes = page.locator('section:has(h2:has-text("Pirâmide olfativa")) article').first();
      if (await topNotes.count()) {
        await expect(topNotes).toHaveScreenshot('perfume-detail-top-notes.png', {
          animations: 'disabled',
        });
      }
    });

    test('Heart notes @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const heartNotes = page.locator('section:has(h2:has-text("Pirâmide olfativa")) article').nth(1);
      if (await heartNotes.count()) {
        await expect(heartNotes).toHaveScreenshot('perfume-detail-heart-notes.png', {
          animations: 'disabled',
        });
      }
    });

    test('Base notes @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const baseNotes = page.locator('section:has(h2:has-text("Pirâmide olfativa")) article').nth(2);
      if (await baseNotes.count()) {
        await expect(baseNotes).toHaveScreenshot('perfume-detail-base-notes.png', {
          animations: 'disabled',
        });
      }
    });

    test('Note chips colored by category @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const pyramidSection = page.locator('section:has(h2:has-text("Pirâmide olfativa"))').first();
      const noteChips = pyramidSection.locator('span[style*="background-color"]');
      const count = await noteChips.count();

      if (count > 0) {
        // Check first chip has color
        const firstChip = noteChips.first();
        const bgColor = await firstChip.evaluate((el) => window.getComputedStyle(el).backgroundColor);
        expect(bgColor).not.toBe('rgba(0, 0, 0, 0)');
        expect(bgColor).not.toBe('transparent');

        await expect(pyramidSection).toHaveScreenshot('perfume-detail-colored-chips.png', {
          animations: 'disabled',
        });
      }
    });
  });

  test.describe('Review Section', () => {
    test('User review form @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const reviewSection = page.locator('section:has(h2:has-text("Sua avaliação"))').first();
      await expect(reviewSection).toHaveScreenshot('perfume-detail-review-form.png', {
        animations: 'disabled',
      });
    });

    test('Rating stars @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const ratingStars = page.locator('[role="img"][aria-label*="avaliação"]').first();
      if (await ratingStars.count()) {
        await expect(ratingStars).toHaveScreenshot('perfume-detail-rating-stars.png', {
          animations: 'disabled',
        });
      }
    });

    test('Comment list @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const commentList = page.locator('section:has(h2:has-text("Comentários")), section:has-text("Comentários")').first();
      if (await commentList.count()) {
        await expect(commentList).toHaveScreenshot('perfume-detail-comments.png', {
          animations: 'disabled',
        });
      } else {
        // Check for CommentList component
        const comments = page.locator('.comment-list, [class*="comment"]').first();
        if (await comments.count()) {
          await expect(comments).toHaveScreenshot('perfume-detail-comments.png', {
            animations: 'disabled',
          });
        }
      }
    });
  });

  test.describe('Similar Perfumes', () => {
    test('Similar perfumes carousel @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const similarSection = page.locator('section:has-text("Semelhantes"), section:has-text("Similares")').first();
      if (await similarSection.count()) {
        await waitForImages(page, similarSection);
        await expect(similarSection).toHaveScreenshot('perfume-detail-similar.png', {
          animations: 'disabled',
        });
      } else {
        test.skip('No similar perfumes section found');
      }
    });

    test('Similar perfumes empty state @visual', async ({ page }) => {
      // Would need a perfume with no similar ones
      test.skip('Requires specific test data');
    });
  });

  test.describe('Favorite Button', () => {
    test('Favorite button - not favorited @visual', async ({ page }) => {
      await setViewport(page, 'desktop');
      const favButton = page.locator('button[aria-label*="favorito"], button[aria-label*="favoritar"]').first();
      if (await favButton.count()) {
        const isPressed = await favButton.getAttribute('aria-pressed');
        if (isPressed === 'false') {
          await expect(favButton).toHaveScreenshot('perfume-detail-fav-not-favorited.png', {
            animations: 'disabled',
          });
        }
      }
    });

    test('Favorite button - favorited @visual', async ({ page }) => {
      // Would require clicking the button first
      test.skip('Requires interaction test');
    });
  });

  test.describe('Empty States', () => {
    test('No reviews @visual', async ({ page }) => {
      // Navigate to perfume with no reviews
      test.skip('Requires specific test data');
    });

    test('No notes @visual', async ({ page }) => {
      // Navigate to perfume with no notes
      test.skip('Requires specific test data');
    });

    test('No similar perfumes @visual', async ({ page }) => {
      test.skip('Requires specific test data');
    });
  });
});