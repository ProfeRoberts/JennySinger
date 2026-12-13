import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import MainPage from './pages/MainPage.js';
import WelcomePage from './pages/WelcomePage.js';
import * as allure from "allure-js-commons";

test('help form can be collapsed', async ({ customBrowser: browser }) => {
  await allure.epic("New features 2026");
  await allure.feature("Help form");
  await allure.severity("low");
  await allure.description("I'm another another description");

  const welcomePage = new WelcomePage(browser.page);
  await allure.step("Click To Go link", async () => {
    await welcomePage.clickHereToGoLink();
  });

  const helpForm = new MainPage(browser.page).helpForm;
  helpForm.waitForPageToLoad();
  expect(await helpForm.isPageOpened()).toBe(true);
  await allure.step("Click Send To", async () => {
    helpForm.clickSendToBottomButton();
  });
  expect(await helpForm.isPageOpened()).toBe(false);
});
