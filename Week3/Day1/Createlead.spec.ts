import { expect, test } from "@playwright/test";
test.use({
  storageState: "Data/sflogin.json",
});
test("create Lead", async ({ page }) => {
  test.setTimeout(120000);

  async function createNewLead(
    salutation: string,
    firstName: string,
    lastName: string,
    company: string,
  ) {
    await page.goto(
      "https://orgfarm-fc4ea915f7-dev-ed.develop.lightning.force.com/lightning/page/home",
    );
    await page.getByRole("button", { name: "App Launcher" }).click();
    await page.getByLabel("View All Applications").click();
    await page.getByPlaceholder("Search apps or items...").fill("Sales");
    await page.getByRole("dialog").getByText("Sales", { exact: true }).click();
    await page.getByRole("link", { name: "Leads", exact: true }).click();
    await page.getByRole("button", { name: "New", exact: true }).click();
    await page.getByRole("combobox", { name: "Salutation" }).click();
    await page.getByRole("option", { name: salutation, exact: true }).click();
    await page.getByPlaceholder("First Name").fill(firstName);
    await page.getByPlaceholder("Last Name").fill(lastName);
    await page.getByRole("textbox", { name: "Company" }).fill(company);
    await page.getByRole("button", { name: "Save", exact: true }).click();
    await expect(page.locator('//*[@name="primaryField"]')).toContainText(
      `${firstName} ${lastName}`,
    );
  }
  await createNewLead("Mrs.", "Bhuvi", "Guha", "Metriqe");
});