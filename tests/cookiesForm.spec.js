import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import MainPage from './pages/MainPage.js';
import WelcomePage from './pages/WelcomePage.js';
import * as allure from "allure-js-commons";

test('cookies form test', async ({ customBrowser: browser }) => {
  await allure.epic("Include cards functionality");
  await allure.feature("Cookies form");
  await allure.severity("low");
  await allure.description("I'm another description");

  const welcomePage = new WelcomePage(browser.page);
  await allure.step("Click To Go link", async () => {
    await welcomePage.clickHereToGoLink();
  });

  const cookiesForm = new MainPage(browser.page).cookiesForm;
  await allure.step("Accept cookies", async () => {
    await cookiesForm.clickAcceptCookiesButton();
    expect(await cookiesForm.isPageOpened()).toBe(false);
  });
});
