const{test,expect} = require('@playwright/test')
const jsonread  = JSON.parse(JSON.stringify(require("../test.json")))

test.describe("Data Driven Login Test",function()
{
    for(const data of jsonread)
    {
      test.describe(`Login with users ${data.id}`,function()
    {
         test("Reading json",async({page})=> 
{
  await page.goto('https://freelance-learn-automation.vercel.app/login')
  await page.locator("//input[@id='email1']").type(data.username)
  await page.locator("//input[@id='password1']").type(data.password)
  await page.pause()
});
    });
}    
})



