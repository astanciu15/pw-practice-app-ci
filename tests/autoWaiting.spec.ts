import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }, testInfo) => {
  if (process.env.UiTestingPlaygound_URL) {
    await page.goto(process.env.UiTestingPlaygound_URL);
  } else {
    console.log("Please define an valid URL.");
  }

  await page.getByText("Button Triggering AJAX Request").click();
  // modify default timeout+2sec
  // testInfo.setTimeout(testInfo.timeout + 2000);
});

test("Auto Waiting", async ({ page }) => {
  const successButton = page.locator(".bg-success");
  //   await successButton.click();
  // asteapta pana se populeaza butonul cu stringul respectiv
  //   const text = await successButton.textContent();

  // pica imeidiat pentru ca nu asteapta pana se populeaza butonul cu stringul respectiv
  //   await successButton.waitFor({ state: "attached" });
  //   const text = await successButton.allTextContents();
  //   expect(text).toEqual("Data loaded with AJAX get request.");
  // for arrays
  //   expect(text).toContain("Data loaded with AJAX get request.");

  await expect(successButton).toHaveText("Data loaded with AJAX get request.", {
    timeout: 20000,
  });
});

test.skip("Alternative waits", async ({ page }) => {
  const successButton = page.locator(".bg-success");

  // wait for element
  //   await page.waitForSelector(".bg-success");

  //wait for particular response
  //   await page.waitForResponse("http://uitestingplayground.com/ajaxdata");

  //wait for network calls to be completed (NOT RECOMMENDED)
  await page.waitForLoadState("networkidle");

  //   await page.waitForTimeout(5000);
  //   await page.waitForURL('http://uitestingplayground.com/ajaxdata');

  const text = await successButton.allTextContents();
  expect(text).toContain("Data loaded with AJAX get request.");
});

// global timeout configurable in export default defineConfig({
// timeout: 10000,
// globalTimeout: 60000,
// test timeout (default config 30sec=300000),

// action/navigation/expect(default config 5sec=5000) timeouts
// configurable in
// actionTimeout: 5000,
// navigationTimeout: 5000,
test.skip("timeouts", async ({ page }) => {
  // test.setTimeout(10000);
  // slow multiplica x3 timpul definit in export default defineConfig({timeout: 10000,
  // test.slow();
  const successButton = page.locator(".bg-success");
  // await successButton.click({ timeout: 16000 });
  await successButton.click();
});
