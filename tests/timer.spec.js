import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import MainPage from './pages/MainPage.js';
import WelcomePage from './pages/WelcomePage.js';
import * as allure from "allure-js-commons";

const expectedTimerValue = '00:00:00';

test('timer test', async ({ customBrowser: browser }) => {
  await allure.epic("Include cards functionality");
  await allure.feature("Cards");
  await allure.severity("critical");
  await allure.description("I'm a description");

  const welcomePage = new WelcomePage(browser.page);
  await welcomePage.clickHereToGoLink();

  const mainPage = new MainPage(browser.page);
  await allure.step("Check the Timer", async () => {
    expect(await mainPage.getTimerText()).toBe(expectedTimerValue);
  });
});
