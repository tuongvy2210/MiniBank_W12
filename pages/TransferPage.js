// Dương Đức Duy - Thành viên A
class TransferPage {
    constructor(page) {
        this.menu = page.getByRole("link", {
            name: "Transfer", exact: true
        });
        this.bank = page.getByLabel("Receiver bank");
        this.account = page.getByLabel("Receiver account");
        this.amount = page.getByLabel("Amount (VND)");
        this.continueButton = page.getByRole("button", {
            name: "Continue"
        });
        this.amountError = page.locator("#err-amt");
    }

    async open() {
        await this.menu.click();
    }

    async fill(account, amount, bank = "MiniBank") {
        await this.bank.selectOption(bank);
        await this.account.fill(account);
        await this.amount.fill(String(amount));
        await this.continueButton.click();
    }
}

module.exports = { TransferPage };