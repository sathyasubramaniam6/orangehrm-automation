import { test, expect } from '../fixtures';
import { createUniqueEmployeeData, employeeTestData } from '../../test-data/employeeData';

test.describe('OrangeHRM Employee Management @employee', () => {
    test('Verify employee details can be updated and persist', async ({ authenticatedPage: page, employeePage }) => {
        test.setTimeout(120000);

        const uniqueSuffix = Date.now();
        const originalEmployee = createUniqueEmployeeData(employeeTestData.update.original, uniqueSuffix);
        const updatedEmployee = createUniqueEmployeeData(employeeTestData.update.updated, uniqueSuffix);
        let employeeId = '';

        try {
            employeeId = await employeePage.createEmployee(
                originalEmployee.firstName,
                originalEmployee.middleName,
                originalEmployee.lastName
            );

            await expect(page.getByText(/Successfully Saved/i)).toBeVisible();
            await expect(page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/);

            const firstNameInput = employeePage.firstNameInput;
            const lastNameInput = employeePage.lastNameInput;

            await expect(firstNameInput).toHaveValue(originalEmployee.firstName);
            await employeePage.updateEmployeeDetails(updatedEmployee.firstName, updatedEmployee.lastName);

            await expect(page.getByText(/Successfully Updated/i)).toBeVisible();
            await expect(firstNameInput).toHaveValue(updatedEmployee.firstName);
            await expect(lastNameInput).toHaveValue(updatedEmployee.lastName);

            await page.reload({ waitUntil: 'domcontentloaded' });
            await expect(page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/);
            await expect(employeePage.firstNameInput).toHaveValue(updatedEmployee.firstName);
            await expect(employeePage.lastNameInput).toHaveValue(updatedEmployee.lastName);

            await employeePage.navigateToEmployeeListPage();
            await employeePage.searchEmployeeById(employeeId);
            const employeeRow = employeePage.getEmployeeRowById(employeeId);

            await expect(employeeRow).toBeVisible();
            await expect(employeeRow).toContainText(employeeId);
            await expect(employeeRow).toContainText(updatedEmployee.firstName);
            await expect(employeeRow).toContainText(updatedEmployee.lastName);
            await expect(employeeRow).not.toContainText(originalEmployee.firstName);
            await expect(employeeRow).not.toContainText(originalEmployee.lastName);
        } finally {
            if (employeeId) {
                await employeePage.deleteEmployeeById(employeeId);
            }
        }
    });
});
