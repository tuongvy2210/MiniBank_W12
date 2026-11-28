const { test, expect } = require("@playwright/test");

// Bài 2 - cả nhóm; hỗ trợ: Bùi Thị Tường Vy - Thành viên D
// TC-TR-01
test("TC-TR-01: Transfer 2,000,000 VND successfully", async ({ page }) => {

    // Đăng nhập
    await page.goto("#/login");
    await page.getByLabel("Username").fill("customer01");
    await page.getByLabel("Password").fill("MiniBank01");
    await page.getByRole("button", { name: "Log in" }).click();

    // REQ-01: Kiểm tra đăng nhập thành công
    await expect(page.getByRole("heading", {
        name: "Accounts"
    })).toBeVisible();

    // Nhập thông tin chuyển tiền
    await page.getByRole("link", {
        name: "Transfer", exact: true
    }).click();

    await page.getByLabel("Receiver bank").selectOption("MiniBank");
    await page.getByLabel("Receiver account").fill("0123456789");
    await page.getByLabel("Amount (VND)").fill("2000000");

    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("button", { name: "Submit" }).click();

    // Xác nhận OTP
    await page.getByLabel("OTP", { exact: true }).fill("123456");
    await page.getByRole("button", { name: "Confirm" }).click();

    // REQ-10: Kiểm tra chuyển tiền thành công
    await expect(page.getByRole("heading", {
        name: "Transfer successful"
    })).toBeVisible();

    // REQ-04: Kiểm tra số dư mới
    await expect(page.locator("#newbal")).toHaveText("8,000,000 VND");
});