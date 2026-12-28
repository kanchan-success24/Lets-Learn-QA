import {test, expect} from '@playwright/test';

test ('screenshot', async ({page})=>{

    test.setTimeout(120000);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.waitForTimeout(5000);
         //await page.screenshot({path:'file.png'});  //nrml page ka ss only header
        // await page.screenshot({path:'file2.png', fullPage: true});  //full page ss header to footer



        //kisi specific element ya word ya button ka screenshot k liye 
        //const save= await page.getByRole('button', {name:'Login'}); //button k andr test h to button locator lgega
       //const save= await page.getByText('Forgot Your Password?');
          const save= await page.getByText('Username').first();  //agr same name 2 bar h to first lga do
          await save.screenshot({path:'specific.png'});  //path mtlb hume is name ki file m save krdo ss koi b name le skte.png lga do bs

})