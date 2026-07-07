import { expect, test } from "@playwright/test";
import { PageManager } from "../page-objects/pageManager";
import { faker } from "@faker-js/faker";

test.beforeEach(async ({ page }, testInfo) => {
  // baseUrl is set in playwright.config.ts under
  use: {
  /* Base URL to use in actions like `await page.goto('')`. */
  baseURL: "http://localhost:4200/"
  // if (process.env.Base_URL) {
  //   await page.goto(process.env.Base_URL);
  // } else {
  //   console.log("Please define an valid URL.");
  // }
});

test("navigate to form page @smoke @regression", async ({ page }) => {
  const pm = new PageManager(page);

  await pm.navigateTo().formLayoutsPage();
  await pm.navigateTo().datepickerPage();
  await pm.navigateTo().smartTablePage();
  await pm.navigateTo().toastrPage();
  await pm.navigateTo().tooltipPage();
});

test("parametrized methods @smoke", async ({ page }) => {
  const pm = new PageManager(page);
  const randomLastName = faker.person.lastName();
  const randomFirstName = faker.person.firstName();
  const randomFullName = randomLastName + randomFirstName;
  const randomEmail = `${randomFirstName.replace(" ", "")}.${randomLastName.replace(" ", "")}${faker.number.int(1000)}@test.com`;

  await pm.navigateTo().formLayoutsPage();
  await pm.onFormLayoutsPage().submitUsingTheGridFormWithCredentialsAndSelectOption(process.env.USERNAME, process.env.PASSWORD, "Option 1");
  // cum faci un screenshot
  await page.screenshot({ path: "screenshots/formsLayoutsPage.png" });
  const buffer = await page.screenshot();
  console.log(buffer.toString("base64"));
  await pm.onFormLayoutsPage().submitInlineFormWithNameEmailAndCheckbox(randomFullName, randomEmail, false);
  // cum faci un sceenshot la o anumita parte din fereastra
  await page.locator("nb-card", { hasText: "Inline form" }).screenshot({ path: "screenshots/InlineForm.png" });
  // await pm.navigateTo().datepickerPage();
  // await pm.onDatepickerPage().selectCommonDatePickerDateFromToday(9);
  // await pm.onDatepickerPage().selectDatepickerWithRangeFromToday(1, 2);
});

test.only("testing with ci", async ({ page }) => {
  const pm = new PageManager(page);

  await pm.navigateTo().formLayoutsPage();
  await pm.navigateTo().datepickerPage();
});
