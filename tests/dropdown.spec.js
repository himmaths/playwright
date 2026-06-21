const{test,expect}= require('@playwright/test')

test("Dropdowncheck", async function({page})
{
  await page.goto("https://freelance-learn-automation.vercel.app/signup")
//   await page.locator("//select[@id='state']").selectOption({label:"Goa"})
   await page.waitForTimeout(5000)
   const allelements = await page.locator("//select[@id='state']/option").all()
   let ddstatus =false;
  for(let i=0;i<allelements.length;i++)
   {      const value = await allelements[i].textContent()
          if(value.includes("Rajasthan"))
          ddstatus=true;
          console.log('Value from the dropdown using for loop' + value);

   }
   await expect(ddstatus).toBeTruthy()
})