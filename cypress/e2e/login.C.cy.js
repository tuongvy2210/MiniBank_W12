// Đinh Viết Thành - Thành viên C
// TC-LG-02: Nhập sai mật khẩu

describe("MiniBank - Incorrect password", () => {
    it("TC-LG-02: Incorrect password - E001", () => {
        cy.visit("MiniBank.html#/login");

        cy.contains("label", "Username")
            .invoke("attr", "for")
            .then((id) => {
                cy.get("#" + id).type("customer01");
            });

        cy.contains("label", "Password")
            .invoke("attr", "for")
            .then((id) => {
                cy.get("#" + id).type("WrongPassword");
            });

        cy.contains("button", "Log in").click();

        cy.get("#err-login")
            .should("be.visible")
            .and("contain.text", "E001");
    });
});