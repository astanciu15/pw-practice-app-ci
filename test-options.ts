import { test as base } from "@playwright/test";
import { PageManager } from "../pw-practice-app/page-objects/pageManager";

export type TestOptions = {
  globalsQaUrl: string;
  formLayoutsPage: string;
  pageManager: PageManager;
};

export const test = base.extend<TestOptions>({
  globalsQaUrl: ["", { option: true }],

  formLayoutsPage: async ({ page }, use) => {
    await page.goto("http://localhost:4200/");
    await page.getByText("Forms").click();
    await page.getByText("Form Layouts").click();
    await use("");
    console.log("tear down from formLayoutsPage!");
  },

  pageManager: async ({ page, formLayoutsPage }, use) => {
    const pm = new PageManager(page);
    await use(pm);
    console.log("tear down from pageManager!");
  },
});
