const{test,page} =require('@playwright/test')

test('KeyboardAction',async function({page}) {
    
   await page.goto('https://www.google.com/')
   await page.locator("//textarea[@name='q']").focus()
   await page.waitForTimeout(3000)
   await page.keyboard.type("Mukesh Otwani")
   await page.waitForTimeout(3000)
   await page.keyboard.press("ArrowLeft")
   await page.waitForTimeout(3000)
   await page.keyboard.down("Shift")
   for(let i=0;i<'Otwani'.length;i++)
   await page.keyboard.press("ArrowLeft")
   await page.keyboard.up("Shift")
   await page.keyboard.press("Backspace")

})