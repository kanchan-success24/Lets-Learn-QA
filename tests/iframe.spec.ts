import {test, expect} from '@playwright/test';

test('iframe', async({page})=>{

    await page.goto ('https://the-internet.herokuapp.com/iframe');
    await page.waitForTimeout(5000);

    const frame= await page.frameLocator('#mce_0_ifr');       //agr iframe ka locator expend na ho rha ho to us line ko select kro or keyword ka (right arrow) dbao band krne k liye (left arrow)
    await frame.locator('id=tinymce').fill ('hello jii');




})