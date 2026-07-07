import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }, testInfo) => {
  if (process.env.Base_URL) {
    await page.goto(process.env.Base_URL);
  } else {
    console.log("Please define an valid URL.");
  }
  await page.getByText("Forms").click();
  await page.getByText("Form Layouts").click();
});

// npx playwright test --ui cum rulezi in ui

test("Locators syntax rules", async ({ page }) => {
  // by Tag name with nothing
  await page.locator("input").first().click();

  // by ID with #
  page.locator("#inputEmail1");

  //by class value with DOT
  page.locator(".shape-rectangle");

  // by attribute with []
  page.locator('[placeholder="Email"]');

  //by Class value full
  page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]');

  //combine different selectors
  await page.locator('input[placeholder="Email"][nbinput]').first().click();

  //by Xpath (NOT RECOMENDED)
  page.locator('//*[@id="inputEmail1"]');

  // by partial text match
  page.locator(':text("Using")');

  // by exact text match
  page.locator(':text-is("Using the Grid")');
});

// Using facing locators
test("User facing locators", async ({ page }) => {
  await page.getByRole("textbox", { name: "Email" }).first().click();
  await page.getByRole("button", { name: "Sign in" }).first().click();

  await page.getByLabel("Email").first().click();

  await page.getByPlaceholder("Jane Doe").click();

  // await page.getByText("Using the Grid").click();
  await page.locator('nb-card-header:text-is("Using the Grid")').click();

  await page.getByTestId("SignIn").click();

  await page.getByTitle("IoT Dashboard").click();
});

test("Locating child elements", async ({ page }) => {
  await page.locator("nb-card nb-radio :text-is('Option 1')").click();
  await page.locator("nb-card").locator("nb-radio").locator(':text-is("Option 2")').click();

  await page.locator("nb-card").getByRole("button", { name: "Sign in" }).first().click();

  //DO NOT USE this!!! using index ==> nth(3) ==> 4th elem from the top
  await page.locator("nb-card").nth(3).getByRole("button").click();
});

test("Locating parent elements", async ({ page }) => {
  await page.locator("nb-card", { hasText: "Using the grid" }).getByRole("textbox", { name: "Email" }).click();

  await page
    .locator("nb-card", { has: page.locator("#inputEmail1") })
    .getByRole("textbox", { name: "Email" })
    .click();

  await page.locator("nb-card").filter({ hasText: "Basic Form" }).getByRole("textbox", { name: "Email" }).click();

  await page
    .locator("nb-card")
    .filter({ has: page.locator(".status-danger") })
    .getByRole("textbox", { name: "Password" })
    .click();

  await page
    .locator("nb-card")
    .filter({ has: page.locator("nb-checkbox") })
    .filter({ hasText: "Sign in" })
    .getByRole("textbox", { name: "Email" })
    .click();

  await page.locator(':text-is("Using the Grid")').locator("..").getByRole("textbox", { name: "Email" }).click();

  // await page
  //   .locator("nb-card")
  //   .filter({ has: page.getByText("Using the Grid") })
  //   .locator("input[type='email']")
  //   .click();

  // await page
  //   .locator("nb-card", { has: page.getByText("Using the Grid") })
  //   .locator("input[type='email']")
  //   .click();
});

test("Reusing the locators", async ({ page }) => {
  const basicForm = page.locator("nb-card").filter({ hasText: "Basic Form" });
  const emailField = basicForm.getByRole("textbox", { name: "Email" });
  const emailPassword = basicForm.getByRole("textbox", { name: "Password" });
  const submitButton = basicForm.getByRole("button");

  await emailField.fill("test@test.com");
  await emailPassword.fill("Welcome123");
  await basicForm.locator("nb-checkbox").click();
  await submitButton.click();

  await expect(emailField).toHaveValue("test@test.com");
});

test("Extracting value", async ({ page }) => {
  //single text value
  const basicForm = page.locator("nb-card").filter({ hasText: "Basic Form" });

  // const buttonText = await basicForm.locator("button").textContent();
  // expect(buttonText).toEqual("Submit");
  // textContent vs await toHaveText
  await expect(basicForm.locator("button")).toHaveText("Submit", {
    timeout: 10000,
  });

  //all text values
  const allRadioButtonsLabels = await page.locator("nb-radio").allTextContents();
  expect(allRadioButtonsLabels).toContain("Option 1");

  //input value
  const emailField = basicForm.getByRole("textbox", { name: "Email" });
  await emailField.fill("test@test.com");
  const emailValue = await emailField.inputValue();
  expect(emailValue).toEqual("test@test.com");

  const placeholderValue = await emailField.getAttribute("placeholder");
  expect(placeholderValue).toEqual("Email");
  expect(placeholderValue).toEqual("Email");
  // getAttribute vs await toHaveAttribute
  await expect(emailField).toHaveAttribute("placeholder", "email", {
    ignoreCase: true,
    timeout: 10000,
  });
});

test("Assertions", async ({ page }) => {
  //General assertions
  const value = 5;
  expect(value).toEqual(5);

  const basicFormButton = page.locator("nb-card").filter({ hasText: "Basic Form" }).locator("button");
  const text = await basicFormButton.textContent();
  expect(text).toEqual("Submit");

  //Locator assertion
  await expect(basicFormButton).toHaveText("Submit");

  //Soft assertion:
  // the assertion will fail, but the click will be executed.
  await expect.soft(basicFormButton).toHaveText("Submit");
  await basicFormButton.click();

  // the assertion will fail, but the click will not be executed
  await expect(basicFormButton).toHaveText("Submit");
  await basicFormButton.click();
});
