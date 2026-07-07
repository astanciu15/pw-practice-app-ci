import { Page } from "@playwright/test";
import { HelperBase } from "./helperBase";

//cu export este vizibila in alte fisiere
export class FormLayoutsPage extends HelperBase {
  // readonly page: Page;
  constructor(page: Page) {
    super(page);
  }

  async submitUsingTheGridFormWithCredentialsAndSelectOption(
    email: string | undefined = "default@email.com",
    password: string | undefined = "pass",
    optionText: string,
  ) {
    const usingTheGridForm = this.page.locator("nb-card", {
      hasText: "Using the Grid",
    });
    await usingTheGridForm.getByRole("textbox", { name: "Email" }).fill(email);
    await usingTheGridForm
      .getByRole("textbox", { name: "Password" })
      .fill(password);
    await usingTheGridForm
      .getByRole("radio", { name: optionText })
      .check({ force: true });
    await usingTheGridForm.getByRole("button").click();
  }

  /**
   *   This method will fill put the Inline form with user details
   * @param name - should be first and last name
   * @param email - valid email for the test user
   * @param checkbox - true or false for the checkbox status
   */
  async submitInlineFormWithNameEmailAndCheckbox(
    name: string,
    email: string,
    checkbox: boolean,
  ) {
    const inlineForm = this.page.locator("nb-card", {
      hasText: "Inline form",
    });
    await inlineForm.getByRole("textbox", { name: "Jane Doe" }).fill(name);
    await inlineForm.getByRole("textbox", { name: "Email" }).fill(email);
    if (checkbox) {
      await inlineForm.getByRole("checkbox").check({ force: true });
    }
    await inlineForm.getByRole("button").click();
  }
}
