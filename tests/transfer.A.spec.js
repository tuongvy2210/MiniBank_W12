// Dương Đức Duy - Thành viên A
const { test, expect } = require("@playwright/test");

const { LoginPage } = require("../pages/LoginPage");
const { TransferPage } = require("../pages/TransferPage");
const { ReviewPage } = require("../pages/ReviewPage");
const { OtpPage } = require("../pages/OtpPage");
const { ReceiptPage } = require("../pages/ReceiptPage");

test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login("customer01", "MiniBank01");
});

test("TC-TR-01 POM: Transfer successfully", async ({ page }) => {
    const transfer = new TransferPage(page);
    const review = new ReviewPage(page);
    const otp = new OtpPage(page);
    const receipt = new ReceiptPage(page);

    await transfer.open();
    await transfer.fill("0123456789", "2000000");
    await review.submit();
    await otp.confirm("123456");

    // REQ-10
    await expect(receipt.successHeading).toBeVisible();

    // REQ-04
    await expect(receipt.newBalance).toHaveText("8,000,000 VND");
});