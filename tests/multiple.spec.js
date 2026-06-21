const{test,expect} = require('@playwright/test')

test("Multiple Test", async({browser})=>{
  const context =  await browser.newContext()
  const page = await context.newPage();

  await page.goto("https://freelance-learn-automation.vercel.app/login")
   const [newPage] = await Promise.all([
     context.waitForEvent("page") ,
     await page.locator("//div[@class='container-child']//a[4]//*[name()='svg']").click()
      ]
  )
   await newPage.waitForTimeout(5000)
   await newPage.locator("//input[@type='text']").type("jkjkkjkj")
     await newPage.waitForTimeout(5000) 
     await page.locator("//input[@id='email1']").type("himngbvbh")

});