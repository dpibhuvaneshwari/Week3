import { expect, test } from "@playwright/test";
test.use({
  storageState: "Data/sflogin.json",
});
test("Edit Individual", async ({ page }) => {
  test.setTimeout(120000);

  async function editIndividual(
    lastName: string,
    firstName: string,
    salutation: string,
  ) {
    await page.goto(
      "https://orgfarm-fc4ea915f7-dev-ed.develop.lightning.force.com/lightning/page/home",
    );
    await page.getByRole("button", { name: "App Launcher" }).click();
    await page.getByLabel("View All Applications").click();
    await page.getByPlaceholder("Search apps or items...").fill("Individuals");
    await page.getByRole("link", { name: "Individuals", exact: true }).click();

    const listSearch = page.getByPlaceholder("Search this list...");
    await listSearch.fill(lastName);
    await listSearch.press("Enter");

    const individualRow = page
      .getByRole("row")
      .filter({ hasText: lastName })
      .first();
    await individualRow.getByRole("button", { name: "Show Actions" }).click();
    await page.getByRole("menuitem", { name: "Edit" }).click();

    await page.getByRole("combobox", { name: /Salutation/ }).click();
    await page.getByRole("option", { name: salutation, exact: true }).click();
    await page.getByRole("textbox", { name: "First Name" }).fill(firstName);
    await page.getByRole("button", { name: "Save", exact: true }).click();

    await expect(
      page.getByRole("link", { name: `${firstName} ${lastName}` }).first(),
    ).toBeVisible();
  }
  await editIndividual("Guha", "Bhuvi", "Mr.");
});