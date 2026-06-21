const{test,expect} = require('@playwright/test')
const testdata  =  JSON.parse(JSON.stringify(require('../test.json'))) 


test.describe("Data Driven Test",function()
{
    for(const test of testdata)
    {
       test.describe("Login with users",function())
       {
          test("ReadJson",async({page})=>
{
 await page.goto("https://freelance-learn-automation.vercel.app/login")
 await page.locator("//input[@name='email1']").fill(testdata.interest[0])
 await page.locator("//input[@name='password1']").fill(testdata.interest[1])
 await page.pause()
}
)
         
       }

        
    }

}


