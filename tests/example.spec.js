import { test, expect } from '@playwright/test';

test('Google search test', async ({ page }) => {
  await page.goto('https://www.google.com');

  // Verify title
  await expect(page).toHaveTitle(/Google/);

  // Search for Playwright
  await page.fill('textarea[name="q"]', 'Playwright automation');
  await page.keyboard.press('Enter');

  // Wait and validate results page
  await expect(page).toHaveURL(/search/);
});
