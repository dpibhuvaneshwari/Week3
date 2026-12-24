import { expect, test } from "@playwright/test";

test("Edit Lead In Testtaps", async ({ page }) => {
  async function updateLead(
    firstName: string,
    lastName: string,
    companyName: string,
    updatedCompanyName: string,
  ) {
    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.locator("#username").fill("democsr2");
    await page.locator("#password").fill("crmsfa");
    await page.locator(".decorativeSubmit").click();
    await page.locator('//div[@id="button"]/a').click();
    await page.getByRole("link", { name: "Leads", exact: true }).click();
    await page.getByRole("link", { name: "Create Lead" }).click();
    await page.locator("#createLeadForm_companyName").fill(companyName);
    await page.locator("#createLeadForm_firstName").fill(firstName);
    await page.locator("#createLeadForm_lastName").fill(lastName);
    await page.locator('input[name="submitButton"]').click();
    await page.getByRole("link", { name: "Edit", exact: true }).click();
    await page.locator("#updateLeadForm_companyName").fill(updatedCompanyName);
    await page.getByRole("button", { name: "Update" }).click();
    await expect(page.locator("#viewLead_companyName_sp")).toContainText(
      updatedCompanyName,
    );
  }
  await updateLead("Kaviya", "Hansar", "ABC", "ABC Solutions");
});