const { test, expect } = require("@playwright/test");

// Thành viên A - TC-LG-02
test("TC-LG-02: Incorrect password - E001", async ({ page }) => {
    await page.goto("#/login");

    await page.getByLabel("Username").fill("customer01");
    await page.getByLabel("Password").fill("minibank01");
    await page.getByRole("button", { name: "Log in" }).click();

    // REQ-01
    await expect(page.locator("#err-login")).toHaveText(
        "E001: Incorrect username or password."
    );
});