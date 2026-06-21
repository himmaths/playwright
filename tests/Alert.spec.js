const{test,expect} = require('@playwright/test')

test.skip("Handle Alert" , async function ({page})
{
   await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
  
   page.on('dialog', async function (dialog) {
      expect(dialog.type()).toContain("alert")
      expect(dialog.message()).toContain("I am a JS Alert")
      await dialog.accept()
    })
     await page.locator("//button[text()='Click for JS Alert']").click()    
})

test.skip("Js Confirm",async({page}) =>{

  page.goto("https://the-internet.herokuapp.com/javascript_alerts")
  page.on('dialog',(d)=>{

    expect(d.type()).toContain("confirm")
    expect(d.message()).toContain("I am a JS Confirm")
      d.accept()

  })
  await page.locator("//button[text()='Click for JS Confirm']").click()
})

test("Js Script",async({page})=>{

   page.goto("https://the-internet.herokuapp.com/javascript_alerts")
   page.on('dialog',(d)=>{
    expect(d.type()).toContain("prompt")
    expect(d.message()).toContain("I am a JS prompt")
    d.accept("Himanshu")
   })
    
   await page.locator("//button[text()='Click for JS Prompt']").click()
})




