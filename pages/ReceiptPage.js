class ReceiptPage {
    constructor(page) {
        this.page = page;
        this.successHeading = page.getByRole("heading", {
            name: "Transfer successful"
        });
        this.newBalance = page.locator("#newbal");
    }
}

module.exports = { ReceiptPage };