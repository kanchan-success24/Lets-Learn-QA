import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

test.setTimeout(120000);

test.beforeEach(async ({page})=>{
    const loginpage=new LoginPage (page);
    await loginpage.Login();

    
      await page.getByText('PIM').click();
      await page.getByText('Add Employee').click();
      await page.getByPlaceholder('first Name').fill('Rajni');
      await page.getByPlaceholder('Middle Name').fill('shah');
      await page.getByPlaceholder('Last Name').fill('kumari');
      await page.getByRole('button',{name:'save'}).click();
      await page.waitForTimeout(5000);

});

test('PersonalDetails', async({page})=>{
    
      await page.locator(`//label[contains(text(),'Other')]/following::input[1]`).fill('1234');
      await page.locator(`//label[contains(text()," License Number")]/following::input[1]`).nth(0).fill('DL123456789');

      await page.locator(`//label[contains(text(),'License Expiry')]/following::input[1]`).fill('2025-05-10');
      await page.locator(`//label[contains(text(),'Nationality')]/following::div[1]`).nth(0).click();
      await page.getByRole('option',{name:'American'}).click();
      await page.locator(`//label[contains(text(),'Birth')]/following::input[1]`).fill('2000-05-10');

      await page.getByRole('radio',{name:'Female'}).check({force: true});
      await page.locator(`//label[contains(text(),"Marital")]/following::div[1]`).nth(0).click();
      await page.getByRole('option',{name: 'Other'}).click();
      await page.getByRole('button',{name: 'Save'}).nth(0).click();

      await expect(page).toHaveURL(/viewPersonalDetails/);
});

test.only('Custom fields and attachment', async ({page})=>{
     await page.locator(`//label[contains(text(),'Blood')]/following::div[1]`).click();
      await page.getByRole('option',{name:'B+',exact:true}).click();
      await page.locator(`//label[contains(text(),'Field')]/following::input[1]`).fill('test123');
      await page.getByRole('button', {name: 'Save'}).nth(1).click();
      await page.getByRole('button',{name:'Add'}).click();
      await page.locator('input[type="file"]').setInputFiles('tests/sample.txt');
      await page.getByPlaceholder('Type comment here').fill('hello')
      await page.getByRole('button',{name: 'Save'}).nth(2).click();
      
      await expect(page.getByText('sample.txt')).toBeVisible();

  

});


