import { test, expect } from '@playwright/test';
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

});
