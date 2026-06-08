import { test, expect } from '@playwright/test'

test('mi primer test real', async ({ page }) => {
  await page
    .goto('https://playwright.dev/')

  await expect(page)
    .toHaveTitle(/Playwright/);

  await page
    .getByRole('link', { name: 'Docs' }).click();
  await expect(page).toHaveURL('https://playwright.dev/docs/intro')
})