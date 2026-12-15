import { test, expect } from '../fixtures';
import { createUniqueEmployeeData, employeeTestData } from '../../test-data/employeeData';

test.describe('OrangeHRM Employee Management @employee', () => {
    test('Verify employee can be added and appears in employee list', async ({ authenticatedPage: page, employeePage }) => {
        test.setTimeout(120000);

        const employee = createUniqueEmployeeData(employeeTestData.add);
        let employeeId = '';

        try {
            employeeId = await employeePage.createEmployee(
                employee.firstName,
                employee.middleName,
                employee.lastName
            );

            await expect(page.getByText(/Successfully Saved/i)).toBeVisible();
            await expect(page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/);
            await expect(employeePage.firstNameInput).toHaveValue(employee.firstName);
            await expect(employeePage.lastNameInput).toHaveValue(employee.lastName);

            await employeePage.navigateToEmployeeListPage();
            await employeePage.searchEmployeeById(employeeId);
            // Employee Validation: Verify that the newly added employee appears in the employee list with the correct details.
            const employeeRow = employeePage.getEmployeeRowById(employeeId)
                .filter({ hasText: employee.firstName })
                .filter({ hasText: employee.lastName });

            await expect(employeeRow).toBeVisible();
            await expect(employeeRow).toContainText(employeeId);
            await expect(employeeRow).toContainText(employee.firstName);
            await expect(employeeRow).toContainText(employee.lastName);
        } finally {
            if (employeeId) {
                await employeePage.deleteEmployeeById(employeeId);
            }
        }
    });
});
