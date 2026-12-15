
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly requiredMessages: Locator;
    readonly userDropdown: Locator;
    readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.getByRole('alert');
        this.requiredMessages = page.getByText('Required', { exact: true });
        this.userDropdown = page.locator('.oxd-userdropdown-name');
        this.logoutLink = page.getByRole('menuitem', { name: 'Logout' });
    }

   
async navigateToLoginPage() {
    await this.page.goto('/web/index.php/auth/login', {
        waitUntil: 'domcontentloaded'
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

    async logout() {
        await this.userDropdown.click();
        await this.logoutLink.click();
    }
}
