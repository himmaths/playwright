const{test,expect}=require('@playwright/test')
const { constrainedMemory } = require('node:process')

test("Valid Login", async function({page})
{



    await page.goto("https://www.facebook.com")
     await page.locator("//input[@name='email']").fill("dasfasdas")
    await page.locator("//input[@name='pass']").fill("dsadadaa")
     await page.locator("//div[@class='x1ja2u2z x78zum5 x2lah0s x1n2onr6 xl56j7k x6s0dn4 xozqiw3 x1q0g3np x972fbf x10w94by x1qhh985 x14e42zd x9f619 xtvsq51 xqbgfmv xbe3n85 x7a1id4 x1d9i5bo x1xila8y x1bumbmr xc8cyl1']//div[@class='html-div xdj266r xat24cr xexx8yu xyri2b x18d9i69 x1c1uobl x6s0dn4 x78zum5 xl56j7k x1e0frkt xf0ucvx xx2axb6']").click()
   const errormessage = await page.locator("//span[@class='x193iq5w xeuugli x1fj9vlw x13faqbe x1vvkbs xt0psk2 xnk8lw1 xuarlqh xuemr51 x1ff8u0n x1a1m0xk x1yc453h']").textContent()
   console.log("Error message is" + errormessage)
   
})