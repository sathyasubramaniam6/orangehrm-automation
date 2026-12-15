import { test, expect } from '../fixtures';
import { createUniqueEmployeeData, employeeTestData } from '../../test-data/employeeData';

test.describe('OrangeHRM Employee Management @employee', () => {
    test('Verify employee can be deleted @employee @regression', async ({ authenticatedPage: page, employeePage }) => {
        const employee = createUniqueEmployeeData(employeeTestData.delete);
        const employeeId = await employeePage.createEmployee(
            employee.firstName,
            employee.middleName,
            employee.lastName
        );

        await expect(page.getByText(/Successfully Saved/i)).toBeVisible();
        await employeePage.deleteEmployeeById(employeeId);
    });
});
