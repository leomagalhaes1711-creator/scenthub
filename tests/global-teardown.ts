import { FullConfig } from '@playwright/test';

/**
 * Global teardown for Playwright tests
 * Runs once after all tests
 */
async function globalTeardown(config: FullConfig) {
  console.log('[Global Teardown] Cleaning up test environment...');

  // Clean up test data if needed
  // const baseURL = config.projects[0].use?.baseURL || 'http://localhost:3000';
  // await fetch(`${baseURL}/api/test/cleanup`, { method: 'POST' });

  console.log('[Global Teardown] Complete');
}

export default globalTeardown;