import { test } from "@playwright/test";
import { LeadPage } from "../../../page/leadpage";
import data from "../../../Data/salesforceLogin.json";

// Using saved login session
test.use({
    storageState: "Data/sflogin.json"
});

test("Salesforce - Create New Lead", async ({ page }) => {

    const leadPage = new LeadPage(page);

    await leadPage.getUrl();

    // Navigate to Leads
    await leadPage.clickAppLauncher();

    await leadPage.clickOnViewAll();

    await leadPage.searchForLeads();

    await leadPage.navigateToLeads();

    // Create a new Lead
    await leadPage.clickNew();

    await leadPage.enterMandatoryFields(
        data.Salutation,
        data.lastname,
        data.company
    );

    await leadPage.createLead();

    // Verify the created Lead
    await leadPage.verifyCreatedLead(data.lastname);

});
