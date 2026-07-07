import { test } from "../test-options";
import { faker } from "@faker-js/faker";

// test.beforeEach(async ({ page }, testInfo) => {
//   if (process.env.Base_URL) {
//     await page.goto(process.env.Base_URL);
//   } else {
//     console.log("Please define an valid URL.");
//   }
// });

test("parametrized methods", async ({ pageManager }) => {
  const randomLastName = faker.person.lastName();
  const randomFirstName = faker.person.firstName();
  const randomFullName = randomLastName + randomFirstName;
  const randomEmail = `${randomFirstName.replace(" ", "")}.${randomLastName.replace(" ", "")}${faker.number.int(1000)}@test.com`;

  await pageManager
    .onFormLayoutsPage()
    .submitUsingTheGridFormWithCredentialsAndSelectOption(process.env.USERNAME, process.env.PASSWORD, "Option 1");
  await pageManager.onFormLayoutsPage().submitInlineFormWithNameEmailAndCheckbox(randomFullName, randomEmail, false);
});
