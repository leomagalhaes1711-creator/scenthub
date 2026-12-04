import { chromium, FullConfig } from '@playwright/test';

/**
 * Global setup for Playwright tests
 * Runs once before all tests
 */
async function globalSetup(config: FullConfig) {
  console.log('[Global Setup] Starting test environment preparation...');

  // Launch browser for setup tasks
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // Wait for dev server to be ready
    const baseURL = config.projects[0].use?.baseURL || 'http://localhost:3000';
    console.log(`[Global Setup] Waiting for ${baseURL}...`);

    await page.goto(baseURL, { waitUntil: 'networkidle', timeout: 60_000 });
    console.log('[Global Setup] Dev server is ready');

    // Preload fonts to avoid flash in visual tests
    await page.evaluate(() => {
      return document.fonts.ready;
    });

    // Create test data if needed (e.g., seed test perfumes)
    // This would typically call a test API endpoint
    // await page.request.post(`${baseURL}/api/test/seed`);

    console.log('[Global Setup] Complete');
  } catch (error) {
    console.error('[Global Setup] Failed:', error);
    throw error;
  } finally {
    await browser.close();
  }
}

export default globalSetup;