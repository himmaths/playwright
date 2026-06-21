  const {expect} = require('@playwright/test')
  class loginpage
  {
    constructor(page)
    {
       this.page=page;
       this.username ="//input[@id='email1']"
       this.password= "//input[@id='password1']"
       this.signin="//button[@type='submit']"
       this.header="//h2[text()='Sign In']"

    }

    async logintoApplication(user , pass)
    {
      await this.page.fill(this.username,user)
      await this.page.fill(this.password,pass)
      await this.page.locator(this.signin).click()
    }

    async verifySignIn()
    {
      await expect(this.page.locator(this.header)).toBeVisible()
    }
  }
  module.exports=loginpage