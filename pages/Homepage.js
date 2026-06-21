const { expect } = require("@playwright/test")

class Homepage
{
   constructor(page)
   {
    this.page =page
    this.bar = "//img[@alt='menu']"
    this.signout = "//button[normalize-space()='Sign out']"
    this.manage ="//span[text()='Manage']"

   }

   async verifyManageOption()
   {
      await expect(this.page.locator(this.manage)).toBeVisible() 
   }

   async logoutfromapplication()
   {
      await this.page.click(this.bar)
      await this.page.click(this.signout)
   }
}
module.exports = Homepage