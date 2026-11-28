// Dương Đức Duy - Thành viên A
// Bài 4 - Data-driven Testing

const { test, expect } = require("@playwright/test");

const { LoginPage } = require("../pages/LoginPage");
const { TransferPage } = require("../pages/TransferPage");

const cases = [
    {
        amount: "abc",
        expected: "E101: Please enter a valid amount."
    },
    {
        amount: "0",
        expected: "E101: Please enter a valid amount."
    },
    {
        amount: "-1",
        expected: "E101: Please enter a valid amount."
    },
    {
        amount: "50000001",
        expected: "E102: Amount exceeds the daily limit."
    },
    {
        amount: "10000001",
        expected: "E103: Insufficient balance."
    }
];

for (const data of cases) {
    test(`Amount = ${data.amount}`, async ({ page }) => {
        const login = new LoginPage(page);
        const transferPage = new TransferPage(page);

        await login.open();
        await login.login("customer01", "MiniBank01");

        await transferPage.open();
        await transferPage.fill(
            "0123456789",
            data.amount
        );

        await expect(
            transferPage.amountError
        ).toHaveText(data.expected);
    });
}