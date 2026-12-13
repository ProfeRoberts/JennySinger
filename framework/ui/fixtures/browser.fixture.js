import { test as base, expect } from '@playwright/test';
import Browser from '../browser/Browser.js';
import fs from 'fs/promises';
import path from 'path';
import EnvProvider from '../../utils/EnvProvider.js';
import * as allure from 'allure-js-commons';

/**
 * @typedef {Object} CustomFixtures
 * @property {Browser} customBrowser
 */

/**
 * @typedef {import('@playwright/test').TestType<import('@playwright/test').PlaywrightTestArgs & import('@playwright/test').PlaywrightTestOptions & CustomFixtures>} CustomTestType
 */

/**
 * Captures and attaches debugging artifacts when a test fails.
 *
 * @param {import('@playwright/test').Page} page
 * @param {import('@playwright/test').TestInfo} testInfo
 */
async function attachFailureArtifacts(page, testInfo) {
  if (!page || page.isClosed()) {
    console.warn('Cannot capture failure artifacts: page is closed.');
    return;
  }

  // Capture and attach the screenshot.
  try {
    const screenshot = await page.screenshot({
      fullPage: true,
      timeout: 10000,
    });

    await testInfo.attach('Failure Screenshot', {
      body: screenshot,
      contentType: 'image/png',
    });

    await allure.attachment(
      'Failure Screenshot',
      screenshot,
      'image/png'
    );
  } catch (error) {
    console.error('Failed to capture failure screenshot:', error);
  }

  // Capture and attach the page DOM.
  try {
    const dom = await page.content();

    await testInfo.attach('Failure DOM', {
      body: Buffer.from(dom, 'utf-8'),
      contentType: 'text/html',
    });

    await allure.attachment(
      'Failure DOM',
      dom,
      'text/html'
    );
  } catch (error) {
    console.error('Failed to capture failure DOM:', error);
  }
}

/**
 * Base custom test fixture providing an isolated Browser wrapper instance.
 * Inherits native Playwright configuration (e.g., viewport, video, acceptDownloads).
 *
 * Automatically captures a screenshot and DOM when a test fails.
 *
 * @type {CustomTestType}
 */
export const test = base.extend({
  customBrowser: async ({ page, baseURL }, use, testInfo) => {
    const workerDownloadDir = path.join(
      testInfo.outputDir,
      'downloads'
    );

    await fs.mkdir(workerDownloadDir, { recursive: true });

    const myBrowser = new Browser(page, workerDownloadDir);

    if (baseURL) {
      await myBrowser.openUrl(baseURL);
    }

    await use(myBrowser);

    // Capture failure artifacts before the fixture finishes.
    if (testInfo.status !== testInfo.expectedStatus) {
      await attachFailureArtifacts(page, testInfo);
    }

    // Retain download artifacts for failed tests to aid debugging.
    if (testInfo.status === 'passed') {
      await fs.rm(workerDownloadDir, {
        recursive: true,
        force: true,
      }).catch(() => {});
    }
  },
});

/**
 * Extended test fixture that pre-configures Basic Authentication for the context.
 *
 * @type {CustomTestType}
 */
export const testWithAuth = test.extend({
  httpCredentials: [
    async ({}, use) => {
      await use({
        username: EnvProvider.basicAuthUser,
        password: EnvProvider.basicAuthPassword,
      });
    },
    { option: true },
  ],
});

export { expect };
