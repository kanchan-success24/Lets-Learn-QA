import {test, expect} from '@playwright/test';

test('alert test', async({page})=>{
   await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

   await page.waitForTimeout(3000);
   
   page.on('dialog', async dialog=> {
   await dialog.accept('hello jiii');        //(1)bs yha chnage hoga ok click krne k liye .accept and (3)message print k liye bhi .accept and (2)cancel click krne k liye dismiss 

   });

    //await page.locator('//button[text()="Click for JS Alert"]').click();
   //await page.locator('//button[text()= "Click for JS Confirm"]').click();
    await page.locator('//button[text()="Click for JS Prompt"]').click();


     await page.waitForTimeout(2000);



   



});