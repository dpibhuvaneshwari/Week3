import { test, expect } from "@playwright/test";
import path from "path";

test.use({
  storageState: "Data/sflogin.json",
});

test("Salesforce File Upload", async ({ page }) => {
  await page.goto(
    "https://orgfarm-fc4ea915f7-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome",
  );

  await expect(page).toHaveTitle("Lightning Experience | Salesforce");

  await page.getByRole("button", { name: "App Launcher" }).click();
  await page.getByLabel("View All Applications").click();
  await page.getByPlaceholder("Search apps or items...").fill("Accounts");
  await page.getByRole("link", { name: "Accounts" }).click();

  await page.locator('//div[@title="New"]').click();
  await page.getByRole("textbox", { name: "Account Name" }).fill("Bhuvi");

  await page.getByRole("combobox", { name: "Rating" }).click();
  await page.getByText("Warm").click();

  await page.getByRole("combobox", { name: "Type" }).click();
  await page.getByText("Prospect").click();

  await page.getByRole("combobox", { name: "Industry" }).click();
  await page.getByText("Banking").click();

  await page.getByRole("combobox", { name: "Ownership" }).click();
  await page.getByText("Public").click();

  await page.locator('[name="SaveEdit"]').click();

  await expect(page.locator('(//*[@name="primaryField"])[1]')).toHaveText(
    "Bhuvi",
  ); //verify account is created

  const fileUpload = page.waitForEvent("filechooser"); //Register Event and Create promise

  await page
    .locator(
      '[class="slds-file-selector__button slds-button slds-button_neutral"]',
    )
    .click();

  const file = await fileUpload; //resolve promise

  await file.setFiles(path.join(__dirname, "../../../../Data/test.docx")); //determine file path using absolute path

  await page.locator('//span[text()="Done"]').click();

  await expect(
    page.locator(
      '//span[@class="itemTitle slds-text-body--regulardesktop uiOutputText"]',
    ),
  ).toHaveText("test"); //verify file is uploaded
});
