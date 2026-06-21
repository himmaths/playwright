const {test ,expect} = require('@playwright/test')
const Loginpage  = require("../pages/loginpage")
const Homepage = require("../pages/Homepage")


test("Login to Application using POM", async({page})=>
{

     await page.goto('https://freelance-learn-automation.vercel.app/login')
      const loginpage  = new Loginpage(page)
      await loginpage.logintoApplication("admin@email.com","admin@123")
      const homepage = new Homepage(page)
      await homepage.verifyManageOption()
      await homepage.logoutfromapplication()
      await loginpage.verifySignIn()
});
