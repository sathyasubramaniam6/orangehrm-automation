import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EmployeePage } from '../../pages/EmployeePage';
import { config } from '../../config/environment';

test.describe('OrangeHRM Employee Management @employee', () => {
    test('Verify employee can be added', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const uniqueSuffix = Date.now();
        const firstName = `John${uniqueSuffix}`;
        const lastName = 'Doe';
        const employeePage = new EmployeePage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.login(config.username, config.password);

        await expect(page).toHaveURL(/dashboard/);

        await page.getByRole('link', { name: 'PIM' }).click();
        await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();

        await page.getByRole('button', { name: 'Add' }).click();
        await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();

        await employeePage.fillEmployeeDetails(firstName, 'QA', lastName);
        await employeePage.save();

        await expect(page.getByText('Successfully Saved')).toBeVisible({ timeout: 15000 });
        await expect(employeePage.firstNameInput).toHaveValue(firstName);
        await expect(employeePage.lastNameInput).toHaveValue(lastName);
    });
});
