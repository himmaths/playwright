const{test,expect} = require('@playwright/test')

test("Dynamic test",async({page})=>
{
   await page.goto("https://freelance-learn-automation.vercel.app/login")
   await page.locator("//a[text()='New user? Signup']").click()
   page.waitForTimeout(5000)
   const allchecks = await page.locator("//input[@type='checkbox']").count()
  // await page.waitForLoadState("networkidle")
    expect(allchecks).toBe(8)
})