// @ts-check
import { test, expect } from '@playwright/test';

test('sample home page test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

// This test shows how your global setup/teardown are included automatically.
// You don't need to import setup.js or teardown.js here.
test('another sample test', async ({ page }) => {
  await page.goto('https://playwright.dev/docs/intro');
  await expect(page.getByRole('heading', { name: 'Introduction' })).toBeVisible();
});
