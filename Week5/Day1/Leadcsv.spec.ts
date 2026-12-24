import { test, expect } from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from "fs";

let csvData: any[] = parse(
  fs.readFileSync("Data/createNewLead.csv", "utf-8"),
  {
    columns: true,
    skip_empty_lines: true,
  }
);

for (let record of csvData) {
  test("Create Lead Using CSV", async ({ page }) => {

    await page.goto(record.url);

    await page.getByRole("textbox", { name: "Username" }).fill(record.username);
    await page.getByLabel("Password").fill(record.password);
    await page.getByRole("button", { name: "Login" }).click();

    await page.locator('//div[@id="button"]/a').click();
    await page.getByRole("link", { name: "Leads" }).click();
    await page.locator('//a[text()="Create Lead"]').click();

    await page
      .locator('//*[@id="createLeadForm_companyName"]')
      .fill(record.companyname);

    await page
      .locator('//*[@id="createLeadForm_firstName"]')
      .fill(record.firstname);

    await page
      .locator('//*[@id="createLeadForm_lastName"]')
      .fill(record.lastname);

    await page
      .locator('//select[@id="createLeadForm_dataSourceId"]')
      .selectOption({ label: record.source }); //values passed dynamically to locators using csv

    await page
      .locator('//select[@id="createLeadForm_marketingCampaignId"]')
      .selectOption({ value: record.marketing });

    let marketimgCamp = await page.locator(
      '//select[@id="createLeadForm_marketingCampaignId"]/option'
    );

    const count = await marketimgCamp.count();

    for (let i = 1; i < count; i++) {
      let marketingCampOptions = await marketimgCamp.nth(i).innerText();

      console.log(
        "Marketing Camp DropDown Options:" + i + ".",
        marketingCampOptions
      );
    }

    await page
      .locator('//select[@id="createLeadForm_generalCountryGeoId"]')
      .selectOption({ label: record.country });

    await page
      .locator('//select[@id="createLeadForm_currencyUomId"]')
      .selectOption({ value: record.currency });

    await page
      .locator('//select[@id="createLeadForm_industryEnumId"]')
      .selectOption({ index: 6 });

    await page
      .locator('//select[@id="createLeadForm_generalStateProvinceGeoId"]')
      .selectOption({ value: record.state });

    let stateDrpDown = await page.locator(
      '//select[@id="createLeadForm_generalStateProvinceGeoId"]/option'
    );

    const stateDrpDownCount = await stateDrpDown.count();

    console.log(stateDrpDownCount);

    for (let i = 1; i < stateDrpDownCount; i++) {
      let stateOptions = await stateDrpDown.nth(i).innerText();

      console.log("State DropDown:" + i + ".", stateOptions);
    }

    await page.locator('input[name="submitButton"]').click();

  });
}
