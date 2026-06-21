const{test,expect} = require('@playwright/test')

test("Mousehover",async function ({page}) {
  await page.goto("https://freelance-learn-automation.vercel.app/login")
  await page.getByPlaceholder("Enter Email").type("admin@email.com")
  await page.getByPlaceholder("Enter Password").type("admin@123")
  await page.getByRole("button",{name:"Sign In"}).click()
  await page.locator("//span[text()='Manage']").hover()
  await page.waitForTimeout(1000)
  await page.locator("//a[normalize-space()='Manage Courses']").click()
})

