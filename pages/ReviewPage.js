class ReviewPage {
    constructor(page) {
        this.submitButton = page.getByRole("button", {
            name: "Submit"
        });
        this.cancelButton = page.getByRole("button", {
            name: "Cancel"
        });
        this.cancelMessage = page.getByText(
            "The transfer has been cancelled.",
            { exact: true }
        );
        this.accountsHeading = page.getByRole("heading", {
            name: "Accounts"
        });
    }

    async submit() {
        await this.submitButton.click();
    }

    async cancel() {
        await this.cancelButton.click();
    }
}

module.exports = { ReviewPage };