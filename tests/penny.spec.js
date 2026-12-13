// @ts-check
import { test, expect } from '@playwright/test';

test("Navigation", async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com');
  await expect(page).toHaveTitle(/The Internet/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welcome to the-internet');
});

test("Reload", async ({ page })=>{
    await page.goto('https://the-internet.herokuapp.com');
    await expect(page).toHaveTitle(/The Internet/);
    await page.reload();
    await expect(page).toHaveTitle(/The Internet/);
});


test("Go back", async ({ page })=>{
    await page.goto('https://the-internet.herokuapp.com');
    await page.getByRole('link', {name: 'Checkboxes'}).click(); 
    await expect(page.getByRole('heading')).toHaveText('Checkboxes');
    await page.goBack();
    await expect(page).toHaveTitle(/The Internet/);
    await page.goForward();
    await expect(page.getByRole('heading')).toHaveText('Checkboxes');
});


const { chromium } = require('playwright');
test("Browser Instance", async ()=>{

    (async () => {
        // Launch the browser
        const browser = await chromium.launch({
            headless: false
        });

        // Create a new page
        const page = await browser.newPage();

        // Navigate to a website
        await page.goto('https://the-internet.herokuapp.com');

        // Close the browser
        await browser.close();
    })();
});


test("Wait", async ({ page })=>{
    await page.goto('https://the-internet.herokuapp.com');
    await page.getByRole('link', {name: 'Dropdown'}).click();
    const element = page.getByRole('combobox');
    //await element.waitFor({ state: 'visible' });
    await expect(element).toBeVisible();
    // browserContext.pages();
});

test('Accept or dismiss alert', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com');
    await page.getByRole('link', { name: 'JavaScript Alerts' }).click();

    // accept alert
    page.once('dialog', async dialog => {
        await dialog.dismiss();
    });
    await page.getByRole('button', {name: 'Click for JS Confirm'}).click();

    // expect that successfulMessage is displayed
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});


test("XPath", async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await page.locator("//a[text()='Log in']").click();
    const title = page.locator(".page-title");
    await expect (title).toBeVisible();
});


test("Go back", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com');

    const next = page.getByRole('link', { name: 'Checkboxes' });

    await next.evaluate((element) => (element as HTMLElement).click());

    await expect(page.getByRole('heading')).toHaveText('Checkboxes');
});


test('check text in frames', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com');
    await page.getByRole('link', { name: 'Frames', exact: true }).click();
    await page.getByRole('link', { name: 'iFrame' }).click();
    
    const mainFrame = page.frameLocator('#mce_0_ifr');
    await mainFrame.locator('body').fill('Hello World');
    await expect(mainFrame.locator('body')).toHaveText('Hello World');
});


const { chromium } = require('playwright');
test("Browser with new context", async ()=>{

    (async () => {
        // Launch the browser
        const browser = await chromium.launch({
            headless: false
        });

        // Create a new page
        const context = await browser.newContext({
            locale: 'fr-FR',

            // 4. Change window/viewport size
            viewport: {
                width: 1280,
                height: 720
            }
        });
        const page = await context.newPage();

        // Navigate to a website
        await page.goto('https://the-internet.herokuapp.com');

        // Close the browser
        await context.close();
        await browser.close();
    })();
});