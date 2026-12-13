// @ts-check
import { test, expect } from '@playwright/test';

const expectedSum = 251;
const currencySign = '$';

test.beforeEach(async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com');
});

test('sum of Due values should be correct', async ({ page }) => {
  await page.getByRole('link', {name: 'Sortable Data Tables'}).click();
  await page.locator('#table1').waitFor();

  // get Due column elements
  const dueItems = page.locator('#table1 td:nth-child(4)');
  const count = await dueItems.count();
  
  let actualSum = 0;

  for (let i = 0; i < count; i++) {
    // get value in the column
    const text = await dueItems.nth(i).innerText();
    // increase actualSum with value without currencySign
    actualSum += parseFloat(text.replace(currencySign, '').trim());
    
  }

  expect(actualSum).toEqual(expectedSum);
});
