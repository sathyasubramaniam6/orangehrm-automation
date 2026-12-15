import { test, expect } from '../fixtures';
import { LoginPage } from '../../pages/LoginPage';
import { EmployeePage } from '../../pages/EmployeePage';

test.describe('OrangeHRM Role-Based Validation', () => {
    test('Admin role should access administration modules', async ({ authenticatedPage: page }) => {

        const adminMenu = page.getByRole('link', { name: 'Admin' });
        const pimMenu = page.getByRole('link', { name: 'PIM' });

        await expect(adminMenu).toBeVisible();
        await expect(pimMenu).toBeVisible();

        await adminMenu.click();
        await expect(page).toHaveURL(/admin\/viewSystemUsers/);
        await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();

        await new EmployeePage(page).navigateToEmployeeListPage();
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
