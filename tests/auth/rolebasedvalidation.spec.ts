import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { config } from '../../config/environment';

test.describe('OrangeHRM Role-Based Validation', () => {
    test('Admin role should access administration modules', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.login(config.username, config.password);

        await expect(page).toHaveURL(/dashboard/);

        const adminMenu = page.getByRole('link', { name: 'Admin' });
        const pimMenu = page.getByRole('link', { name: 'PIM' });

        await expect(adminMenu).toBeVisible();
        await expect(pimMenu).toBeVisible();

        await adminMenu.click();
        await expect(page).toHaveURL(/admin\/viewSystemUsers/);
        await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();

        await page.goto('/web/index.php/pim/viewEmployeeList');
        await expect(page).toHaveURL(/pim\/viewEmployeeList/);
        await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
    });

    test('Unauthorized or invalid user should not access the dashboard', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.login('InvalidUser', 'WrongPassword');

        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toHaveText('Invalid credentials');

        await page.goto('/web/index.php/admin/viewSystemUsers');
        await expect(page).toHaveURL(/auth\/login/);
    });
});
