// @ts-check
import { test, expect } from '@playwright/test';

const successfulMessage = 'Congratulations! You must have the proper credentials.';

// Set httpCredentials
test.use({
  httpCredentials: {
    username: 'admin',
    password: 'admin',
  },
});

test.beforeEach(async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com');
});

test('basic auth works', async ({ page }) => {
  await page.getByRole('link', {name: 'Basic Auth' }).click();
  
  // Verify that successfulMessage is displayed
  await expect(page.locator('.example p')).toHaveText(successfulMessage);
});
