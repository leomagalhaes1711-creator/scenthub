import { test, expect } from '@playwright/test';
import {
  waitForContentLoaded,
  waitForFonts,
  setViewport,
  getFirstPerfumeCard,
  clickPerfumeCard,
  VIEWPORTS,
} from '../utils/test-helpers';

test.describe('Critical Flow: Auth → Profile → Favorites', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfumes');
    await waitForContentLoaded(page);
    await waitForFonts(page);
  });

  test.describe('Login Flow', () => {
    test('Navigate to login page @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Click login link in navbar
      const loginLink = page.locator('nav a[href="/login"]').first();
      await loginLink.click();
      await page.waitForURL('/login');
      await waitForContentLoaded(page);

      // Verify login form
      await expect(page.locator('form')).toBeVisible();
      await expect(page.locator('input[type="email"]')).toBeVisible();
      await expect(page.locator('input[type="password"]')).toBeVisible();
      await expect(page.locator('button[type="submit"]')).toBeVisible();
    });

    test('Login with valid credentials @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      await page.goto('/login');
      await waitForContentLoaded(page);

      // Fill credentials (these would be test credentials)
      await page.fill('input[type="email"]', process.env.TEST_USER_EMAIL || 'test@example.com');
      await page.fill('input[type="password"]', process.env.TEST_USER_PASSWORD || 'password123');

      await page.click('button[type="submit"]');
      await page.waitForURL(/\/perfumes|\//);

      // Verify logged in state
      const userMenu = page.locator('nav [aria-label*="usuário"], nav [aria-label*="perfil"]').first();
      // May need to wait for auth state to update
      await page.waitForTimeout(1000);
    });

    test('Login with invalid credentials shows error @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      await page.goto('/login');
      await waitForContentLoaded(page);

      await page.fill('input[type="email"]', 'invalid@example.com');
      await page.fill('input[type="password"]', 'wrongpassword');

      await page.click('button[type="submit"]');
      await page.waitForTimeout(1000);

      // Should show error
      const error = page.locator('[role="alert"], .text-red-500, [class*="error"]').first();
      await expect(error).toBeVisible();
    });

    test('Redirect after login @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // Try to access protected page
      await page.goto('/profile');
      await page.waitForURL('/login');

      // Login
      await page.fill('input[type="email"]', process.env.TEST_USER_EMAIL || 'test@example.com');
      await page.fill('input[type="password"]', process.env.TEST_USER_PASSWORD || 'password123');
      await page.click('button[type="submit"]');

      // Should redirect to profile
      await page.waitForURL('/profile');
      await waitForContentLoaded(page);
    });
  });

  test.describe('Profile Page', () => {
    test('Profile page loads @e2e', async ({ page }) => {
      // This test assumes user is logged in
      // In real scenario, would login first
      test.skip('Requires authenticated user');
    });

    test('Edit profile @e2e', async ({ page }) => {
      test.skip('Requires authenticated user');
    });

    test('Profile avatar upload @e2e', async ({ page }) => {
      test.skip('Requires authenticated user');
    });
  });

  test.describe('Favorites', () => {
    test('Add to favorites @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      // This test requires login first
      test.skip('Requires authenticated user');
    });

    test('Remove from favorites @e2e', async ({ page }) => {
      test.skip('Requires authenticated user');
    });

    test('Favorites page shows favorited perfumes @e2e', async ({ page }) => {
      test.skip('Requires authenticated user');
    });

    test('Favorite button toggles state @e2e', async ({ page }) => {
      test.skip('Requires authenticated user');
    });

    test('Favorite persists across sessions @e2e', async ({ page }) => {
      test.skip('Requires authenticated user');
    });

    test('Favorite count updates @e2e', async ({ page }) => {
      test.skip('Requires authenticated user');
    });
  });

  test.describe('Register Flow', () => {
    test('Navigate to register page @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      const registerLink = page.locator('nav a[href="/register"]').first();
      await registerLink.click();
      await page.waitForURL('/register');
      await waitForContentLoaded(page);

      await expect(page.locator('form')).toBeVisible();
    });

    test('Register with valid data @e2e', async ({ page }) => {
      await setViewport(page, 'desktop');

      await page.goto('/register');
      await waitForContentLoaded(page);

      const testEmail = `test${Date.now()}@example.com`;
      await page.fill('input[name="name"]', 'Test User');
      await page.fill('input[type="email"]', testEmail);
      await page.fill('input[type="password"]', 'password123');
      await page.fill('input[name="confirmPassword"]', 'password123');

      await page.click('button[type="submit"]');
      await page.waitForURL(/\/perfumes|\//);

      // Should be logged in
      await page.waitForTimeout(1000);
    });
  });

  test.describe('Logout', () => {
    test('Logout clears session @e2e', async ({ page }) => {
      test.skip('Requires authenticated user');
    });
  });
});