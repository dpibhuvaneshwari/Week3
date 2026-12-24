import { expect, test } from "@playwright/test";
test("Create Lead In Testtaps", async ({ page }) => {
  async function createLead(
    firstName: string,
    lastName: string,
    companyName: string,
    salutation: string,
    title: string,
    annualRevenue: string,
    department: string,
    number: string,
  ) {
    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.locator("#username").fill("democsr2");
    await page.locator("#password").fill("crmsfa");
    await page.locator(".decorativeSubmit").click();
    await page.getByRole("link", { name: "CRM/SFA" }).click();
    await page.getByRole("link", { name: "Leads", exact: true }).click();
    await page.getByRole("link", { name: "Create Lead" }).click();
    await page.locator("#createLeadForm_companyName").fill(companyName);
    await page.locator("#createLeadForm_firstName").fill(firstName);
    await page.locator("#createLeadForm_lastName").fill(lastName);
    await page.locator("#createLeadForm_personalTitle").fill(salutation);
    await page.locator("#createLeadForm_generalProfTitle").fill(title);
    await page.locator("#createLeadForm_annualRevenue").fill(annualRevenue);
    await page.locator("#createLeadForm_departmentName").fill(department);
    await page.locator("#createLeadForm_primaryPhoneNumber").fill(number);
    await page.locator('input[name="submitButton"]').click();
    await expect(page.locator("#viewLead_firstName_sp")).toContainText(firstName);
  }
  await createLead(
    "Demo1",
    "Guha",
    "Metriqe",
    "Mrs.",
    "Tester",
    "5000000",
    "BCA",
    "9988007766",
  );
});