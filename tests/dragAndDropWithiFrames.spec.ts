import { expect, test } from "@playwright/test";

test("drag and drop with iframes", async ({ page }, testInfo) => {
  if (process.env.GlobalsQa_URL) {
    await page.goto(process.env.GlobalsQa_URL);
  } else {
    console.log("Please define an valid URL.");
  }

  // daca apare iframe, prima data se defineste iframe-ul in care au loc actiunile
  const frame = page.frameLocator('[rel-title="Photo Manager"] iframe');
  await frame.locator("li", { hasText: "High Tatras 2" }).dragTo(frame.locator("#trash"));

  // more precise control with mouse movement
  await frame.locator("li", { hasText: "High Tatras 4" }).hover();
  await page.mouse.down();
  await frame.locator("#trash").hover();
  await page.mouse.up();

  await expect(frame.locator("#trash li h5")).toHaveText(["High Tatras 2", "High Tatras 4"]);
});
