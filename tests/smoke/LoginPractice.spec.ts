import {test,expect} from '@playwright/test';
import LoginData from '../../testData/LoginData.json'

test('LoginPractice', async ({page})=>{
await page.goto('https://practicetestautomation.com/practice-test-login/');

//Login Steps
//await page.getByLabel('username').fill('student');          //before json
await page.getByLabel('username').fill(LoginData.username);   //after jason

//await page.getByLabel('password').fill('Password123');       //before json
await page.getByLabel('password').fill(LoginData.password);    //after json

await page.getByRole('button',{name:'submit'}).click();

await page.waitForTimeout(5000);




})