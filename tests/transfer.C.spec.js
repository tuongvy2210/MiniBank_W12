// Đinh Viết Thành - Thành viên C
const { test, expect } = require("@playwright/test");

const { LoginPage } = require("../pages/LoginPage");
const { TransferPage } = require("../pages/TransferPage");
const { ReviewPage } = require("../pages/ReviewPage");
const { OtpPage } = require("../pages/OtpPage");
const { ReceiptPage } = require("../pages/ReceiptPage");

test("TC-TR-03 POM: Invalid OTP", async ({ page }) => {
    const login = new LoginPage(page);
    const transfer = new TransferPage(page);
    const review = new ReviewPage(page);
    const otp = new OtpPage(page);
    const receipt = new ReceiptPage(page);

    // Đăng nhập
    await login.open();
    await login.login("customer01", "MiniBank01");

    // Nhập thông tin chuyển tiền
    await transfer.open();
    await transfer.fill("0123456789", "2000000");

    // Xác nhận giao dịch
    await review.submit();

    // Cố ý nhập sai OTP
    await otp.confirm("000000");

    // Kiểm tra thông báo lỗi OTP - REQ-10, Phụ lục A: E107, còn 2 lần
    await expect(otp.otpError).toHaveText(
        "E107: Incorrect OTP. You have 2 attempt(s) left."
    );

    // Kiểm tra giao dịch chưa thành công
    await expect(receipt.successHeading).not.toBeVisible();
});