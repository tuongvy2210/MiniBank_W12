// Phạm Thị Bội Ngọc - Thành viên B
// TC-LG-01: Đăng nhập thành công

describe("MiniBank - Login successfully", () => {
    it("TC-LG-01: C01 logs in -> Accounts", () => {
        cy.visit("MiniBank.html#/login");

        cy.contains("label", "Username")
            .invoke("attr", "for")
            .then((id) => {
                cy.get("#" + id).type("customer01");
            });

        cy.contains("label", "Password")
            .invoke("attr", "for")
            .then((id) => {
                cy.get("#" + id).type("MiniBank01");
            });

        cy.contains("button", "Log in").click();

        cy.contains("h1, h2, h3", "Accounts")
            .should("be.visible");
    });
});