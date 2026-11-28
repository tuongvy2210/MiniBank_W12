// Phạm Thị Bội Ngọc - Thành viên B
const { test, expect } = require("@playwright/test");

const { LoginPage } = require("../pages/LoginPage");
const { TransferPage } = require("../pages/TransferPage");
const { ReviewPage } = require("../pages/ReviewPage");

test("TC-TR-02 POM: Cancel transfer", async ({ page }) => {
    const login = new LoginPage(page);
    const transfer = new TransferPage(page);
    const review = new ReviewPage(page);

    await login.open();
    await login.login("customer01", "MiniBank01");

    await transfer.open();
    await transfer.fill("0123456789", "2000000");

    await review.cancel();

    await expect(review.cancelMessage).toBeVisible();
    await expect(review.accountsHeading).toBeVisible();
});