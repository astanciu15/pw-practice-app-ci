import { Page } from "@playwright/test";
//cu export este vizibila in alte fisiere
export class HelperBase {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  async waitForNumberOfSeconds(timeInSeconds: number) {
    await this.page.waitForTimeout(timeInSeconds * 1000);
  }
}
