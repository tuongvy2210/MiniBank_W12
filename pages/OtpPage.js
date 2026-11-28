// Đinh Viết Thành - Thành viên C
class OtpPage {
    constructor(page) {
        this.otp = page.getByLabel("OTP", {
            exact: true
        });
        this.confirmButton = page.getByRole("button", {
            name: "Confirm"
        });
        this.otpError = page.locator("#err-otp");
    }

    async confirm(code) {
        await this.otp.fill(code);
        await this.confirmButton.click();
    }
}

module.exports = { OtpPage };