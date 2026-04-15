// @ts-check
import { test, expect } from '@playwright/test';

// This spec demonstrates a page that requires HTTP Basic Auth.
// Credentials are handled by playwright.config.js via httpCredentials.

test('open auth protected page with config credentials', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/basic_auth');
  await expect(page.locator('h3')).toHaveText('Basic Auth');
  await expect(page.locator('p')).toContainText('Congratulations');
});
