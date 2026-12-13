// @ts-check
import { test, expect } from '@playwright/test';

const successfulMessage = 'You successfully clicked an alert';

test.beforeEach(async ( { page }) => {
  await page.goto('https://the-internet.herokuapp.com');
});

test('successful message should be displayed after alert handling', async ({ page }) => {
  await page.getByRole('link', { name: 'JavaScript Alerts' }).click();

  // accept alert
  page.once('dialog', async dialog => {
      await dialog.accept();
  });
  await page.getByRole('button', {name: 'Click for JS Alert'}).click();

  // expect that successfulMessage is displayed
  await expect(page.locator('#result')).toHaveText(successfulMessage);
});
