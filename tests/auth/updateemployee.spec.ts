import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { config } from '../../config/environment';

test.describe('OrangeHRM Employee Management @employee', () => {
    test('Verify employee details can be updated', async ({ page }) => {
        test.setTimeout(120000);

        const loginPage = new LoginPage(page);
        const uniqueSuffix = Date.now();
        const originalFirstName = `Update${uniqueSuffix}`;
        const originalLastName = 'Employee';
        const updatedFirstName = `Updated${uniqueSuffix}`;
        const updatedLastName = 'Person';

        await loginPage.navigateToLoginPage();
        await loginPage.login(config.username, config.password);
        await expect(page).toHaveURL(/dashboard/, { timeout: 30000 });

        await page.goto('/web/index.php/pim/addEmployee', {
            waitUntil: 'domcontentloaded'
        });

        await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible({ timeout: 30000 });

        await page.locator('input[name="firstName"]').fill(originalFirstName);
        await page.locator('input[name="lastName"]').fill(originalLastName);
        await page.getByRole('button', { name: 'Save' }).click();

        await expect(page.getByText(/Successfully Saved/i)).toBeVisible({ timeout: 30000 });
        await expect(page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/, { timeout: 30000 });

        const firstNameInput = page.locator('input[name="firstName"]');
        const lastNameInput = page.locator('input[name="lastName"]');

        await expect(firstNameInput).toHaveValue(originalFirstName);
        await firstNameInput.fill(updatedFirstName);
        await lastNameInput.fill(updatedLastName);

        const personalDetailsForm = page.locator('form').filter({ has: firstNameInput });
        await expect(personalDetailsForm).toBeVisible({ timeout: 30000 });
        await personalDetailsForm.getByRole('button', { name: 'Save' }).click();

        await expect(page.getByText(/Successfully Updated/i)).toBeVisible({ timeout: 30000 });
        await expect(firstNameInput).toHaveValue(updatedFirstName, { timeout: 30000 });
        await expect(lastNameInput).toHaveValue(updatedLastName, { timeout: 30000 });
    });
});
