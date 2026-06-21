import { test, expect } from '@playwright/test';

test('retry demo', async ({ page }) => {
  await page.goto('https://playwright.dev');
  expect(false).toBe(true); // force failure
});
