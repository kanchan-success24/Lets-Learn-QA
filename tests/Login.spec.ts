import {test, expect} from '@playwright/test';


test('Logint test',async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button',{name: "Login"}).click();

    await page.locator(`//*[@class="oxd-icon bi-caret-down-fill oxd-userdropdown-icon"]`).click();
    await page.getByRole('menuitem', {name: "Logout"}).click();

    await page.waitForTimeout(1000);

    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.waitForTimeout(1000);
});