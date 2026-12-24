import { test } from "@playwright/test";

test("Alerts", async ({ page }) => {
  await page.goto("https://www.leafground.com/alert.xhtml");

  // Set up the alert handler before clicking
  page.on("dialog", async (dialog) => {
    console.log(dialog.message());
    console.log(dialog.type());
    await dialog.accept("Bhuvi");
  });

  await page
    .locator(".card", { hasText: "Prompt Dialog" })
    .getByRole("button", { name: "Show" })
    .click();
});