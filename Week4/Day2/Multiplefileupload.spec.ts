///<reference types="node"/>
import { test, expect } from "@playwright/test";
import path from "path";
import pathForUpload from "../../../Data/fileupload.json";

test(`Mutiple Uploads`, async ({ page }) => {
  await page.goto("https://www.leafground.com/file.xhtml");

  let fileUploadRef = await page.locator('(//input[@type="file"])[2]');

  await fileUploadRef.setInputFiles([
    path.join(__dirname, "../../../", pathForUpload.file1),
    path.join(__dirname, "../../../", pathForUpload.file2),
  ]); //uploaded files using path with arrays

  await expect(page.locator('//span[text()="Upload"]')).toBeVisible(); //checks upload button is visible

  await page.locator('//span[text()="Upload"]').click(); //click upload button

  await expect(page.locator('//span[@class="ui-growl-title"]')).toHaveText(
    "Successful",
  ); //verify file uploaded
});
