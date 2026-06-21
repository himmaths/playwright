const{test,page} =require('@playwright/test')

test('Upload File', async function({page})
{
     await page.goto('https://www.google.com/')
     await page.locator("//a[text()='Gmail']").click
})