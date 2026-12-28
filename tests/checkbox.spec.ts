import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

test('checkbox test', async({page})=>{
    test.setTimeout(60000);

  const loginpage=new LoginPage(page);
  await loginpage.Login();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    await page.waitForTimeout(3000);

    await page.locator('//span[@class="oxd-checkbox-input oxd-checkbox-input--active --label-right oxd-checkbox-input"]').nth(6).check();    //check k liye
    await expect (page.locator('//span[@class="oxd-checkbox-input oxd-checkbox-input--active --label-right oxd-checkbox-input"]').nth(6)).toBeChecked  //check krne k liye pass hua ki ni pass hua test to check ho gya 

    //await page.locator('//span[@class="oxd-checkbox-input oxd-checkbox-input--active --label-right oxd-checkbox-input"]').nth(6).uncheck();  //check htane k liye
    //await expect (page.locator('//span[@class="oxd-checkbox-input oxd-checkbox-input--active --label-right oxd-checkbox-input"]').nth(6)).not.toBeChecked  //check krne k liye pass hua ki ni pass hua test to uncheck ho gya 
    
    //await page.evaluate(()=>window.scrollTo(0,500));   //yha page (500 pixel niche) a jayega  // agr sbse upr krna h to 500 ki jgha 0 krdo  //or sbse niche lana h to
    
   // page ko sbse niche scroll krne k liye
    await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));

    await page.waitForTimeout(3000);
})