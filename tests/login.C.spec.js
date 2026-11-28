const { test, expect } = require("@playwright/test");

// Thành viên C - Đinh Viết Thành
// TC-LG-04 - REQ-01
test("TC-LG-04: Username is case-insensitive", async ({ page }) => {
    await page.goto("#/login");

    await page.getByLabel("Username").fill("CUSTOMER01");
    await page.getByLabel("Password").fill("MiniBank01");
    await page.getByRole("button", { name: "Log in" }).click();

    await expect(
        page.getByRole("heading", { name: "Accounts" })
    ).toBeVisible();
});