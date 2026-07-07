import { expect, test } from "@playwright/test";

test("input fields", async ({ page }, testInfo) => {
  if (process.env.Base_URL) {
    await page.goto(process.env.Base_URL);
  } else {
    console.log("Please define an valid URL.");
  }
  if (testInfo.project.name == "mobile") {
    await page.locator(".sidebar-toggle").click();
  }

  await page.getByText("Forms").click();
  await page.getByText("Form Layouts").click();
  if (testInfo.project.name == "mobile") {
    await page.locator(".sidebar-toggle").click();
  }

  const usingTheGridEmailLocator = page.locator("nb-card", { hasText: "Using the Grid" }).getByRole("textbox", { name: "Email" });
  await usingTheGridEmailLocator.fill("test@test.com");
  await usingTheGridEmailLocator.clear();
  await usingTheGridEmailLocator.pressSequentially("test2@test.com");
});
