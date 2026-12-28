import {test, expect} from '@playwright/test';

test ('maximize', async({page})=>{
    
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.setViewportSize({height:816, width:1536});

    await page.waitForTimeout(5000);



})