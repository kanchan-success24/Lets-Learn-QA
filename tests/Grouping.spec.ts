import {test, expect} from '@playwright/test';

test.describe.skip('HomePage tests', async()=>{      //.only for run specifit one test .skip for skip specific onr test
test('Homepage Title', async ({page})=>{
    console.log('This ia Homepage Title Test')
})

test('Homepage Heading', async ({page})=>{
    console.log('This is Homepage Heading Test')
})
})


test.describe('LoginTests', async()=>{
    test('Valid Login', async ({page})=>{
    console.log('This is Valid Login Test')
})

test('Invalid Login', async ({page})=>{
    console.log('This is Invalid Login Test')

})

})
