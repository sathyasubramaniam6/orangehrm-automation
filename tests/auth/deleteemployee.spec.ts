import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { config } from '../../config/environment';

test.describe('OrangeHRM Employee Management @employee', () => {
    test('Verify employee can be deleted @employee @regression', async ({ page }) => {
        test.setTimeout(120000);

        const loginPage = new LoginPage(page);
        const uniqueSuffix = Date.now();
        const firstName = `Delete${uniqueSuffix}`;
        const lastName = 'Employee';

        await loginPage.navigateToLoginPage();
        await loginPage.login(config.username, config.password);
        await expect(page).toHaveURL(/dashboard/, { timeout: 30000 });

        await page.goto('/web/index.php/pim/addEmployee', {
            waitUntil: 'domcontentloaded'
        });
        await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible({ timeout: 30000 });

        await page.locator('input[name="firstName"]').fill(firstName);
        await page.locator('input[name="lastName"]').fill(lastName);

        const employeeIdInput = page.locator('.oxd-input-group')
            .filter({ hasText: 'Employee Id' })
            .locator('input');
        await expect(employeeIdInput).toBeVisible({ timeout: 30000 });
        const employeeId = await employeeIdInput.inputValue();

        await page.getByRole('button', { name: 'Save' }).click();

        await expect(page.getByText(/Successfully Saved/i)).toBeVisible({ timeout: 30000 });

        await page.goto('/web/index.php/pim/viewEmployeeList', {
            waitUntil: 'domcontentloaded'
        });

        const employeeIdSearch = page.locator('.oxd-input-group')
            .filter({ hasText: 'Employee Id' })
            .locator('input');
        await employeeIdSearch.waitFor({ state: 'visible', timeout: 30000 });
        await employeeIdSearch.fill(employeeId);

        await page.getByRole('button', { name: 'Search' }).click();

        const employeeRow = page.getByRole('row')
            .filter({ hasText: employeeId });

        await expect(employeeRow).toBeVisible({ timeout: 30000 });

        const employeeCheckbox = employeeRow.locator('.oxd-table-card-cell-checkbox > .oxd-checkbox-wrapper > label > .oxd-checkbox-input > .oxd-icon');
        await employeeCheckbox.check();
        await expect(employeeCheckbox).toBeChecked();

        const deleteSelectedButton = page.getByRole('button', { name: 'Delete Selected' });
        await expect(deleteSelectedButton).toBeVisible({ timeout: 15000 });
        await deleteSelectedButton.click();

        const confirmationDialog = page.getByRole('dialog');
        await expect(confirmationDialog).toBeVisible({ timeout: 15000 });
        await confirmationDialog.getByRole('button', { name: 'Yes, Delete' }).click();

        await expect(page.getByText(/Successfully Deleted/i)).toBeVisible({ timeout: 30000 });
        await expect(employeeRow).toHaveCount(0, { timeout: 30000 });
    });
});
