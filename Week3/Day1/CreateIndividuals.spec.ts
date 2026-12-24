import { expect, test } from "@playwright/test";
test.use({
  storageState: "Data/sflogin.json",
});
test("create Individuals", async ({ page }) => {
  test.setTimeout(120000);

  async function createNewIndividual(firstName: string, lastName: string) {
    await page.goto(
      "https://orgfarm-fc4ea915f7-dev-ed.develop.lightning.force.com/lightning/page/home",
    );
    await page.getByRole("button", { name: "App Launcher" }).click();
    await page.getByLabel("View All Applications").click();
    await page.getByPlaceholder("Search apps or items...").fill("Individuals");
    await page.getByRole("link", { name: "Individuals", exact: true }).click();
    await page.getByRole("button", { name: "Individuals List" }).click();
    await page.getByRole("menuitem", { name: "New Individual" }).click();
    await page.getByPlaceholder("First Name").fill(firstName);
    await page.getByPlaceholder("Last Name").fill(lastName);
    await page.getByRole("button", { name: "Save", exact: true }).click();
    await expect(
      page.locator('(//span[@class="uiOutputText"])[1]'),
    ).toContainText(`${firstName} ${lastName}`);
  }
  await createNewIndividual("Bhuvi", "Guha");
});