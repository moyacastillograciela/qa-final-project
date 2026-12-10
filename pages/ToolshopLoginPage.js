
export class ToolshopLoginPage {

    constructor(page) {
        this.page = page;

        // Selectores
        this.emailInput = page.locator('[data-test="email"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-submit"]');

        // Mensaje de error
        this.errorMessage = page.locator(
            '.alert-danger, [role="alert"]'
        );
    }

    // Abrir página de login
    async open() {
        await this.page.goto(
            'https://practicesoftwaretesting.com/auth/login'
        );
    }

    // Iniciar sesión
    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    // Obtener mensaje de error
    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }

}
