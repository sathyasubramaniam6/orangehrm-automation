import { test, expect } from '../fixtures';
import { LoginPage } from '../../pages/LoginPage';
import { config } from '../../config/environment';

test.describe('OrangeHRM Authentication @auth', () => {

    test('Verify login with valid credentials @smoke', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.login(
            config.username,
            config.password
        );

        await expect(page).toHaveURL(/dashboard/);

        await expect(
            page.getByRole('heading', { name: 'Dashboard' })
        ).toBeVisible();
    });

    test('Verify login with invalid credentials @regression', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login('InvalidUser', 'WrongPassword');

        await expect(loginPage.errorMessage).toBeVisible();

        await expect(loginPage.errorMessage)
            .toHaveText('Invalid credentials');
    });

    test('Verify logout returns user to login page @regression', async ({ authenticatedPage: page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.logout();

        await expect(page).toHaveURL(/auth\/login/);
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();

        await page.goto('/web/index.php/pim/viewEmployeeList');
        await expect(page).toHaveURL(/auth\/login/);
    });

    test('Verify required fields are validated @regression', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.login('', '');

        await expect(loginPage.requiredMessages).toHaveCount(2);
        await expect(page).toHaveURL(/auth\/login/);
    });

});
