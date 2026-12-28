import {test,expect} from '@playwright/test';

test('vertical scroll', async({page})=>{

await page.goto('https://playwright.dev/')

//Number of pixcels
//await page.mouse.wheel(0, 500);

//Scroll to a element
//const ele=await page.getByText('Powerful tooling');
//await ele.scrollIntoViewIfNeeded();

//Scroll to bottom
await page.evaluate(()=>{
window.scrollTo(0, document.body.scrollHeight)
})
await page.waitForTimeout(5000);


//scroll to top
await page.evaluate(()=>{
window.scrollTo(0,0)
})
await page.waitForTimeout(5000)

})