import { test, expect } from "@playwright/test";
test("Merge Lead", async ({ page, context }) => {
  await page.goto("https://leaftaps.com/opentaps/control/main");
  await page
    .getByRole("textbox", { name: "Username" })
    .fill("demosalesmanager");
  await page.getByLabel("Password").fill("crmsfa");
  await page.getByRole("button", { name: "Login" }).click();
  await page.locator('//div[@id="button"]/a').click();
  await page.getByRole("link", { name: "Leads" }).click();
  await page.getByRole("link", { name: "Merge Leads" }).click();
  const fromLeaParentWindow = context.waitForEvent("page"); 
  await page.getByAltText("Lookup").first().click();
  await page.waitForLoadState("domcontentloaded");
  const formLeadChildWindow = await fromLeaParentWindow;
  await formLeadChildWindow
    .locator('(//table[@class="x-grid3-row-table"])[1]/tbody/tr[1]/td[1]/div/a')
    .click();
  const toLeadParentWindow = context.waitForEvent("page");
  await page.getByAltText("Lookup").last().click();
  await page.waitForLoadState("domcontentloaded");
  const toLeadChildWindow = await toLeadParentWindow;
  await toLeadChildWindow
    .locator('(//table[@class="x-grid3-row-table"])[2]/tbody/tr[1]/td[1]/div/a')
    .click();
  page.once("dialog", async (dialog) => {
    dialog.accept();
  });
  await page.locator(".buttonDangerous").click();
  await expect(page).toHaveTitle("View Lead | opentaps CRM");
});