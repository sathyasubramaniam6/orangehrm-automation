
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('.oxd-alert-content-text');
    }

   
async navigateToLoginPage() {
    await this.page.goto('/web/index.php/auth/login', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    await this.usernameInput.waitFor({
        state: 'visible',
        timeout: 30000
    });
}

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async getLoginErrorMessage() {
        return await this.errorMessage.textContent();
    }
}
