import {test, expect} from'@playwright/test';
import {LoginPage} from '../../pages/LoginPage';

test.beforeEach(async ({page})=>{
  const loginPage =new LoginPage(page);
  await loginPage.Login();

});

test('add employee', async ({page})=>{
   test.setTimeout(120000);

      await page.getByText('PIM').click();
      await page.getByText('Add Employee').click();
      await page.getByPlaceholder('first Name').fill('Rajni');
      await page.getByPlaceholder('Middle Name').fill('shah');
      await page.getByPlaceholder('Last Name').fill('kumari');
      await page.getByRole('button',{name:'save'}).click();
      await expect(page).toHaveURL(/viewPersonalDetails/);

    });
