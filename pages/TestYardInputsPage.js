
export class TestYardInputsPage {

    constructor(page) {
        this.page = page;

        // Selectores del formulario
        this.nameInput = page.getByLabel(/name/i).first();
        this.emailInput = page.getByLabel(/email/i).first();

        this.submitButton = page.getByRole('button', {
            name: /submit/i
        });

        this.errorMessages = page.locator(
            '[role="alert"], .error, [data-testid*="error"]'
        );
    }

    async open() {
        await this.page.goto(
            'https://testyard.onrender.com/practice/inputs'
        );
    }

    async fillForm(name, email) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
    }

    async submitForm() {
        await this.submitButton.click();
    }

    async getName() {
        return await this.nameInput.inputValue();
    }

    async getEmail() {
        return await this.emailInput.inputValue();
    }

}
