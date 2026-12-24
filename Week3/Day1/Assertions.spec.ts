
import { test, expect } from '@playwright/test';

test('Playwright Input and Assertion Practice', async ({ page }) => {

  await page.goto('https://leafground.com/input.xhtml');

  const disabledTextbox = page.getByPlaceholder('Disabled');
  await expect(disabledTextbox).toBeDisabled();

const enabledTextbox = page.locator('[id="j_idt88:name"]');
  await expect(enabledTextbox).toBeEditable();
  await enabledTextbox.fill('Bhuvaneshwari');

  await expect.soft(enabledTextbox).toBeDisabled();

  await enabledTextbox.fill('Playwright Learning');

});
